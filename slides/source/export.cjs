/* Deterministic offline deck -> per-scene silent H.264 MP4.
 * node export.cjs --scenes 1-22 --duration 12 --jobs 1
 * --durations 12,15,... (22 numbers), or --durations timings.json (array or {"1":12,...})
 * --motion 2.4 overrides all capture windows for a quick trial; --fps defaults to 24.
 * --file SHAPE.html --out build/video --ffmpeg path/to/ffmpeg.exe --crf 22 --preset fast
 * No audio/subtitles. Use --jobs 2 at most. Never runs qa or changes HTML.
 */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const args=process.argv.slice(2);
function opt(k,d){const i=args.indexOf(k);return i<0?d:args[i+1];}
const input=path.resolve(opt('--file',path.join(__dirname,'..','SHAPE.html')));
const out=path.resolve(opt('--out',path.join(__dirname,'..','..','..','build','stage-video')));
const fps=Number(opt('--fps',24));
const jobs=Number(opt('--jobs',1));
const defaultDuration=Number(opt('--duration',12));
const finitePositive=n=>Number.isFinite(n)&&n>0;
if(!Number.isInteger(fps)||fps<1||fps>60||![1,2].includes(jobs)||!finitePositive(defaultDuration))throw Error('Use fps 1–60, jobs 1 or 2, and positive duration.');
const selected=new Set();
for(const range of opt('--scenes','1-22').split(',')){
  const match=range.match(/^(\d+)(?:-(\d+))?$/);if(!match)throw Error('Invalid scene range: '+range);
  const a=Number(match[1]),b=Number(match[2]||match[1]);if(a<1||b>22||b<a)throw Error('Scene range must be 1–22.');
  for(let n=a;n<=b;n++)selected.add(n);
}
const durations=Array(22).fill(defaultDuration);
if(opt('--durations')){
  const raw=opt('--durations');
  const data=fs.existsSync(raw)?JSON.parse(fs.readFileSync(raw,'utf8')):raw.split(',').map(Number);
  if(Array.isArray(data)){if(data.length!==22)throw Error('Duration array must have 22 entries.');data.forEach((n,i)=>durations[i]=Number(n));}
  else for(const [key,value] of Object.entries(data)){if(!/^\d+$/.test(key)||Number(key)<1||Number(key)>22)throw Error('Duration keys must be scene numbers 1–22.');durations[Number(key)-1]=Number(value);}
}
if(!durations.every(finitePositive))throw Error('All durations must be positive seconds.');
const motionFor=n=>Number(opt('--motion',n===1?12:n===3?12.8:n===5?20.1:[1,4,6,7,9,12,13,14,16,19,22].includes(n)?6:n===10?6:n===11?7:n===17?30:n===18?12:n===20?33.04:n===21?16.25:2.4));
for(const n of selected)if(!finitePositive(motionFor(n)))throw Error('Motion windows must be positive.');
const summary={input,startedAt:new Date().toISOString(),width:1920,height:1080,fps,jobs,scenes:[],errors:[],networkBlocked:[],limits:['Silent video only; narration/subtitles must be added later.','Static tail duplicates the last captured frame.','Requires deck.seek(seconds) to await media seeking and settle all motion.','Visual quality and full playback still need review.']};
let cursor=0;
const queue=[...selected].sort((a,b)=>a-b);
fs.mkdirSync(out,{recursive:true});
async function worker(workerId){
  let pw;pw=require('playwright');
  const browser=await pw.chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-component-update','--hide-scrollbars']});
  const context=await browser.newContext({viewport:{width:1920,height:1080},deviceScaleFactor:1,serviceWorkers:'block'});
  await context.route('**/*',route=>{const url=route.request().url();if(/^(file|data|blob):/.test(url))return route.continue();summary.networkBlocked.push({workerId,url});return route.abort('blockedbyclient');});
  const page=await context.newPage();
  let currentScene=null;
  page.on('pageerror',e=>summary.errors.push({workerId,scene:currentScene,error:e.message}));
  try{
    await page.goto(pathToFileURL(input).href,{waitUntil:'load',timeout:60000});
    await page.waitForFunction(()=>window.deck&&typeof window.deck.go==='function'&&typeof window.deck.seek==='function',{},{timeout:10000});
    await page.evaluate(()=>document.fonts.ready);
    while(cursor<queue.length){
      const n=queue[cursor++];currentScene=n;
      const duration=Math.ceil(durations[n-1]*fps)/fps;
      const motion=Math.min(duration,motionFor(n));
      const frames=Math.max(1,Math.ceil(motion*fps));
      const filename=path.join(out,`scene-${String(n).padStart(2,'0')}.mp4`);
      const start=Date.now();
      console.log(`[worker ${workerId}] scene ${n}: ${duration}s; ${frames} motion frames`);
      await page.evaluate(async i=>{await window.deck.go(i,true);await document.fonts.ready;await Promise.all(Array.from(document.querySelector('.scene.active')?.querySelectorAll('img')||[]).map(im=>im.decode().catch(()=>{})));},n-1);
      const encoderArgs=['-hide_banner','-loglevel','error','-y','-threads','2','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-an','-vf',`scale=in_range=pc:out_range=tv,format=yuv420p,tpad=stop_mode=clone:stop_duration=${duration}`, '-t',String(duration),'-r',String(fps),'-c:v','libx264','-threads','2','-preset',opt('--preset','fast'),'-crf',opt('--crf','22'),'-pix_fmt','yuv420p','-color_range','tv','-movflags','+faststart',filename];
      const encoder=spawn(opt('--ffmpeg','ffmpeg'),encoderArgs,{windowsHide:true,stdio:['pipe','ignore','pipe']});
      let stderr='',spawnError;
      encoder.stderr.on('data',data=>stderr+=data);
      encoder.on('error',e=>spawnError=e);
      // Start the completion listener before sending frames so early encoder failures cannot be missed.
      const completion=new Promise(resolve=>encoder.once('close',code=>resolve(code)));
      encoder.stdin.on('error',()=>{});
      try{
        for(let frame=0;frame<frames;frame++){
          await page.evaluate(async seconds=>{await window.deck.seek(seconds);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));},frame/fps);
          const jpeg=await page.screenshot({type:'jpeg',quality:Number(opt('--quality',90)),animations:'allow',timeout:30000});
          if(spawnError||encoder.exitCode!==null)throw spawnError||Error('ffmpeg exited early: '+stderr);
          if(!encoder.stdin.write(jpeg))await Promise.race([once(encoder.stdin,'drain'),completion.then(()=>{throw Error('ffmpeg closed: '+stderr);})]);
        }
        encoder.stdin.end();
        const code=await completion;
        if(code!==0||spawnError)throw spawnError||Error(`ffmpeg exit ${code}: ${stderr}`);
      }catch(e){encoder.stdin.destroy();encoder.kill();await completion;throw e;}
      const elapsedSeconds=(Date.now()-start)/1000;
      const result={scene:n,duration,motionSeconds:frames/fps,capturedFrames:frames,heldSeconds:Math.max(0,duration-frames/fps),elapsedSeconds,captureFps:Number((frames/elapsedSeconds).toFixed(2)),file:filename,bytes:fs.statSync(filename).size};
      summary.scenes.push(result);
      console.log(`[worker ${workerId}] scene ${n} done: ${elapsedSeconds.toFixed(1)}s wall, ${(result.bytes/1048576).toFixed(2)} MiB`);
      fs.writeFileSync(path.join(out,`scene-${String(n).padStart(2,'0')}.json`),JSON.stringify(result,null,2));
    }
  }finally{await browser.close();}
}
async function main(){
  if(!fs.existsSync(input))throw Error('Missing HTML: '+input);
  const results=await Promise.allSettled(Array.from({length:Math.min(jobs,queue.length)},(_,i)=>worker(i+1)));
  for(const r of results)if(r.status==='rejected')summary.errors.push({error:r.reason.stack||String(r.reason)});
  if(summary.networkBlocked.length)summary.errors.push({error:'Remote dependencies blocked; export is not self-contained.'});
  summary.scenes.sort((a,b)=>a.scene-b.scene);
  summary.finishedAt=new Date().toISOString();summary.pass=summary.errors.length===0&&summary.scenes.length===queue.length;
  fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify(summary,null,2));
  // This list is suitable for ffmpeg -f concat -safe 0 -i concat.txt -c copy combined.mp4.
  fs.writeFileSync(path.join(out,'concat.txt'),summary.scenes.map(s=>"file '"+s.file.replace(/\\/g,'/').replace(/'/g,"'\\''")+"'").join('\n')+'\n');
  if(!summary.pass){console.error('EXPORT FAILED; inspect '+path.join(out,'summary.json'));process.exitCode=1;}
}
main().catch(err=>{summary.errors.push({error:err.stack});summary.pass=false;fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify(summary,null,2));console.error(err.message);process.exitCode=1;});
