# 발표자료 제작 원본

`../SHAPE-showcase-20261222.pptx`를 만드는 코드다. 다음 발표를 만들 사람은 장 하나를 고칠 때 `build_v4.py`의 해당 함수(`s_web_flow` 등)만 바꾸고 다시 빌드하면 된다.

| 파일 | 하는 일 |
| --- | --- |
| `build_v4.py` | 20장 전체. 장마다 함수 하나, 발표자 메모(원고 · 클릭 · 대체 컷 · 근거)와 시간 배분(`DUR`)도 여기서 만든다 |
| `v4kit.py` | 공식 템플릿의 로고 · 구간 라벨 · 쪽 번호 · 바닥글을 새 장에 복사하고 제목 · 출처 · 표식(사람 = 검정, Codex = 파랑)을 그린다 |
| `deckkit.py` · `v3kit.py` | 글상자 · 도형 · 그림 · 영상 넣기, 클릭 애니메이션(나타나기 · 닦아내기 · 이동 경로), 모핑 전환 |
| `g1_motion.py` | 15장 영상. G1 실험 7 기록(run7.json · run7.bin)을 프레임 그림으로 다시 그린다. 이후 `ffmpeg -framerate 30 -i f%04d.png -pix_fmt yuv420p out.mp4` |
| `fragments.py` | 통합 덱에서 영역별 장만 떼어 `web/slides/web.pptx` 같은 조각을 만든다 |
| `render3.sh` | LibreOffice로 PDF와 장별 PNG를 만든다(한글 · 영문 사이 자동 간격을 끈 뒤 내보냄) |

## 실행

```bash
pip install python-pptx pillow matplotlib numpy
# 1) tpl/ 에 동아리 드라이브의 공식 프레젠테이션 템플릿 사본을 둔다(공개 저장소에는 넣지 않았다)
# 2) 사진 · 캡처 원본 폴더를 SHAPE_MEDIA로 지정한다(얼굴 흐림 전 원본은 공개하지 않는다)
SHAPE_MEDIA=/path/to/media python build_v4.py out.pptx
python fragments.py out.pptx web.pptx 4 6
./render3.sh out.pptx preview 60      # preview.pdf, preview-01.png ...
```

`STORY=6:3 python build_v4.py out.pptx`처럼 실행하면 6장의 클릭 세 번까지만 보이는 상태로 만들어, 클릭마다 겹침이 없는지 확인할 수 있다.
