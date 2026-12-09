# 지난 진행 기록이다. 지금 작업 방식은 루트 AGENTS.md를 따른다.
"""Build the SHAPE showcase deck from the official SHAPE template.

Clones template slides, swaps text while keeping each run's formatting, adds
pictures, speaker notes, and two hidden slots (education final, G1) for later.

usage: python tools/build_deck.py TEMPLATE IMGDIR OUT.pptx [--with-slots]

--with-slots appends two hidden slides marking where the education (#12) and G1 (#13)
scenes go. The published deck is built without them.

TEMPLATE is the SHAPE official deck template (shape-ppt-template-2026-09.pptx, kept by
the club, not in this repo). IMGDIR holds the education images from #12
(education/assets) and reserve-panel.png, cropped from
docs/evidence/equipment-reserve-20261201.png. Needs python-pptx and Pillow.
Make the PDF with LibreOffice using a profile that can see Pretendard.
"""
import copy
import sys

from PIL import Image
from pptx import Presentation
from pptx.oxml.ns import qn
from pptx.enum.text import PP_ALIGN
from pptx.util import Emu, Inches

TEMPLATE, IMGDIR, OUT = sys.argv[1:4]
WITH_SLOTS = "--with-slots" in sys.argv[4:]
REPO = "https://github.com/shan1343/shape-openai-showcase"
COLAB = ("https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/"
         "ad64c0dad386efdc6a41b0650409bf2f14982062/education/w4-attention.ipynb")

prs = Presentation(TEMPLATE)
src = list(prs.slides)
N_TEMPLATE = len(src)


def dup(n):
    """Append a copy of template slide n (1-based)."""
    s = src[n - 1]
    new = prs.slides.add_slide(s.slide_layout)
    for shp in list(new.shapes):
        shp._element.getparent().remove(shp._element)
    for el in s.shapes._spTree.iterchildren():
        if el.tag in (qn("p:nvGrpSpPr"), qn("p:grpSpPr")):
            continue
        new.shapes._spTree.append(copy.deepcopy(el))
    bg = s._element.cSld.find(qn("p:bg"))
    if bg is not None:
        new._element.cSld.insert(0, copy.deepcopy(bg))
    return new


def shape(slide, name, nth=0):
    found = [sh for sh in slide.shapes if sh.name == name]
    return found[nth]


def fill(shp, paras):
    """paras: list of (template_paragraph_index, [run texts])."""
    tb = shp.text_frame._txBody
    tpl = tb.findall(qn("a:p"))
    built = []
    for idx, texts in paras:
        p = copy.deepcopy(tpl[idx])
        runs = p.findall(qn("a:r"))
        for k, text in enumerate(texts):
            if k < len(runs):
                runs[k].find(qn("a:t")).text = text
            else:
                r = copy.deepcopy(runs[-1])
                r.find(qn("a:t")).text = text
                runs[-1].addnext(r)
                runs.append(r)
        # drop extra runs and any line break left after the last kept run
        for r in runs[len(texts):]:
            p.remove(r)
        kept = p.findall(qn("a:r"))
        if kept:
            nxt = kept[-1].getnext()
            while nxt is not None and nxt.tag == qn("a:br"):
                after = nxt.getnext()
                p.remove(nxt)
                nxt = after
        built.append(p)
    for p in tpl:
        tb.remove(p)
    for p in built:
        tb.append(p)


def one(shp, *texts):
    fill(shp, [(0, list(texts))])


def picture(slide, path, left, top, width, height, remove=None):
    if remove is not None:
        remove._element.getparent().remove(remove._element)
    w, h = Image.open(path).size
    scale = min(width / w, height / h)
    pw, ph = int(w * scale), int(h * scale)
    slide.shapes.add_picture(path, left + (width - pw) // 2, top + (height - ph) // 2, pw, ph)


def qr(slide, url, left, top, size):
    import qrcode
    path = f"{IMGDIR}/qr-{abs(hash(url))}.png"
    img = qrcode.make(url, border=2)
    img.save(path)
    slide.shapes.add_picture(path, left, top, size, size)


def caption(slide, text, left, top, width, ref):
    """A one-line text box styled like ref's first run."""
    box = slide.shapes.add_textbox(left, top, width, Inches(0.35))
    box.text_frame.text = text
    run = box.text_frame.paragraphs[0].runs[0]
    rpr = ref.text_frame.paragraphs[-1].runs[0]._r.find(qn("a:rPr"))
    run._r.replace(run._r.get_or_add_rPr(), copy.deepcopy(rpr))
    return box


def notes(slide, text):
    slide.notes_slide.notes_text_frame.text = text


def hide(slide):
    slide._element.set("show", "0")


# 1 표지
s = dup(1)
one(shape(s, "구획 라벨"), "OPENAI STUDENT COLLECTIVE · SHOWCASE")
one(shape(s, "Title 1"), "Codex로 수업을 준비하고,", "AI와 만든 웹으로 장비를 나눕니다")
one(shape(s, "Subtitle 2"), "서울대학교 휴머노이드·Physical AI 동아리 SHAPE")
one(shape(s, "날짜"), "2026. 12. 22.")
notes(s, "(표지에서 바로 다음 장으로 넘어간다.)")

# 2 숫자
s = dup(14)
one(shape(s, "구획 라벨"), "SHAPE")
one(shape(s, "제목"), "서울대 기계공학부의 휴머노이드 로봇 동아리")
fill(shape(s, "숫자 활동 부원"), [(0, ["70", "명"]), (1, ["2기 부원"])])
fill(shape(s, "숫자 학기 프로젝트"), [(0, ["14", "종"]), (1, ["함께 쓰는 장비"])])
fill(shape(s, "숫자 함께 쓰는 장비"), [(0, ["10", "회"]), (1, ["한 학기 교육 과정"])])
one(shape(s, "설명"), "2026년 4월 창립. 정회원 30·준회원 40. 교육은 W1 OT부터 W10 DemoDay(1월 30일)까지. 12월 1일 동아리 홈 기준.")
notes(s, "SHAPE는 서울대 기계공학부의 휴머노이드 로봇 동아리입니다. 2기 부원이 70명이에요. 로봇 팔, GPU, 카메라까지 장비 14종을 함께 쓰고, 학기마다 신입 부원을 위한 수업을 엽니다.")

# 3 질문
s = dup(11)
one(shape(s, "구획 라벨"), "QUESTION")
one(shape(s, "한 줄"), "한 학기 뒤 신입 부원이 로봇 팔로", "물체를 집으려면?")
one(shape(s, "받침 문장"), "교육팀이 학기 초에 던진 질문입니다. 첫 수업에서 무엇을 가르쳐야 할지 Codex와 함께 거꾸로 따라 올라갔습니다.")
notes(s, "교육팀이 학기 초에 던진 질문은 하나였습니다. 한 학기 뒤 신입 부원이 로봇 팔로 물체를 집으려면, 첫 수업에서 무엇을 가르쳐야 할까?")

# 4 구역 01
s = dup(4)
one(shape(s, "섹션 번호"), "01")
one(shape(s, "Title 1"), "수업 준비")
one(shape(s, "Text Placeholder 2"), "강사가 짚은 숫자를 학생이 직접 바꾼다")
notes(s, "첫 번째는 수업 준비입니다.")

# 5 커리큘럼
s = dup(16)
one(shape(s, "구획 라벨"), "01. CURRICULUM")
one(shape(s, "제목"), "로봇 팔에서 거꾸로 짠 한 학기")
for (old_m, old_s), (m, title, sub) in zip(
    [("월 3월", "단계 모집과 배정"), ("월 4월", "단계 주제 정하기"), ("월 5월", "단계 중간 점검"), ("월 6월", "단계 공개 시연")],
    [("W2 · 10월 1일", "로봇 하드웨어·동역학", "SO-101 조립 실습"),
     ("W3–W4", "AI 기초", "신경망·CNN·RNN·Transformer"),
     ("W5–W6", "강화학습", "PPO와 Sim-to-Real"),
     ("W7–W8 · 11월 26일", "모방학습", "Behavior Cloning·ACT·Diffusion Policy")],
):
    one(shape(s, old_m), m)
    fill(shape(s, old_s), [(0, [title]), (1, [sub])])
notes(s, "교육팀장은 Codex와 함께 필요한 개념을 거슬러 올라가 주차별 일정을 짰습니다. 로봇 하드웨어에서 시작해 AI 기초, 강화학습, 모방학습 순서입니다. 매주 장표와 발표자 메모, 실습 코드가 같은 숫자를 써야 했고, 그 제작과 검산을 Codex에 맡겼습니다.")

# 6 W4 그림
s = dup(18)
one(shape(s, "구획 라벨"), "01. W4 ATTENTION")
one(shape(s, "제목"), "장표의 숫자를 학생이 바꿔 봅니다")
box = shape(s, "사진 자리")
picture(s, f"{IMGDIR}/w4-ppt-colab.png", box.left, box.top, box.width, box.height, remove=box)
fill(shape(s, "사진 설명"), [
    (0, ["같은 숫자, 세 가지 자료"]),
    (1, ["Codex가 장표·발표자 메모·실습 코드를 같은 예제로 만들고 계산을 맞췄습니다. 공개 노트북은 그 실습을 쇼케이스용으로 옮긴 판입니다."]),
    (2, ["직접 바꿔 보기"]),
    (3, ["BANK_QUERY를 1.0에서 2.0으로 바꾸면 money의 비중이 0.7054에서 0.8789로 커집니다."]),
])
desc = shape(s, "사진 설명")
qr(s, COLAB, Inches(11.6), Inches(5.55), Inches(0.9))
caption(s, "Colab에서 직접 열기 →", Inches(9.05), Inches(5.85), Inches(2.45), desc).text_frame.paragraphs[0].alignment = PP_ALIGN.RIGHT
notes(s, "장표에서 강사가 짚는 숫자는 0.7054입니다. 학생은 Colab에서 Query 하나를 1에서 2로 바꿔 봅니다. 0.8789가 됩니다. 설명을 들은 계산을 자기 손으로 바꿔 보는 거죠.\n[화면] 시간이 되면 Colab에서 BANK_QUERY = 2.0으로 바꿔 실행한다. 런타임은 미리 연결해 둔다. 네트워크가 안 되면 이 장의 그림 오른쪽 출력으로 같은 말을 한다.")

# 7 W3 피드백
s = dup(18)
one(shape(s, "구획 라벨"), "01. FEEDBACK")
one(shape(s, "제목"), "한 번 고친 설명을 다음 주에도 씁니다")
box = shape(s, "사진 자리")
picture(s, f"{IMGDIR}/w3-backward-feedback.png", box.left, box.top, box.width, box.height, remove=box)
fill(shape(s, "사진 설명"), [
    (0, ["W3 초안"]),
    (1, ["학생이 신경망 그림과 미분값 표를 번갈아 보며 어느 값이 어느 연결인지 찾아야 했습니다."]),
    (2, ["고친 뒤"]),
    (3, ["교육팀장이 같은 그림 위에 거꾸로 가는 화살표와 미분값을 그려 달라고 했고, Codex가 장표를 고쳤습니다."]),
])
notes(s, "W3 초안은 학생이 그림과 미분값 표를 번갈아 봐야 했습니다. 교육팀장이 같은 그림 위에 화살표와 값을 그려 달라고 했습니다.")

# 8 제작 지침 인용
s = dup(20)
one(shape(s, "구획 라벨"), "01. CODEX SKILL")
one(shape(s, "인용"), "Backward는 Forward와 동일한 Network에서", "반대 방향의 Gradient를 표시한다.")
one(shape(s, "말한 사람"), "SHAPE 교육팀 제작 지침", " · Codex가 새 주차를 만들기 전에 읽는 Skill 파일")
notes(s, "이 원칙을 Codex가 읽는 제작 지침에 한 줄로 적었습니다. 다음 주 W4의 BPTT 장표가 같은 방식으로 나왔습니다. 화살표를 세 칸 거슬러 가면 1 × 0.5 × 0.5 × 0.5 = 0.125가 됩니다.")

# 10 구역 02
s = dup(4)
one(shape(s, "섹션 번호"), "02")
one(shape(s, "Title 1"), "장비 운영")
one(shape(s, "Text Placeholder 2"), "운영진 승인 없이 돌아가는 예약")
notes(s, "두 번째는 장비입니다.")

# 11 전후
s = dup(22)
one(shape(s, "구획 라벨"), "02. CHANGE")
one(shape(s, "제목"), "승인을 기다리던 예약이 바로 확정됩니다")
fill(shape(s, "비교 지금"), [
    (0, ["이전"]),
    (1, ["예약 신청이 들어올 때마다 운영진 한 사람이 승인했습니다"]),
    (2, ["확정 알림은 웹 안에서만 보였습니다"]),
    (3, ["외부 팀의 OMY 일정은 시간표에 없었습니다"]),
])
fill(shape(s, "비교 앞으로"), [
    (0, ["지금 · 10월 28일부터"]),
    (1, ["빈 시간을 고르면 그 자리에서 확정됩니다"]),
    (2, ["라이센스·사용 제한·시간 겹침은 서버가 확인합니다"]),
    (3, ["사람은 사진 기록이 빠진 경우만 봅니다"]),
])
notes(s, "장비 14종을 70명이 나눠 쓰는데, 처음엔 예약마다 운영진 한 사람이 승인했어요. 예약 담당 학생이 이 단계를 없앴습니다. 지금은 빈 시간을 고르면 바로 확정됩니다.")

# 12 날짜별 결정
s = dup(23)
one(shape(s, "구획 라벨"), "02. DECISIONS")
one(shape(s, "제목"), "예약 담당 학생이 정한 다섯 가지")
for (old_w, old_t), (w, t) in zip(
    [("때 1분기", "할 것 팀 정비"), ("때 2분기", "할 것 첫 보행"), ("때 3분기", "할 것 대회 참가"),
     ("때 4분기", "할 것 공개 시연"), ("때 내년", "할 것 다음 기수에 넘기기")],
    [("8월 29일", "겹친 신청만 사람에게"), ("10월 26일", "알림을 Slack 스레드로"), ("10월 28일", "선착순 즉시 확정"),
     ("11월 12일", "외부 팀 캘린더 일정"), ("11월 14일", "장비별 사진 면제")],
):
    one(shape(s, old_w), w)
    one(shape(s, old_t), t)
dots = [sh for sh in s.shapes if sh.name == "점"]
first = dots[0]._element.spPr
for d in dots[1:]:
    sp = d._element.spPr
    for tag in ("a:solidFill", "a:noFill", "a:ln"):
        for el in sp.findall(qn(tag)):
            sp.remove(el)
    geom = sp.find(qn("a:prstGeom"))
    geom.addnext(copy.deepcopy(first.find(qn("a:ln"))))
    geom.addnext(copy.deepcopy(first.find(qn("a:solidFill"))))
todo = [sh for sh in s.shapes if sh.name.startswith("할 것 ")]
todo_rpr = todo[0].text_frame.paragraphs[0].runs[0]._r.find(qn("a:rPr"))
for lab in todo[1:]:
    r = lab.text_frame.paragraphs[0].runs[0]._r
    r.replace(r.find(qn("a:rPr")), copy.deepcopy(todo_rpr))
labels = [sh for sh in s.shapes if sh.name.startswith("때 ")]
lab_rpr = labels[0].text_frame.paragraphs[0].runs[0]._r.find(qn("a:rPr"))
for lab in labels[1:]:
    r = lab.text_frame.paragraphs[0].runs[0]._r
    r.replace(r.find(qn("a:rPr")), copy.deepcopy(lab_rpr))
one(shape(s, "안내"), "날짜는 동아리 웹 저장소의 커밋 날짜입니다. 사진 기록이 빠지면 1회 경고, 2회부터 3일 정지입니다.")
notes(s, "학생은 승인할 때 실제로 확인하던 걸 적었습니다. 라이센스, 사용 제한, 시간 겹침은 서버가 보고, 사진 기록이 빠진 경우만 사람이 봅니다. 확정 알림은 부원이 이미 쓰는 Slack 예약 채널로 옮겼고, 예약마다 스레드가 생깁니다.")

# 13 Codex와 정한 외부 팀 규칙
s = dup(17)
one(shape(s, "구획 라벨"), "02. WITH CODEX")
one(shape(s, "제목"), "11월 12일, 외부 팀 규칙을 Codex와 정했습니다")
for name, (num, title, body) in zip(
    ["단계 01", "단계 02", "단계 03", "단계 04"],
    [("01", "첫 요청", "대상 장비가 빠진 채 시작했습니다"),
     ("02", "정정", "대상을 OMY로 바로잡았습니다"),
     ("03", "덧붙임", "2호기 기본 배정, 팀 접두어 오타 허용"),
     ("04", "Codex", "기존 연동 조사, 구현, 테스트, 운영 배포")],
):
    fill(shape(s, name), [(0, [num]), (1, [title]), (2, [body])])
one(shape(s, "마감"), "요청을 네 번 고친 끝에 ", "규칙 확정")
notes(s, "웹 계정이 없는 외부 팀 규칙은 Codex와 대화하며 정했는데, 요청을 네 번 고쳤습니다. 처음 요청에는 대상 장비가 빠져 있었고, 학생이 OMY로 정정한 뒤 2호기 기본 배정과 접두어 오타 허용을 덧붙였습니다. 구현·테스트·배포는 Codex가 맡았습니다.")

# 14 지금 화면
s = dup(18)
one(shape(s, "구획 라벨"), "02. NOW")
one(shape(s, "제목"), "로그인하지 않아도 보이는 예약 화면")
box = shape(s, "사진 자리")
picture(s, f"{IMGDIR}/reserve-panel.png", box.left, box.top, box.width, box.height, remove=box)
fill(shape(s, "사진 설명"), [
    (0, ["맨 위 안내"]),
    (1, ["“신청하면 운영진 승인 없이 선착순으로 바로 확정됩니다.”"]),
    (2, ["시간표"]),
    (3, ["‘외부 일정’은 공유 구글 캘린더에서 읽은 외부 팀 일정, ‘확정됨’은 신청 즉시 확정된 예약입니다. 12월 1일 비로그인 화면입니다."]),
])
notes(s, "[화면] 가능하면 www.snu-shape.com 의 AI Worker 예약 양식을 비로그인 브라우저로 연다. 회원 이름이 보이지 않게 로그인하지 않은 창을 쓴다. 안 되면 이 장 그대로.")

# 16 AI가 한 일
s = dup(15)
one(shape(s, "구획 라벨"), "AI")
one(shape(s, "제목"), "AI가 한 일과 근거")
tbl = shape(s, "Table 4").table
rows = [
    ("사례", "도구", "한 일", "근거"),
    ("수업 준비", "Codex", "일정·자료 후보 비교, 장표·메모·실습 코드 제작, 계산 대조, 렌더 비교", "교육 사례 페이지, 공개 노트북"),
    ("장비 운영", "Claude Code", "동아리 웹 커밋 215개 중 103개 공동 작성, 자동 확정 첫 단계", "커밋의 공동작성 표시"),
    ("장비 운영", "Codex", "11월 4일·12–14일 예약 오류 전수조사, 외부 팀 연동, 안내 문구, 사진 면제, 운영 배포", "Codex 세션 기록, 커밋 6개"),
    ("두 사례", "ChatGPT", "쓰지 않았습니다", "—"),
]
for ri, row in enumerate(rows):
    for ci, text in enumerate(row):
        cell = tbl.cell(ri, ci)
        r = cell.text_frame.paragraphs[0].runs
        if r:
            r[0].text = text
            for extra in r[1:]:
                extra._r.getparent().remove(extra._r)
        else:
            cell.text_frame.paragraphs[0].text = text
        if ci == 3:
            ref = tbl.cell(ri, 2).text_frame.paragraphs[0]
            para = cell.text_frame.paragraphs[0]
            para._p.get_or_add_pPr().set("algn", "l")
            ref_rpr = ref.runs[0]._r.find(qn("a:rPr"))
            for run in para.runs:
                run._r.replace(run._r.find(qn("a:rPr")), copy.deepcopy(ref_rpr))
for ci, w in enumerate([1.5, 1.6, 5.6, 3.0]):
    tbl.columns[ci].width = Inches(w)
one(shape(s, "표 설명"), "9월 21일–11월 5일(10월 Slack 연동·즉시 확정 포함)과 11월 20–21일 커밋은 어떤 도구를 썼는지 기록이 없어 표에서 뺐습니다.")
notes(s, "AI가 한 일과 확인한 범위는 도구별로 나눠 적었습니다. 수업은 Codex와 만들었고, 웹은 커밋의 절반 가까이를 Claude Code와 썼고 11월 외부 팀 연동은 Codex가 했습니다. 확인하지 못한 건 확인하지 못했다고 적었어요.")

# 17 해 볼 것
s = dup(12)
one(shape(s, "구획 라벨"), "TRY")
one(shape(s, "제목"), "여러분 동아리에서 해 볼 것")
fill(shape(s, "패널 스터디"), [(0, ["수업이나 발표를 준비한다면"]),
    (1, ["예제 하나를 정해 장표·메모·실습 코드가 같은 숫자를 쓰게 하세요. 고친 설명 방식은 Codex가 읽는 지침 파일에 한 줄로 남기세요."])])
fill(shape(s, "패널 프로젝트"), [(0, ["매번 사람이 승인하는 일이 있다면"]),
    (1, ["그 승인에서 실제로 확인하는 조건을 적으세요. 서버가 볼 수 있는 조건과 사람만 판단할 예외를 나눠 Codex에 구현을 맡기세요."])])
notes(s, "두 가지를 가져가 보세요. 수업을 준비한다면 예제 하나를 정해 장표·메모·코드를 같은 숫자로 만들게 하고, 고친 설명 방식은 지침 파일에 한 줄 남기세요. 매번 사람이 승인하는 일이 있다면, 그 승인에서 실제로 무엇을 확인하는지부터 적어 보세요.")

# 18 마무리
s = dup(27)
one(shape(s, "Title 1"), "직접 열어 보세요")
one(shape(s, "Text Placeholder 2"), "github.com/shan1343/shape-openai-showcase")
btn = shape(s, "단추")
one(btn, "레포 열기")
btn.click_action.hyperlink.address = REPO
qr(s, REPO, Inches(10.3), Inches(2.6), Inches(2.0))
notes(s, "README에 오늘 본 화면과 근거, 확인한 범위가 그대로 있습니다. 감사합니다.")

# 숨긴 자리는 맨 끝에 둔다(쪽 번호가 건너뛰지 않게). 공개본에는 넣지 않는다.
if WITH_SLOTS:
    # 9 교육 최종본 자리 (숨김)
    s = dup(5)
    one(shape(s, "제목"), "[숨김] 교육 최종본 자리")
    fill(shape(s, "본문"), [
        (0, ["교육 #12 최종본이 오면 이 장을 8번 장(제작 지침) 뒤로 옮겨 담당자가 고른 장면 하나를 넣고 숨김을 푼다. 실습 재사용이나 LeRobot SO-101 적용처럼 새로 확인된 장면이 후보다."]),
        (1, ["넣기 전에 확인할 것: 공개 가능한 판본과 쪽, 당시 Codex·ChatGPT가 한 일의 근거, 수업에서 실제로 쓴 범위. 자리와 순서는 submission/review.md의 ‘교육·G1 추가 통합’을 따른다."]),
    ])
    hide(s)
    notes(s, "숨긴 장. 발표 모드에서는 보이지 않는다.")

    # 15 G1 자리 (숨김)
    s = dup(5)
    one(shape(s, "제목"), "[숨김] G1 연구 장면 자리")
    fill(shape(s, "본문"), [
        (0, ["G1 #13 판본이 오면 이 장을 ‘AI가 한 일’ 장 앞으로 옮겨 연구 장면 하나를 넣고 숨김을 푼다. 이 장이 들어가면 ‘AI가 한 일’ 설명은 한 문장으로 줄인다."]),
        (1, ["넣기 전에 확인할 것: 공동저자의 공개 동의, 투고·채택과 시뮬레이션·실물 중 확인한 단계, 원저자 결과와 팀이 한 일의 구분, 당시 AI 기여 근거. 특히 ChatGPT를 쓴 장면이면 폼의 ChatGPT 문항도 함께 고친다."]),
    ])
    hide(s)
    notes(s, "숨긴 장. 발표 모드에서는 보이지 않는다.")

# remove the original template slides
sld = prs.slides._sldIdLst
for sid in list(sld)[:N_TEMPLATE]:
    prs.part.drop_rel(sid.rId)
    sld.remove(sid)

cp = prs.core_properties
cp.title = "SHAPE · OpenAI 쇼케이스 발표자료 (2026.12.22)"
cp.author = "SHAPE"
cp.subject = "Codex로 수업을 준비하고, AI와 만든 웹으로 장비를 나눕니다"
cp.keywords = "SHAPE, OpenAI Student Collective, Codex"
prs.save(OUT)
print("slides", len(prs.slides), "hidden", sum(1 for s in prs.slides if s._element.get("show") == "0"))
