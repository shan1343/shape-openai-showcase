/* Offline deck QA. node qa.cjs [--fast] [--mobile-shots] [--file PATH] [--out DIR]
 * Uses installed Chrome, isolated profile. Never visits hrefs or allows HTTP(S).
 * Exit 0 = automated checks passed; 1 = findings; 2 = harness/setup failure.
 * Screenshots require human visual review. QR check validates hrefs, not QR pixels/destination uptime.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const args = process.argv.slice(2);
const option = (key, fallback) => { const i=args.indexOf(key); return i<0 ? fallback : args[i+1]; };
const fast=args.includes('--fast');
const input=path.resolve(option('--file', path.join(__dirname,'..','SHAPE.html')));
const output=path.resolve(option('--out', path.join(__dirname,'..','..','..','build','stage-qa')));
const report={input, startedAt:new Date().toISOString(), fast, offline:true, checks:[], viewports:[], console:[], pageErrors:[], blockedRequests:[], requestFailures:[], limits:['Screenshots need human visual review.','QR href syntax and local targets only; QR decoding and remote availability are not tested.','Touch uses Chrome touch emulation; physical mobile browsers are not tested.']};
const check=(name,pass,details)=>report.checks.push({name,pass:!!pass,...(details===undefined?{}:{details})});
const flush=()=>{report.finishedAt=new Date().toISOString(); report.pass=report.checks.length>0&&report.checks.every(c=>c.pass); fs.mkdirSync(output,{recursive:true}); fs.writeFileSync(path.join(output,'summary.json'),JSON.stringify(report,null,2));};
let browser;
async function settle(page) {
  await page.evaluate(async()=>{ await document.fonts.ready; await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); });
  if(!fast) await page.waitForTimeout(80);
}
async function go(page,i) {
  await page.evaluate(i=>window.deck.go(i,true),i);
  await settle(page);
}
async function index(page) { return page.evaluate(()=>window.deck.index); }
async function verifyIndex(page,name,expected) {
  const actual=await index(page);
  const active=await page.evaluate(()=>Array.from(document.querySelectorAll('.scene')).map((s,i)=>s.classList.contains('active')?i:-1).filter(i=>i>=0));
  check(name,actual===expected&&active.length===1&&active[0]===expected,{expected,actual,active});
}
async function main(){
  if(!fs.existsSync(input)) throw new Error('Input HTML missing: '+input);
  let pw;
  pw=require('playwright');
  browser=await pw.chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-component-update','--no-default-browser-check','--disable-features=OverscrollHistoryNavigation,TouchpadOverscrollHistoryNavigation']});
  const dimensions=[{width:1280,height:720},{width:1920,height:1080},{width:844,height:390},{width:390,height:844}];
  for(let v=0;v<dimensions.length;v++){
    const viewport=dimensions[v], label=`${viewport.width}x${viewport.height}`, mobile=v>=2;
    const context=await browser.newContext({viewport,hasTouch:mobile,isMobile:mobile,serviceWorkers:'block'});
    await context.route('**/*',route=>{
      const url=route.request().url();
      if(/^(file|data|blob):/.test(url)) return route.continue();
      report.blockedRequests.push({viewport:label,url}); return route.abort('blockedbyclient');
    });
    const page=await context.newPage();
    page.on('pageerror',err=>report.pageErrors.push({viewport:label,message:err.message}));
    page.on('console',msg=>{if(['warning','error'].includes(msg.type())) report.console.push({viewport:label,type:msg.type(),text:msg.text()});});
    page.on('requestfailed',req=>report.requestFailures.push({viewport:label,url:req.url(),failure:req.failure()?.errorText}));
    await page.goto(pathToFileURL(input).href,{waitUntil:'load',timeout:30000});
    await page.waitForFunction(()=>window.deck&&typeof window.deck.go==='function',{},{timeout:10000});
    await settle(page);
    const contract=await page.evaluate(()=>{const s=document.querySelector('#stage');return {count:document.querySelectorAll('.scene').length,width:s?.offsetWidth,height:s?.offsetHeight,hasIndex:typeof window.deck.index==='number'};});
    check(`${label}: contract`,contract.count===22&&contract.width===1600&&contract.height===900&&contract.hasIndex,contract);
    const vp={viewport,scenes:[]};report.viewports.push(vp);
    for(let i=0;i<22;i++){
      await go(page,i);
      await verifyIndex(page,`${label}: scene ${i+1} active`,i);
      // Load/decode only current-scene images; hidden lazy images are checked when visited.
      await page.evaluate(async()=>{const s=document.querySelector('.scene.active');await Promise.all(Array.from(s?.querySelectorAll('img')||[]).map(img=>img.decode().catch(()=>{})));});
      const geometry=await page.evaluate(()=>{
        const stage=document.querySelector('#stage'),scene=document.querySelector('.scene.active');
        if(!stage||!scene)return {missing:true};
        const r=stage.getBoundingClientRect(),eps=2;
        const box=e=>{const b=e.getBoundingClientRect();return {x:b.x,y:b.y,width:b.width,height:b.height};};
        const visible=e=>{const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&e.getBoundingClientRect().width>0;};
        return {stage:box(stage),fits:r.left>=-eps&&r.top>=-eps&&r.right<=innerWidth+eps&&r.bottom<=innerHeight+eps,ratio:r.width/r.height,
          overflow:Array.from(scene.querySelectorAll('[data-check]')).filter(visible).filter(e=>{const b=e.getBoundingClientRect();return b.left<r.left-eps||b.top<r.top-eps||b.right>r.right+eps||b.bottom>r.bottom+eps;}).map(e=>({tag:e.tagName,label:e.getAttribute('data-check'),box:box(e)})),
          blankImages:Array.from(scene.querySelectorAll('img')).filter(e=>!e.complete||e.naturalWidth===0).map(e=>({src:e.getAttribute('src'),alt:e.alt})),
          runningAnimations:scene.getAnimations({subtree:true}).filter(a=>a.playState==='running'&&a.effect?.getTiming().iterations!==Infinity).length};
      });
      vp.scenes.push({index:i,...geometry});
      check(`${label}: scene ${i+1} layout`,!geometry.missing&&geometry.fits&&Math.abs(geometry.ratio-16/9)<0.01&&geometry.overflow.length===0,geometry);
      check(`${label}: scene ${i+1} images`,geometry.blankImages?.length===0,geometry.blankImages);
      check(`${label}: scene ${i+1} instant settled`,geometry.runningAnimations===0,geometry.runningAnimations);
      if(v===0||v===1&&!fast||mobile&&args.includes('--mobile-shots')){
        const name=v===0?`${String(i+1).padStart(2,'0')}.png`:`${label}-${String(i+1).padStart(2,'0')}.png`;
        await page.screenshot({path:path.join(output,name),animations:'disabled'});
      }
    }
    await go(page,20);
    const timeline=await page.evaluate(async()=>{
      const scene=document.querySelector('.scene.active');
      const moments=[];
      for(const t of [1,4,6.8,9.5,12,16.25,28]){
        await window.deck.seek(t);
        moments.push([...scene.querySelectorAll('.semesterShot')].filter(e=>Number(e.style.opacity)>.99).length);
      }
      return {moments,arcs:[...scene.querySelectorAll('[data-line]')].filter(e=>Number(e.style.strokeDashoffset)===0).length};
    });
    check(label+': next semester one complete turn',timeline.arcs===4&&timeline.moments.join(',')==='0,2,4,6,8,8,8',timeline);
    await go(page,21);
    const links=await page.evaluate(()=>Array.from(document.querySelector('.scene.active')?.querySelectorAll('a')||[]).map(a=>({text:a.textContent.trim(),raw:a.getAttribute('href'),href:a.href})));
    const expected=['https://github.com/shan1343/shape-openai-showcase','https://shan1343.github.io/shape-openai-showcase/','https://sesepark.github.io/smartphone-g1-teleop/','https://www.snu-shape.com/'];
    check(label+': final destinations',links.length===4&&links.every((link,i)=>link.raw===expected[i]),links);
    const contact=await page.evaluate(()=>{
      const slide=document.querySelector('.scene.active'),site=slide.querySelector('a[href="https://www.snu-shape.com/"]');
      if(!site)return false;
      const r=site.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
      return slide.querySelectorAll('a.qr img[alt$=" QR"]').length===3&&site.target==='_blank'&&site.relList.contains('noopener')&&site.contains(hit);
    });
    check(label+': three QR codes and clickable website',contact);
    for(const link of links){
      let valid=false,reason='';
      try{const u=new URL(link.href); valid=!!link.raw&&!/^\s*(#?$|javascript:|about:)/i.test(link.raw)&&['https:','http:','file:'].includes(u.protocol); if(u.protocol==='file:'){const {fileURLToPath}=require('node:url');valid=valid&&fs.existsSync(fileURLToPath(u));} if(u.hash&&u.protocol==='file:') valid=valid&&await page.evaluate(hash=>!!document.getElementById(decodeURIComponent(hash.slice(1))),u.hash);}catch(e){reason=e.message;}
      check(`${label}: final href`,valid,{...link,reason});
    }
    for(const mediaSlide of [17,20]){
    await go(page,mediaSlide-1);
    await page.evaluate(()=>document.querySelector('.scene.active video')?.load());
    await page.waitForFunction(()=>{const v=document.querySelector('.scene.active video');return !v||v.readyState>=2||v.error;},{},{timeout:fast?8000:20000}).catch(()=>{});
    const video=await page.evaluate(()=>Array.from(document.querySelectorAll('.scene.active video')).map(v=>({src:(v.currentSrc||v.getAttribute('src')||"").slice(0,20),readyState:v.readyState,width:v.videoWidth,height:v.videoHeight,duration:Number.isFinite(v.duration)?v.duration:null,error:v.error?{code:v.error.code,message:v.error.message}:null})));
    check(`${label}: scene ${mediaSlide} video loaded`,video.length>0&&video.every(v=>v.readyState>=2&&v.width>0&&v.height>0&&!v.error),video);
    }
    await go(page,0);
    for(const [key,expected] of [['ArrowRight',1],['ArrowLeft',0],['Space',1],['End',21],['Home',0]]){
      await page.keyboard.press(key);await page.waitForTimeout(fast?120:650);await settle(page);await verifyIndex(page,`${label}: key ${key}`,expected);
    }
    await go(page,5);await page.keyboard.press('r');await settle(page);await verifyIndex(page,`${label}: R replay preserves scene`,5);
    await page.keyboard.press('f');
    await page.waitForFunction(()=>!!document.fullscreenElement,{},{timeout:2000}).catch(()=>{});
    check(`${label}: F fullscreen`,await page.evaluate(()=>!!document.fullscreenElement));
    await page.keyboard.press('Escape');await settle(page);
    if(mobile){
      await go(page,0);
      const cdp=await context.newCDPSession(page);
      const y=Math.floor(viewport.height/2),start=Math.floor(viewport.width*.8),end=Math.floor(viewport.width*.2);
      // Intermediate moves avoid a zero-duration fling being interpreted as browser history navigation.
      const swipe=async(a,b)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:a,y}]});for(let n=1;n<=5;n++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:a+(b-a)*n/5,y}]});await page.waitForTimeout(35);}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(fast?150:650);await settle(page);};
      await swipe(start,end);await verifyIndex(page,`${label}: swipe left`,1);
      await swipe(end,start);await verifyIndex(page,`${label}: swipe right`,0);
      await cdp.detach();
    }
    await context.close();
  }
  check('No page JavaScript errors',report.pageErrors.length===0,report.pageErrors);
  check('No console errors',!report.console.some(c=>c.type==='error'),report.console.filter(c=>c.type==='error'));
  check('No remote resource dependencies',report.blockedRequests.length===0,report.blockedRequests);
  check('No failed local resources',!report.requestFailures.some(r=>/^(file|data|blob):/.test(r.url)),report.requestFailures.filter(r=>/^(file|data|blob):/.test(r.url)));
}
fs.mkdirSync(output,{recursive:true});
main().then(()=>{flush();console.log(`${report.pass?'PASS':'FAIL'}: ${report.checks.filter(c=>c.pass).length}/${report.checks.length} checks; ${path.join(output,'summary.json')}`);process.exitCode=report.pass?0:1;}).catch(err=>{report.fatal=err.stack;check('Harness completed',false,err.message);flush();console.error(err.message);process.exitCode=2;}).finally(async()=>{if(browser)await browser.close();});
