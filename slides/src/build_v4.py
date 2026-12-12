"""SHAPE × OpenAI showcase deck, v4: built on a copy of the official SHAPE template.
python build_v4.py OUT.pptx      (STORY=slide:k renders the first k click steps of one slide)
"""
import sys
from pathlib import Path
from pptx.util import Inches, Pt
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR
from v4kit import (Deck, head, src, chip, handoff, frame, link, tx, box, line, picture, animate, transition, movie, note, _run,
                   INK, MUTE, RULE, SOFT, BLUE, NAVY, DEEP, BLUE_T, TINT, SKY, WHITE, FONT)

import os
M = Path(os.environ.get('SHAPE_MEDIA', 'media'))  # 사진 · 캡처 원본 폴더(공개 저장소에 없는 파일 포함)
REPO = Path(__file__).resolve().parents[2]
V3, V4, G1 = M / 'v3', M / 'v4', M / 'g1'
URL = {'repo': 'https://github.com/shan1343/shape-openai-showcase',
       'demo': 'https://shan1343.github.io/shape-openai-showcase/',
       'replay': 'https://sesepark.github.io/smartphone-g1-teleop/'}
D = Deck()
DUR = [15, 30, 35, 30, 35, 35, 30, 30, 35, 25, 15, 40, 25, 30, 40, 30, 15, 25, 50, 30]
TIMES, _t = {}, 0
for _i, _d in enumerate(DUR, 1): TIMES[_i] = (_t, _t + _d); _t += _d


def notes(s, time, script, click, show, src_='', fallback='', nxt=''):
    a, b = TIMES[s._n]
    time = f'{a // 60}:{a % 60:02d}–{b // 60}:{b % 60:02d} · {b - a}초'
    body = [f'v4-{s._n:02d}', f'[{time}]', f'원고: {script}', f'클릭: {click}', f'보여줄 곳: {show}']
    if fallback: body.append(f'대체 컷: {fallback}')
    if src_: body.append(f'근거: {src_}')
    if nxt: body.append(f'넘기는 이유: {nxt}')
    note(s, '\n'.join(body))


def rawpic(s, img, x, y, w, crop=(0, 0, 1, 1), name=None, h=None):
    """Native picture with PowerPoint cropping (same image part on every slide, so Morph can zoom it)."""
    from PIL import Image
    iw, ih = Image.open(img).size
    cw, ch = (crop[2] - crop[0]) * iw, (crop[3] - crop[1]) * ih
    h = h or w * ch / cw
    p = s.shapes.add_picture(str(img), Inches(x), Inches(y), Inches(w), Inches(h))
    p.crop_left, p.crop_top, p.crop_right, p.crop_bottom = crop[0], crop[1], 1 - crop[2], 1 - crop[3]
    if name: p.name = name
    return p


def dot(s, x, y, d=0.16, fill=INK, name=None):
    return box(s, x - d / 2, y - d / 2, d, d, fill=fill, shape=MSO_SHAPE.OVAL, name=name)


# ------------------------------------------------------------------ 1 cover
def s_cover():
    s = D.new('cover')
    tx(s, 'SNU Humanoid And Physical Embodied AI', 0.5, 1.38, 6, 0.3, size=10, bold=True)
    tx(s, '한 학생이 고친 것이\n다음 학생의\n출발점이 된다', 0.5, 1.9, 6.9, 2.6, size=44, ls=1.08, name='title')
    tx(s, 'SHAPE × OpenAI Showcase', 0.5, 4.55, 6.5, 0.5, size=22, color=BLUE)
    tx(s, 'STUDENT SHOWCASE · 2026 2학기', 0.5, 5.42, 5, 0.3, size=10.5, color=BLUE, bold=True)
    tx(s, '서울대 휴머노이드 로봇 동아리가 Codex와 함께\n웹 · 교육 · 대회 · G1 연구를 이어 간 기록', 0.5, 5.78, 6.6, 0.8, size=15, color=MUTE, ls=1.15)
    box(s, 7.81, 1.21, 4.48, 4.48, fill=TINT, shape=MSO_SHAPE.OVAL)
    p = picture(s, REPO / 'assets/hero-g1-lab-20261102.jpg', 8.31, 1.71, 3.48, 3.48, crop=(330 / 1280, 0.0, 1050 / 1280, 1.0), fill_box=True, name='!!hero')
    p.auto_shape_type = MSO_SHAPE.OVAL
    tx(s, 'UNITREE G1 · 연구실, 11월 2일 · 얼굴 흐림', 8.31, 5.8, 4, 0.25, size=8, color=BLUE, bold=True)
    tx(s, 'SHAPE · 서울대학교 · 2026. 12. 22', 9.2, 6.67, 3.1, 0.25, size=10.5, color=MUTE, align='r')
    transition(s)
    notes(s, '0:00–0:15 · 15초',
          '안녕하세요, 서울대 휴머노이드 로봇 동아리 SHAPE입니다. 오늘은 한 학생이 AI와 함께 고친 것이 다음 학생의 출발점이 되는 과정을 보여 드리겠습니다.',
          '없음.', '오른쪽 원 안의 G1. 학생이 팔을 들면 G1이 따라 든다.', 'assets/hero-g1-lab-20261102.jpg(11월 2일 연구실, 얼굴 흐림)', '사진이 안 나오면 제목만 읽고 넘어간다.', nxt='우승 장면으로 바로 들어간다.')


# ------------------------------------------------------------------ 2 win
def s_win():
    s = D.new('light', section=0)
    head(s, '01 · WIN', '학부생 8명이 휴머노이드 경진대회에서 종합 우승했다', size=28)
    y, h = 2.2, 3.85
    ph = [(M / 'competition/c1_taskA_basket_carry_snu-me-notice.jpg', 316 / 560, '바구니 옮기기'),
          (M / 'competition/c2_blur.jpg', 282 / 506, '상품 진열'),
          (M / 'competition/c7_podium_blurred_existing-deck.jpg', 1240 / 1500, '시상 · 11월 14일, 대구')]
    x = 0.67
    # 경기 사진 두 장을 크게, 시상 사진은 좁게(명세 07: 시상대보다 경기 장면)
    for (img, r, cap), w in zip(ph, (2.75, 2.75, 1.95)):
        picture(s, img, x, y, w, h, fill_box=True)
        tx(s, cap, x, y + h + 0.08, w + 0.3, 0.28, size=11, color=MUTE)
        x += w + 0.14
    n1 = tx(s, '293.8', 8.9, 2.15, 3.9, 1.0, size=60, bold=True, name='!!n1')
    n1b = tx(s, '300점 만점 · 시뮬레이션 경기 1위', 8.95, 3.15, 3.9, 0.3, size=13, color=MUTE)
    n1c = tx(s, '배송 100 · 진열 96.7 · 계산 97.1', 8.95, 3.45, 3.9, 0.3, size=11.5, color=MUTE)
    n2 = tx(s, '1위', 8.9, 3.95, 3.9, 1.0, size=60, bold=True)
    n2b = tx(s, '실물 로봇 경기 · 금메달과 산업통상부장관상', 8.95, 4.95, 3.9, 0.3, size=13, color=MUTE)
    q = box(s, 8.9, 5.6, 3.77, 0.7, fill=NAVY, radius=0.08)
    qt = tx(s, '이 팀은 무엇을 AI에 맡기고, 무엇을 직접 정했을까?', 9.1, 5.6, 3.5, 0.7, size=15, color=WHITE, bold=True, anchor='m')
    src(s, '점수와 수상: 서울대 기계공학부 수상 공지(11월 25일) · 경기 사진도 같은 공지, 얼굴 흐림 · 시상 사진은 팀 제공, 얼굴 흐림')
    animate(s, [[n1, n1b, n1c, n2, n2b], [q, qt]], effects=['zoom', 'rise'])
    transition(s)
    notes(s, '0:15–0:45 · 30초',
          '사진은 11월 대구에서 열린 국제로봇콘테스트입니다. 휴머노이드가 바구니를 옮기고 상품을 진열합니다. (클릭) 학부생 여덟 명이 시뮬레이션 경기 300점 만점에 293.8점, 실물 경기도 1위로 종합 우승했습니다. (클릭) 오늘 질문은 이겁니다. 이 팀은 무엇을 AI에 맡기고, 무엇을 직접 정했을까요?',
          '2번: 숫자 → 질문.', '사진 세 장이 먼저, 숫자는 클릭 뒤.', 'competition/README.md 2장 · 학부 공지',
          nxt='우승의 공을 AI에 돌리지 않고, 학생이 정한 일을 보여 주러 간다.')


# ------------------------------------------------------------------ 3 how SHAPE works, one case
def s_shape():
    s = D.new('tint', section=1)
    head(s, '02 · HOW SHAPE WORKS', '사람이 정하고, 에이전트가 실행하고, 파일이 남는다',
         'W3 역전파 수업 장표 하나를 예로 든다. 조교는 자기 Codex로 강사의 자료를 읽고 고쳤다', size=30)
    xs = [1.55, 4.75, 7.95, 11.15]
    st = [('person', '사람이 정한다', 'W3 강사(교육팀장)', '표 대신 같은 그림 위에\n거슬러 가는 화살표로'),
          ('ai', '에이전트가 실행한다', '조교의 Codex', '장표 · 발표자 메모를\n같은 값으로 다시 만든다'),
          ('navy', '파일로 남는다', '수업 제작 스킬', 'Codex가 장표를 만들기 전\n먼저 읽는 규칙 파일'),
          ('white', '다음 수업이 연다', '다음 주 W4', '시간 역전파 장표가\n처음부터 그 방식으로')]
    rail = line(s, xs[0], 3.55, xs[-1], 3.55, color=SKY, w=2)
    G = []
    for k, (kind, verb, who, what) in enumerate(st):
        x = xs[k]
        fill = {'person': INK, 'ai': BLUE, 'navy': NAVY, 'white': WHITE}[kind]
        c = box(s, x - 0.42, 3.13, 0.84, 0.84, fill=fill, line=(BLUE if kind == 'white' else None), lw=2, shape=MSO_SHAPE.OVAL)
        tf = c.text_frame; tf.vertical_anchor = MSO_ANCHOR.MIDDLE
        p = tf.paragraphs[0]; p.alignment = 2; _run(p, f'{k + 1}', 20, BLUE if kind == 'white' else WHITE, True, FONT)
        a = tx(s, verb, x - 1.5, 4.17, 3.0, 0.38, size=18, bold=True, align='c')
        b = tx(s, who, x - 1.5, 4.58, 3.0, 0.32, size=14, color=BLUE, bold=True, align='c')
        d = tx(s, what, x - 1.5, 4.95, 3.0, 0.75, size=14, color=MUTE, align='c', ls=1.12)
        G.append([c, a, b, d])
    roles = [('웹', '활동의 입구'), ('GitHub', '다시 실행하는 결과'), ('노션 · 드라이브', '권한별 원자료'), ('Slack', '알림과 소통')]
    R = [line(s, 0.67, 5.95, 12.67, 5.95, color=RULE, w=0.75)]
    for k, (a, b) in enumerate(roles):
        R.append(tx(s, f'[[*:{a}]]  [[m:{b}]]', 0.67 + k * 3.0, 6.06, 3.0, 0.3, size=14))
    src(s, '네 곳 사이에 자동 동기화는 없다. 사람이 각자 계정으로 읽고 남긴다 · W3 사례: education/README.md(교육팀 기록)')
    animate(s, [G[0], G[1], G[2], G[3], R], effects=['rise', 'wipe', 'wipe', 'wipe', 'wipe'])
    transition(s)
    notes(s, '', 'SHAPE에서 일이 이어지는 방식을 W3 수업 장표 하나로 보여 드리겠습니다. (클릭) W3 강사가 표 대신 그림 위 화살표로 설명하자고 정하고, (클릭) 조교는 자기 Codex로 장표를 다시 만들고, (클릭) 고친 방식을 수업 제작 스킬, 그러니까 Codex가 장표를 만들기 전에 먼저 읽는 규칙 파일에 남기고, (클릭) 다음 주 W4 수업은 그 파일에서 출발했습니다. (클릭) 웹, GitHub, 노션과 드라이브, Slack은 각자 맡은 역할이 있고, 그 사이를 잇는 건 사람입니다.',
          '5번: 1 → 2 → 3 → 4 → 네 곳.', '왼쪽부터 사람 → 에이전트 → 파일 → 다음 수업.',
          'education/README.md 수업 제작 항목', '클릭이 꼬이면 끝까지 넘겨 네 단계가 다 보인 상태에서 왼쪽부터 가리킨다.', nxt='이 구조를 웹에서 먼저 본다.')


# ------------------------------------------------------------------ 4 web: same site, different people
def s_web_people():
    s = D.new('light', section=2)
    head(s, '03 · WEB', '같은 웹을 방문자 · 부원 · 운영진이 다르게 쓴다', size=30)
    bg, p = frame(s, REPO / 'web/assets/demo-home-20261211.png', 0.67, 2.2, 6.9, 4.31)
    cap = tx(s, '공개 체험판 홈(가상 데이터) · 운영 사이트와 같은 메뉴', 0.67, 6.55, 6.9, 0.25, size=10, color=MUTE)
    roles = [('방문자', '홈 · 소개 · 소식 · 언론 · 파트너 · 문의', '어떤 동아리인지, 어떻게 들어오는지'),
             ('부원', '공지 · 로드맵 · 교육 · SHAPE-UP · 장비 예약 · 마이페이지', '이번 주 수업, 쓸 장비, 지난 결과물'),
             ('운영진', '회원 · 권한 · 장비 조건 · 예외 처리', '관리 화면은 비공개라 규칙만 보인다'),
             ('다음 기수', '대회 로드맵 · SHAPE-UP 기록 · 이 저장소', '대회와 연구가 어디에 남았는지')]
    G = []
    for k, (who, menu, why) in enumerate(roles):
        y = 2.2 + k * 1.02
        t = box(s, 7.95, y + 0.06, 0.05, 0.82, fill=BLUE if k != 2 else NAVY)
        a = tx(s, who, 8.17, y, 4.5, 0.36, size=17, bold=True)
        b = tx(s, menu, 8.17, y + 0.37, 4.55, 0.3, size=12.5, color=INK)
        c = tx(s, why, 8.17, y + 0.64, 4.55, 0.28, size=11.5, color=MUTE)
        G.append([t, a, b, c])
    bot = tx(s, '오늘은 그중 [[*:장비 예약]] 하나를 따라간다. 부원 70명이 장비 14종을 나눠 쓰고, 예전에는 신청마다 운영진이 승인했다.',
             7.95, 6.33, 4.75, 0.6, size=12.5, ls=1.1)
    src(s, '부원 70명: 동아리 홈 2기 부원 수(정회원 30 · 준회원 40) · 장비 14종: 11월 29일 운영 사이트 보유 장비 목록 · 출처: web/README.md')
    animate(s, G + [[bot]], effects=['rise'] * 5)
    transition(s)
    notes(s, '1:20–1:50 · 30초',
          '첫 장면은 웹입니다. 동아리 웹은 활동의 입구입니다. (클릭) 처음 온 학생은 소개와 소식을, (클릭) 부원은 수업과 장비 예약을, (클릭) 운영진은 권한과 예외를, (클릭) 다음 기수는 대회와 연구 기록을 찾습니다. (클릭) 오늘은 장비 예약 하나를 따라가겠습니다. 부원 70명이 장비 14종을 나눠 쓰는데, 예전에는 신청마다 운영진이 승인했습니다.',
          '5번: 네 사람 → 아래 한 줄.', '왼쪽은 체험판(가상 데이터).', 'web/README.md 사람별 표',
          nxt='예약 규칙을 누가 정했는지 본다.')


# ------------------------------------------------------------------ 5 web: the student set the rule
RES = REPO / 'web/assets/equipment-reserve-20261201.png'


def s_web_rule():
    s = D.new('light', section=2)
    head(s, '03 · WEB · 예약 규칙', '예약 규칙은 웹 담당 학생이 정했다', '외부 팀 연동 구현과 화면 점검은 Codex, 무엇을 받아들일지는 학생', size=30)
    fr = box(s, 0.67, 2.62, 3.83, 4.0, fill=WHITE, line=RULE, lw=0.75, name='!!resframe')
    pic = rawpic(s, RES, 0.71, 2.66, 3.75, crop=(0, 0, 1, 0.965), name='!!reserve')
    ax = line(s, 4.95, 4.45, 12.67, 4.45, color=INK, w=1.25)
    tx(s, '학생이 정한 것', 4.95, 2.45, 3, 0.3, size=14, bold=True)
    tx(s, 'Codex가 한 것', 4.95, 4.62, 3, 0.3, size=14, color=BLUE, bold=True)
    ev = [('p', 5.25, '10월 28일', '운영진 승인 없이\n선착순 즉시 확정'),
          ('a', 6.95, '11월 3일', '관리자 · 부원 화면을 브라우저로\n267번 직접 눌러 점검'),
          ('p', 9.0, '11월 12일', '외부 팀과 같이 쓰는 로봇 팔(OMY)\n일정 읽는 규칙, 요청 네 번 수정'),
          ('a', 10.4, '11월 12–14일', '그 규칙의 구현 · 테스트\n· 운영 배포')]
    G = []
    for kind, x, d, t in ev:
        col = INK if kind == 'p' else BLUE
        dd = dot(s, x, 4.45, 0.2, fill=col)
        if kind == 'p':
            st = line(s, x, 3.65, x, 4.35, color=col, w=1)
            a = tx(s, d, x - 0.08, 2.85, 2.2, 0.3, size=14, bold=True)
            b = tx(s, t, x - 0.08, 3.15, 3.3, 0.55, size=13, ls=1.08)
        else:
            st = line(s, x, 4.55, x, 5.2, color=col, w=1)
            a = tx(s, d, x - 0.08, 5.23, 2.2, 0.3, size=14, color=BLUE, bold=True)
            b = tx(s, t, x - 0.08, 5.53, 3.3, 0.55, size=13, ls=1.08)
        G.append([dd, st, a, b])
    roll = tx(s, '[[*:학생의 판단]]  Codex의 점검 목록에서 급한 것만 받아들이고, 로드맵 달력 변경은 되돌렸다(11월 12일)', 4.95, 6.2, 7.75, 0.32, size=14)
    src(s, '학생의 Codex 세션 기록(브라우저 조작 11월 3일 267회 · 12일 34회, 연동 커밋 6개) · 웹 저장소 커밋 215개 중 103개는 다른 AI 코딩 도구 표시가 있어 넣지 않았다 · 화면: 운영 사이트 예약 양식(12월 1일)')
    animate(s, [G[0], G[1], G[2] + G[3], [roll]], effects=['wipe', 'rise', 'wipe', 'rise'])
    transition(s)
    notes(s, '', '왼쪽은 운영 사이트의 실제 예약 화면입니다. (클릭) 10월 28일 웹 담당 학생은 운영진 승인 없이 모든 예약을 선착순으로 바로 확정하기로 정했습니다. (클릭) 11월 3일 Codex는 관리자와 부원 화면을 브라우저로 267번 직접 눌러 점검했습니다. (클릭) 외부 팀과 같이 쓰는 로봇 팔 일정을 읽는 규칙은 학생이 요청을 네 번 고쳐 정했고, 구현과 배포는 Codex가 했습니다. (클릭) Codex가 내놓은 점검 목록에서도 학생은 급한 것만 받아들이고 달력 변경은 되돌렸습니다.',
          '4번: 10월 28일 → 11월 3일 → 11월 12일 · 12–14일 → 학생의 판단.', '축 위는 학생, 아래는 Codex.',
          'web/README.md 결정 표 · 당시 Codex 항목', nxt='그 규칙이 화면에서 어떻게 보이는지 확대한다.')


# ------------------------------------------------------------------ 6 web: zoom into the rule, follow one booking
def s_web_flow():
    s = D.new('light', section=2)
    head(s, '03 · WEB · 예약 한 건', '신청하면 승인 없이 확정되고, 알림과 캘린더는 서버가 처리한다', size=28)
    fr = box(s, 0.67, 2.0, 11.08, 1.03, fill=WHITE, line=RULE, lw=0.75, name='!!resframe')
    pic = rawpic(s, RES, 0.71, 2.04, 11.0, crop=(0, 0.0, 0.76, 0.06), name='!!reserve')
    hl = box(s, 4.3, 2.22, 3.62, 0.58, fill=None, line=BLUE, lw=2.25, radius=0.08)
    y = 4.55
    def node(x, yc, w, h, a, b, strong=False):
        c = box(s, x, yc - h / 2, w, h, fill=WHITE, line=(BLUE if strong else RULE), lw=1.5, radius=0.1)
        t1 = tx(s, a, x + 0.15, yc - h / 2 + 0.1, w - 0.3, 0.34, size=16, bold=True)
        t2 = tx(s, b, x + 0.15, yc - h / 2 + 0.46, w - 0.3, h - 0.5, size=13, color=MUTE, ls=1.08)
        return [c, t1, t2]
    n0 = node(0.67, y, 2.3, 1.1, '부원', '빈 시간을 고른다')
    n1 = node(3.75, y, 2.6, 1.1, '웹 서버', '라이선스 · 겹침 확인\n→ 바로 확정', True)
    n2 = node(8.2, y - 0.7, 4.47, 0.95, 'Slack 예약 채널 · 10월 26일~', '사용 사진을 스레드에 올리고 본인이 등록 → 웹 기록')
    n3 = node(8.2, y + 0.55, 4.47, 0.95, '구글 캘린더 · 8월 25일~', '확정은 등록, 취소는 삭제')
    a1 = line(s, 2.97, y, 3.75, y, color=INK, w=1.75, head=True)
    a2 = line(s, 6.35, y - 0.15, 8.2, y - 0.7, color=INK, w=1.75, head=True)
    a3 = line(s, 6.35, y + 0.15, 8.2, y + 0.55, color=INK, w=1.75, head=True)
    tok = box(s, 1.82 - 0.55, y - 0.98, 1.1, 0.34, fill=BLUE, radius=0.17, name='token')
    tf = tok.text_frame; tf.vertical_anchor = MSO_ANCHOR.MIDDLE; p = tf.paragraphs[0]; p.alignment = 2; _run(p, '예약 1건', 11, WHITE, True, FONT)
    ext = tx(s, '[[b:거꾸로 오는 길 ←]]  외부 팀이 공유 캘린더에 적은 일정 → 웹 시간표에 로봇 팔 예약으로 표시(11월 12일 학생이 정한 규칙)', 0.67, 5.72, 12.0, 0.32, size=13)
    left = tx(s, '운영진에게 남은 일: [[o:사용 사진 기록이 빠진 예약 확인]]', 0.67, 6.22, 6.4, 0.32, size=14)
    ho = handoff(s, '공개 체험판 · 예약 규칙 기록(web/)', y=6.16)
    src(s, '연동은 웹 서버가 Slack · Google API를 직접 부른다(MCP 아님) · 운영 Slack 원문 · 캡처는 싣지 않는다 · 화면: 운영 사이트 예약 양식(12월 1일, 비로그인)')
    animate(s, [[hl], n0 + n1 + [a1, tok], [tok], [a2, a3] + n2 + n3, [ext], [left, ho]],
            effects=['zoom', 'rise', f'move:{(5.05 - 1.82) / 13.333:.4f},0', 'wipe', 'wipe_r', 'rise'])
    transition(s, morph=True)
    notes(s, '', '그 규칙이 화면 맨 위 안내입니다. (클릭) 신청하면 운영진 승인 없이 선착순으로 바로 확정됩니다. (클릭) 부원이 빈 시간을 고르면 (클릭) 서버가 라이선스와 시간 겹침을 확인하고 바로 확정합니다. (클릭) 그러면 Slack 예약 채널에 메시지가 하나 올라가고, 구글 캘린더에도 등록됩니다. (클릭) 거꾸로, 외부 팀이 공유 캘린더에 적은 일정은 웹 시간표에 로봇 팔 예약으로 나타납니다. (클릭) 운영진에게 남은 일은 사진 기록이 빠진 예약을 확인하는 것뿐이고, 이 규칙 기록과 체험판은 다음 웹 담당이 이어받습니다.',
          '6번: 안내 강조 → 부원 · 서버 → 예약 이동 → Slack · 캘린더 → 거꾸로 오는 길 → 남은 일.',
          '앞 장의 예약 화면이 모핑으로 맨 위 안내까지 확대된다. 사용 사진 기록: 장비를 쓴 뒤 올리는 사진.',
          'web/README.md 5–6장 표 · 연동 표', '모핑이 안 되면 그냥 넘겨도 위 안내 줄이 같은 내용을 보여 준다.',
          nxt='웹 다음은 교육이다.')


# ------------------------------------------------------------------ 7 education: backward plan
def s_edu_plan():
    s = D.new('light', section=3)
    head(s, '04 · EDUCATION', '로봇 팔로 물체를 집는 날에서 거꾸로 주차를 짰다', '교육팀이 범위와 순서를 정하고, Codex는 강의 후보 비교 · 장표 · 노트북을 만들었다', size=30)
    goal = box(s, 10.35, 2.6, 2.32, 1.45, fill=NAVY, radius=0.1)
    gt = tx(s, '목표\n학기 끝 SO-101\n로봇 팔로 물체 집기', 10.45, 2.6, 2.12, 1.45, size=14, color=WHITE, bold=True, align='c', anchor='m', ls=1.08)
    wk = [('W2', '로봇 운동학', ''), ('W3–W4', '신경망 · CNN\nAttention', 'MIT 6.S191 참고'),
          ('W5–W6', '강화학습', ''), ('W7–W8', '모방학습', ''), ('W9', 'World Model', '')]
    W = []
    for k, (w, t, n) in enumerate(reversed(wk)):
        x = 8.35 - k * 1.92
        b = box(s, x, 2.6, 1.78, 1.45, fill=WHITE, line=RULE, lw=0.75, radius=0.08)
        a = tx(s, w, x + 0.14, 2.72, 1.5, 0.32, size=14, color=BLUE, bold=True)
        c = tx(s, t, x + 0.14, 3.08, 1.55, 0.75, size=15, bold=True, ls=1.05)
        g = [b, a, c]
        if n: g.append(tx(s, n, x + 0.14, 3.72, 1.6, 0.3, size=12, color=MUTE))
        W.append(g)
    arr = line(s, 10.2, 4.3, 0.9, 4.3, color=BLUE, w=2, head=True)
    arrt = tx(s, '목표에서 거꾸로', 0.9, 4.4, 3, 0.3, size=13, color=BLUE, bold=True)
    split = tx(s, '[[o:교육팀]] 범위 · 순서 · 채택 자료 결정, 수업 진행      [[b:Codex]] 강의 후보 비교 · 장표 · 발표자 메모 · Colab 예제',
               0.67, 4.75, 12.0, 0.35, size=14)
    so = picture(s, V3 / 'so101-05-assembly.png', 0.67, 5.25, 3.0, 1.45, crop=(0.2, 0, 0.95, 1), fill_box=True)
    so2 = picture(s, V3 / 'so101-01-isaaclab-scene.png', 3.8, 5.25, 3.0, 1.45, crop=(0.0, 0.05, 0.75, 1), fill_box=True)
    sot = tx(s, '조교가 Codex로 만든 SO-101 강화학습 · 모방학습 교안(공개)까지 준비했다.\n왼쪽 조립 사진, 오른쪽 시뮬레이션 장면.\n교안이며, 실물 로봇 팔 학습 성공을 뜻하지 않는다.', 7.0, 5.3, 5.7, 1.3, size=14, ls=1.15)
    src(s, '출처: education/README.md · SHAPE 교육 로드맵 · 공개 교안 저장소 shape-so101-robot-learning-course · W3–W4 참고 강의 MIT 6.S191')
    animate(s, [[goal, gt], sum(W[:2], []), sum(W[2:], []) + [arr, arrt], [split], [so, so2, sot]], effects=['zoom', 'wipe_r', 'wipe_r', 'rise', 'rise'])
    transition(s)
    notes(s, '', '두 번째는 교육입니다. (클릭) 교육팀은 학기 끝에 신입 부원이 로봇 팔로 물체를 집는 것을 목표로 정했고, (클릭) (클릭) 거기서부터 주차를 거꾸로 짰습니다. (클릭) 무엇을 가르칠지는 교육팀이 정했고, 강의 후보 비교와 장표, 노트북은 Codex와 만들었습니다. (클릭) 조교는 Codex로 SO-101 로봇 팔 교안까지 공개했습니다. 교안이지 실물 성공은 아닙니다.',
          '5번: 목표 → 뒤쪽 주차 → 앞쪽 주차와 화살표 → 역할 → SO-101 교안.', '오른쪽 끝 목표에서 왼쪽으로.', 'education/README.md',
          nxt='그중 W3 장표 한 장을 확대한다.')


# ------------------------------------------------------------------ 8-9 W3: table -> arrows on the same network (Morph)
NET = [(1.3, 'z = 1', 'wx + b'), (4.4, 'h = 1', 'ReLU(z)'), (7.5, 'ŷ = 1', 'vh + c'), (10.6, 'L = 2', '½(ŷ − y)²')]


def w3_terms(s, on_graph):
    """Three derivative terms; same names on both slides so Morph moves them from the table onto the arrows."""
    if not on_graph:
        pos = [(8.35, 3.57), (8.35, 4.17), (8.35, 4.77)]
        txt = ['∂L/∂ŷ = −2', '∂L/∂h = −2 × 1 = −2', '∂L/∂z = −2 × 1 = −2']
        cols = [INK, INK, INK]
    else:
        pos = [(9.05 - 0.2, 4.25), (5.95 - 0.2, 4.25), (2.85 - 0.2, 4.25)]
        txt = ['∂L/∂ŷ = −2', '∂ŷ/∂h = 1', '∂h/∂z = 1']
        cols = [(0xB4, 0x23, 0x3C), (0x0F, 0x76, 0x6E), (0x9A, 0x5B, 0x00)]
    return [tx(s, t, x, y, 3.2 if not on_graph else 2.2, 0.4, size=17 if not on_graph else 16, color=c, bold=on_graph, name=f'!!d{k}')
            for k, ((x, y), t, c) in enumerate(zip(pos, txt, cols))]


def s_w3_table():
    s = D.new('light', section=3)
    head(s, '04 · EDUCATION · W3 첫 초안', 'Codex 첫 초안은 역전파 미분값을 표로 나열했다', '역전파: 신경망이 틀린 정도를 뒤에서 앞으로 되짚어 각 연결을 얼마나 고칠지 계산하는 방법', size=30)
    c, _ = chip(s, 'Codex 첫 초안 · W3 장표 24쪽', 0.67, 2.45, 'ai', size=12)
    hdr = box(s, 0.67, 2.9, 11.0, 0.55, fill=TINT, line=RULE, lw=0.75)
    for x, t in ((0.85, '단계'), (4.4, 'Local derivative'), (8.35, '전달된 Gradient')):
        tx(s, t, x, 3.0, 3.3, 0.35, size=15, color=BLUE, bold=True)
    rows = [('Loss → ŷ', 'ŷ − y = −2'), ('ŷ → h', 'v = 1'), ('h → z', 'ReLU′(1) = 1')]
    for k, (a, b) in enumerate(rows):
        y = 3.45 + k * 0.6
        box(s, 0.67, y, 11.0, 0.6, fill=WHITE, line=RULE, lw=0.75)
        tx(s, a, 0.85, y + 0.12, 3.3, 0.4, size=17)
        tx(s, b, 4.4, y + 0.12, 3.6, 0.4, size=17)
    T = w3_terms(s, False)
    q = tx(s, '“같은 그림 위에 Gradient가 거슬러 가는 화살표를 그리고, 각 연결에서 곱할 미분값을 그 자리에 써 달라”',
           0.67, 5.4, 12.0, 0.8, size=19, bold=True, ls=1.12)
    qs = tx(s, 'W3 강사(교육팀장)의 수정 요청', 0.67, 6.25, 5, 0.3, size=13, color=BLUE, bold=True)
    src(s, '원본: W3 첫 전달본 24쪽(교육팀 장표, 공개 승인)을 같은 값으로 다시 그림 · 요청: 교육팀이 쓴 education/README.md(이 저장소)')
    animate(s, [[q, qs]], effects=['rise'])
    transition(s)
    notes(s, '', '이 장면이 오늘 가장 보여 드리고 싶은 장면입니다. 역전파는 신경망이 틀린 정도를 뒤에서 앞으로 되짚는 계산입니다. W3 역전파 장표의 첫 초안은 Codex가 만든 표였습니다. 숫자는 맞지만, 학생이 어떤 미분값을 어디서 곱하는지 따라가기 어렵습니다. (클릭) 그래서 W3 강사인 교육팀장은 같은 그림 위에 거슬러 가는 화살표를 그리고, 연결마다 곱할 미분값을 그 자리에 쓰라고 했습니다.',
          '1번: 요청 문장.', '표의 세 줄. 다음 장에서 이 값들이 그림 위로 옮겨 간다.', 'education/README.md 수업 제작 항목',
          nxt='요청대로 고친 장표로 모핑한다.')


def s_w3_graph():
    s = D.new('light', section=3)
    head(s, '04 · EDUCATION · W3 고친 장표', '강사의 한 마디로 표가 화살표가 됐다', size=30)
    c, _ = chip(s, '강사 요청 반영 · W3 장표 50쪽', 0.67, 2.0, 'person', size=12)
    y = 2.95
    for k, (x, v, f) in enumerate(NET):
        tx(s, f, x - 0.2, y - 0.42, 2.0, 0.32, size=14, color=MUTE, align='c')
        b = box(s, x - 0.1, y, 1.8, 0.62, fill=WHITE, line=NAVY, lw=1.5, radius=0.1)
        tf = b.text_frame; tf.vertical_anchor = MSO_ANCHOR.MIDDLE; p = tf.paragraphs[0]; p.alignment = 2; _run(p, v, 18, NAVY, True, FONT)
        if k < 3: line(s, x + 1.7, y + 0.31, NET[k + 1][0] - 0.1, y + 0.31, color=BLUE, w=1.75, head=True)
    for k, col in enumerate([(0xB4, 0x23, 0x3C), (0x0F, 0x76, 0x6E), (0x9A, 0x5B, 0x00)]):
        x2 = NET[3 - k][0] - 0.2; x1 = NET[2 - k][0] + 1.8
        line(s, x2, 4.0, x1, 4.0, color=col, w=2, head=True)
    T = w3_terms(s, True)
    ch1 = tx(s, '∂L/∂z  =  −2  ×  1  ×  1  =  −2', 0.67, 4.85, 7, 0.5, size=24, bold=True)
    sk = box(s, 7.6, 4.8, 5.07, 0.6, fill=NAVY, radius=0.3)
    skt = tx(s, '이 설명 방식을 수업 제작 스킬에 규칙으로 남겼다', 7.8, 4.8, 4.8, 0.6, size=15, color=WHITE, bold=True, anchor='m')
    w4t = tx(s, '다음 주 W4 시간 역전파도 같은 화살표로 시작했다\n[[*:1 × 0.5 × 0.5 × 0.5 = 0.125]]', 7.6, 5.5, 5.1, 0.75, size=15, ls=1.15)
    ho = handoff(s, '수업 제작 스킬 · W3 · W4 장표', x=0.67, y=6.08)
    src(s, '원본: W3 관리본 50쪽, W4 장표 20쪽(교육팀, 공개 승인)을 같은 값으로 다시 그림 · 스킬 이름 shape-course-production · 전후 원본 그림: education/README.md')
    animate(s, [[ch1], [sk, skt], [w4t, ho]], effects=['rise', 'wipe', 'rise'])
    transition(s, morph=True)
    notes(s, '', '고친 장표입니다. 표에 있던 값이 같은 그림 위 화살표로 옮겨 갔습니다. 손실에서 거슬러 올라가며 어떤 미분값을 곱하는지가 보입니다. (클릭) 그래서 z에 대한 기울기는 −2 곱하기 1 곱하기 1입니다. (클릭) 교육팀은 이 설명 방식을 수업 제작 스킬에 규칙으로 남겼고, (클릭) 다음 주 W4 시간 역전파 장표는 처음부터 같은 화살표로, 0.5를 세 번 곱하는 길을 보여 줬습니다.',
          '3번: 곱셈 → 스킬 → W4.', '모핑으로 미분값 세 개가 표에서 화살표 아래로 이동한다.',
          'education/README.md 수업 제작 항목', '모핑이 안 되면 장 전환 뒤 화살표 아래 세 값을 손으로 가리킨다.',
          nxt='수업을 들은 학생이 무엇을 바꿔 봤는지 본다.')


# ------------------------------------------------------------------ 10-11 W4: change one query value (Morph)
W4 = {1.0: ([0.7054, 0.0351, 0.2595], [0.9649, 0.5892]), 2.0: ([0.8789, 0.0022, 0.1189], [0.9978, 0.2422])}


def w4_state(s, q):
    w, out = W4[q]
    tx(s, '단어 bank가 money와 river 중 어디에 비중을 두는가 · 은행인가, 강둑인가', 0.67, 1.98, 12.0, 0.32, size=15, color=MUTE)
    code = box(s, 0.67, 2.5, 4.6, 0.75, fill=INK, radius=0.08, name='!!code')
    tf = code.text_frame; tf.vertical_anchor = MSO_ANCHOR.MIDDLE; tf.margin_left = Inches(0.25)
    p = tf.paragraphs[0]; _run(p, 'BANK_QUERY = ', 20, (0xC9, 0xD1, 0xE0), False, 'Menlo'); _run(p, f'{q}', 20, SKY if q == 1.0 else WHITE, True, 'Menlo')
    tx(s, 'Key · Value는 그대로, Query 하나만 바꾼다', 0.67, 3.33, 4.8, 0.3, size=13, color=MUTE)
    for k, (tok, v) in enumerate(zip(('money', 'river', 'bank'), w)):
        y = 3.9 + k * 0.62
        tx(s, tok, 0.67, y, 1.1, 0.4, size=17, bold=(tok == 'money'))
        box(s, 1.85, y + 0.06, 3.4, 0.3, fill=SOFT)
        box(s, 1.85, y + 0.06, max(0.04, 3.4 * v), 0.3, fill=BLUE if tok == 'money' else SKY, name=f'!!bar{k}')
        tx(s, f'{v:.4f}', 5.35, y, 1.2, 0.4, size=16, bold=(tok == 'money'), name=f'!!val{k}')
    tx(s, 'Weight · 단어별 비중', 0.67, 5.77, 4, 0.3, size=13, color=MUTE)
    big = tx(s, f'{w[0]:.4f}', 7.1, 2.4, 5.6, 1.4, size=84, bold=True, color=INK if q == 1.0 else BLUE, name='!!big')
    tx(s, 'money에 두는 비중', 7.17, 3.83, 4, 0.35, size=16, color=MUTE, name='!!bigl')


def s_w4_a():
    s = D.new('light', section=3)
    head(s, '04 · EDUCATION · W4 실습', '수강생은 강사 장표의 값을 같은 노트북에서 다시 낸다', size=30)
    w4_state(s, 1.0)
    n = tx(s, '강사 장표 41쪽의 [[*:0.705]]와 같다', 7.17, 4.5, 5.5, 0.4, size=18)
    src(s, 'W4 Attention 노트북(공개, 조교의 Codex가 장표와 같은 숫자로 만들고 대조) · 12월 12일 새 Python 환경에서 두 조건 다시 실행 · education/README.md')
    animate(s, [[n]], effects=['rise'])
    transition(s)
    notes(s, '', '수강생은 받은 장표를 외우지 않고 직접 계산합니다. 단어 bank가 은행인지 강둑인지, 주변 단어 money와 river 중 어디에 비중을 두는지 보는 예제입니다. money에 두는 비중은 0.7054, (클릭) 강사가 장표에서 짚은 0.705와 같습니다. 이 노트북은 조교의 Codex가 장표와 같은 숫자로 만들고 대조했습니다.',
          '1번.', '오른쪽 큰 숫자.', 'education/README.md W4 항목', nxt='Query 하나를 바꿔 본다.')


def s_w4_b():
    s = D.new('light', section=3)
    head(s, '04 · EDUCATION · W4 실습', 'Query 하나를 2로 바꾸면 money에 두는 비중이 커진다', size=30)
    w4_state(s, 2.0)
    n = tx(s, '값을 바꿔 결과가 [[b:왜]] 달라지는지 직접 본다', 7.17, 4.5, 5.5, 0.4, size=18)
    src(s, '노트북: education/w4-attention.ipynb(공개) · 첫 셀의 BANK_QUERY를 바꿔 다시 실행')
    animate(s, [[n]], effects=['rise'])
    transition(s, morph=True)
    notes(s, '', 'Key와 Value는 그대로 두고 Query 하나만 2로 바꾸면, 막대가 움직이고 money 비중이 0.8789로 커집니다. (클릭) 값을 바꿔 왜 달라지는지 직접 보는 게 이 실습의 목적입니다.',
          '1번.', '모핑으로 막대와 숫자가 바뀐다(0.7054 → 0.8789).', 'education/README.md W4 항목',
          '모핑이 안 되면 앞 장 숫자와 이 장 숫자를 차례로 가리킨다.', nxt='대회로 돌아간다.')


# ------------------------------------------------------------------ 12 competition: the team rejected the AI prototype
def s_comp_reject():
    s = D.new('light', section=4)
    head(s, '05 · COMPETITION', '우승 팀은 Codex 시제품을 직접 재 보고 제출 코드에서 뺐다', size=28)
    p1 = picture(s, M / 'competition/c1_taskA_basket_carry_snu-me-notice.jpg', 0.67, 2.2, 2.05, 3.63, fill_box=True)
    p2 = picture(s, M / 'competition/c2_blur.jpg', 2.85, 2.2, 2.05, 3.63, fill_box=True)
    cap = tx(s, '본선 · 바구니 옮기기와 상품 진열', 0.67, 5.9, 4.3, 0.3, size=12, color=MUTE)
    c1, _ = chip(s, '11월 7일 · Codex 시제품', 5.45, 2.2, 'ai', size=12)
    t1 = tx(s, '상품 영역 이미지를 보정하는 후보 PR(코드 변경 제안)이 본선 일주일 전에 올라왔다', 5.45, 2.6, 7.2, 0.6, size=15, ls=1.1)
    c2, _ = chip(s, '팀원이 측정', 5.45, 3.3, 'person', size=12)
    B = []
    for k, (nm, a0, a1) in enumerate([('롯데샌드', 33, 21), ('불닭컵', 90, 76)]):
        x = 5.45 + k * 3.65
        B.append(tx(s, nm, x, 3.7, 3, 0.3, size=14, color=MUTE, bold=True))
        B.append(tx(s, f'{a0} → [[b:{a1}]]', x, 3.98, 3.5, 0.9, size=48, bold=True))
    unit = tx(s, '같은 시험 영상에서 상품이 인식된 프레임 수 · 적용 전 → 적용 후 · 초당 프레임 수가 아니다', 5.45, 4.93, 7.2, 0.3, size=13, color=MUTE)
    c3, _ = chip(s, '팀의 결정', 5.45, 5.4, 'person', size=12)
    t3 = tx(s, '팀은 이 보정을 본선 제출 코드에 넣지 않았다.', 5.45, 5.8, 7.2, 0.45, size=19, bold=True)
    src(s, '근거: 대회 팀 저장소(비공개) PR #47 설명(11월 7일 · 미병합), 요약은 competition/README.md · 경기 사진: 서울대 기계공학부 수상 공지(11월 25일), 얼굴 흐림')
    animate(s, [[c1, t1], [c2] + B + [unit], [c3, t3]], effects=['rise', 'zoom', 'rise'])
    transition(s)
    notes(s, '', '다시 처음의 대회로 돌아가 보겠습니다. 이 대회에는 준회원도 정회원과 같은 팀으로 나갔습니다. (클릭) 본선 일주일 전, 상품 이미지를 보정하는 Codex 시제품이 코드 변경 제안, PR로 올라왔습니다. (클릭) 팀원이 직접 재 보니, 상품이 인식된 프레임이 33에서 21로, 90에서 76으로 오히려 줄었습니다. 초당 프레임 수가 아니라 인식된 프레임 수입니다. (클릭) 팀은 이 보정을 제출 코드에 넣지 않았습니다. AI 결과를 어디까지 쓸지 정한 것도 우승 팀의 판단입니다.',
          '3번: 시제품 → 측정 → 결정.', '33 → 21, 90 → 76.', 'competition/README.md 당시 도구 항목 · 팀 저장소 PR #47',
          nxt='이런 판단이 남은 팀 저장소를 본다.')


# ------------------------------------------------------------------ 13 competition: rule gaps as a branch trace
def s_comp_trace():
    s = D.new('light', section=4)
    head(s, '05 · COMPETITION · 팀 저장소', '평가 규칙의 빈칸은 가정으로 적고, 주최 측에 물어 고쳤다', '두 달 동안 팀 저장소 한 곳에 PR 46개(40개 병합)로 판단을 남겼다', size=30)
    y = 3.35
    main_ = line(s, 0.9, y, 12.4, y, color=INK, w=2)
    ev = [(1.6, '10월 4일', '#17', '공개 문서에 없는 평가 규칙을\nPR에 ‘가정’이라고 적었다', INK),
          (4.5, '10월 8일', '#27', '같은 규칙이 두 곳에 구현된 것을\n찾아 하나로 합쳤다', INK),
          (7.4, '10월 10일', '#30 · codex/ 브랜치', '엉뚱한 곳에 병합된 PR 셋을\n되살려 다시 맞췄다', BLUE),
          (10.3, '10월 17일', '#37', '주최 측 답변과 다른 가정 두 개를\n기본값 · 테스트 · 문서와 함께 고쳤다', INK)]
    G = []
    for x, d, pr, t, col in ev:
        g = [dot(s, x, y, 0.26, fill=col)]
        if col == BLUE:
            g += [line(s, x - 0.9, y, x - 0.45, y - 0.55, color=BLUE, w=1.5), line(s, x - 0.45, y - 0.55, x + 0.45, y - 0.55, color=BLUE, w=1.5),
                  line(s, x + 0.45, y - 0.55, x, y, color=BLUE, w=1.5, head=True)]
        g += [tx(s, d, x - 0.15, y + 0.3, 2.6, 0.3, size=14, color=col, bold=True), tx(s, pr, x - 0.15, y + 0.6, 2.7, 0.32, size=16, bold=True),
              tx(s, t, x - 0.15, y + 0.96, 2.85, 0.65, size=13, color=MUTE, ls=1.08)]
        G.append(g)
    R = [tx(s, '46', 0.67, 5.05, 1.3, 0.75, size=40, bold=True), tx(s, 'PR · 9월 18일 ~ 11월 7일', 1.95, 5.35, 3.2, 0.32, size=14, color=MUTE),
         tx(s, '2', 5.3, 5.05, 0.8, 0.75, size=40, bold=True, color=BLUE), tx(s, '그중 codex/ 브랜치에서 온 PR', 5.95, 5.35, 3.5, 0.32, size=14, color=MUTE)]
    ho = handoff(s, '팀 저장소 PR 기록 · 가정 목록', y=6.12)
    src(s, '대회 팀 저장소(비공개) PR 목록을 12월 11일에 셈, 요약은 competition/README.md · codex/ 브랜치 PR은 #11 · #30, 나머지는 다른 도구 기록이라 Codex로 적지 않음')
    animate(s, [[main_], G[0] + G[1], G[2], G[3], R + [ho]], effects=['wipe', 'wipe', 'rise', 'wipe', 'rise'])
    transition(s)
    notes(s, '', '이런 판단은 팀 저장소에 남았습니다. (클릭) (클릭) 문서에 없는 평가 규칙은 가정이라고 적고, 중복 구현은 하나로 합쳤습니다. (클릭) 엉뚱한 곳에 병합된 PR 세 개는 Codex 브랜치에서 되살렸고, (클릭) 주최 측에 물어 틀린 가정 두 개를 고쳤습니다. (클릭) 이렇게 쌓인 PR이 46개, 이 가운데 Codex 브랜치는 두 개입니다. 이 기록이 다음 대회 팀의 출발점입니다.',
          '5번: 줄 → 10월 4 · 8일 → 10월 10일 → 10월 17일 → 숫자.', '파란 갈래만 Codex 브랜치.', 'competition/README.md 결정 추적', '시간이 모자라면 클릭을 몰아 넘기고 46과 2만 읽는다.',
          nxt='대회 팀원이 이어 간 G1 연구로 간다.')


# ------------------------------------------------------------------ 14 G1: path from prior work to paper
def s_g1_path():
    s = D.new('light', section=5)
    head(s, '06 · G1 RESEARCH', '선행연구를 G1에서 돌려 보는 데서 출발해 논문 투고까지 갔다', size=28)
    txtcols = [('10월 13일', '연구팀 결정', '공개 모델 SONIC을\n첫 대상으로', INK),
               ('10월 17–20일', 'Codex', '공개 모델을 G1 실행\n코드에 연결 · 운영 화면', BLUE)]
    photos = [('10월 26일', '시뮬레이션', '10 m 주행 통과\n컵 조작 0/10도 기록', G1 / 's17_d_team_mujoco_sim_20261026_g1project.jpg'),
              ('11월 2일', '실물', '웹캠으로 실물 G1\n상체 추종', G1 / 's16_a_g1_gantry_lab_student_20261102_blurred.jpg'),
              ('11월 16–22일', '실물', '휴대폰 입력으로 전환\n세 대로 상체 원격조작', G1 / 's18_a_three_phone_fullbody_20261122_blurred.jpg'),
              ('11월 25일', '논문', 'KRoC 2027\n저자 3명 투고', REPO / 'g1/assets/kroc2027-paper-p1-20261125.png')]
    G = []
    x = 0.67
    for d, tag, t, col in txtcols:
        w = 1.55
        G.append([box(s, x, 2.25, w, 0.06, fill=col), tx(s, d, x, 2.42, w + 0.2, 0.32, size=14, bold=True, color=col),
                  tx(s, tag, x, 2.76, w, 0.3, size=13, color=col), tx(s, t, x, 3.12, w + 0.1, 1.0, size=14, ls=1.12)])
        x += w + 0.16
    # 11월 2일 실물 G1 전신을 크게(명세 08: 첫 G1 장은 실물 전신과 주변 환경), 나머지 셋은 작게 · 사진 옆에 글
    sim, real, phones, paper = photos
    def small(item, xx, yy, w=1.6, h=1.3):
        d, tag, t2, img = item
        return [picture(s, img, xx, yy, w, h, fill_box=True), chip(s, tag, xx + 0.06, yy + 0.06, 'ai' if tag == '시뮬레이션' else ('navy' if tag == '논문' else 'person'), size=10)[0],
                tx(s, d, xx + w + 0.12, yy + 0.02, 1.95, 0.3, size=13, bold=True), tx(s, t2, xx + w + 0.12, yy + 0.34, 1.95, 0.8, size=12, color=MUTE, ls=1.08)]
    G.append(small(sim, 0.67, 4.3, w=1.6, h=1.25))
    hx, hw, hh = 4.25, 4.55, 3.3
    d, tag, t2, img = real
    G.append([picture(s, img, hx, 2.25, hw, hh, crop=(0.1, 0.0, 0.9, 1.0), fill_box=True), chip(s, tag, hx + 0.1, 2.35, 'person', size=12)[0],
              tx(s, d + ' · ' + t2.replace('\n', ' '), hx, 5.6, hw + 0.3, 0.34, size=14, bold=True)])
    G.append(small(phones, 9.0, 2.25))
    G.append(small(paper, 9.0, 3.95))
    lin = tx(s, 'SONIC · BeyondMimic · SuperMimic의 방법과 원래 코드는 원저자 작업이다. 연구팀은 이를 G1 실행 코드 · 운영 화면 · 휴대폰 입력에 연결하고 실물에서 확인했다.',
             0.67, 6.0, 12.0, 0.5, size=13, color=MUTE, ls=1.08)
    src(s, '출처: g1/README.md 연구 흐름 표 · G1 팀 회의록(10월 13일) · 실험 보고서(10월 26일) · 사진 얼굴 흐림 · 논문 첫 쪽')
    animate(s, [G[0] + G[1], G[2], G[3], G[4] + G[5] + [lin]], effects=['wipe', 'rise', 'zoom', 'wipe'])
    transition(s)
    notes(s, '', '마지막 영역은 실물 휴머노이드 G1 연구입니다. (클릭) 연구팀은 공개 모델을 G1에서 먼저 돌려 보기로 했고, Codex는 그 모델을 우리 실행 코드에 연결했습니다. (클릭) 시뮬레이션에서 10미터 주행은 통과, 컵 조작은 10번 중 0번이었고 그대로 기록했습니다. 11월 2일엔 웹캠으로 실물을 움직였고, (클릭) 휴대폰 입력으로 방향을 틀어 세 대로 상체를 움직였습니다. (클릭) 그리고 논문으로 투고했습니다.',
          '4번: 결정 · Codex · 시뮬레이션 → 11월 2일 실물 G1(가운데 큰 사진) → 휴대폰 세 대 → 논문.', '가운데 큰 사진이 실물 G1 전신. 검정은 연구팀 결정, 파랑은 Codex, 사진 위 표식은 실물 · 시뮬레이션.', 'g1/README.md 연구 흐름', '시간이 모자라면 끝까지 넘겨 가운데 11월 2일 G1 사진 하나만 가리킨다.',
          nxt='11월 22일 실험을 기록 그대로 본다.')


# ------------------------------------------------------------------ 15 G1: three phones, input and record
def s_g1_hero():
    s = D.new('navy', section=5)
    head(s, '06 · G1 RESEARCH · 11월 22일', '휴대폰 세 대로 실물 G1 상체를 움직였다', '왼쪽은 그날 사진, 오른쪽은 같은 날 실험 7의 기록을 그대로 다시 그린 것', dark=True, size=30)
    p2 = picture(s, G1 / 's18_a_three_phone_fullbody_20261122_blurred.jpg', 0.67, 2.4, 3.9, 3.33, crop=(0.0, 290 / 1280, 1.0, 905 / 1280), fill_box=True)
    bg = box(s, 5.28, 2.4, 7.39, 3.33, fill=WHITE)
    v = movie(s, V4 / 'g1-run7-motion.mp4', V4 / 'g1-run7-motion-poster.png', 5.32, 2.44, 7.31, 3.25)
    nums = [('3대', '휴대폰 · 양손과 허리'), ('50 Hz', '초당 50회 전송 · 설정값'), ('114 ms', '자세 추정 단계 p95 · 전체 지연 아님'), ('168 s', '로봇이 따라간 시간 · 약 3분')]
    N = []
    for k, (a, b) in enumerate(nums):
        x = 0.67 + k * 3.0
        N.append([tx(s, a, x, 5.84, 2.9, 0.5, size=28, color=WHITE, bold=True), tx(s, b, x, 6.3, 2.95, 0.3, size=13, color=BLUE_T)])
    src(s, '출처: KRoC 2027 투고 원고 · 114 ms는 2분 38초 시점 10초 구간 서버 보고값 · 움직임은 run 7 기록(sesepark/smartphone-g1-teleop docs/data)을 그대로 그림 · 로봇 관절 측정값 아님 · 얼굴 흐림', dark=True)
    animate(s, [[v], sum(N, [])], effects=['play', 'rise'])
    transition(s)
    notes(s, '', '11월 22일, 양손과 허리에 휴대폰 세 대를 두고 실물 G1 상체를 움직였습니다. 왼쪽이 그날 사진입니다. 오른쪽은 같은 날 실험 7의 기록을 그대로 다시 그린 것입니다. (클릭) 사람이 팔을 올리면 오른쪽 G1 목표 자세도 같은 팔을 올립니다. 로봇 관절을 잰 값이 아니라 로봇에 보낸 목표입니다. (클릭) 휴대폰 세 대, 초당 50번 보내고, 자세 추정 단계에서 95%가 0.11초 안에 끝났고, 로봇은 약 3분 동안 따라왔습니다.',
          '2번: 리모컨 1번 = 영상 재생(12초, 35–47초 기록). 47초 장면에서 멈추면 오른팔 · 왼팔 값을 가리키고, 2번 = 네 숫자.', '사진은 실물, 오른쪽은 기록. 네 숫자는 설정값 · 서버 보고값 · 기록으로 종류가 다르다.',
          'g1/README.md 실험 표 · 논문 원고 · run 7 데이터', '영상이 안 나오면 포스터(45초 장면, 왼팔을 든 순간)로 사람과 G1 자세를 설명한다.',
          nxt='이 결과에서 누가 무엇을 했는지 나눈다.')


# ------------------------------------------------------------------ 16 G1: who did what, on the system figure
def s_g1_split():
    s = D.new('light', section=5)
    head(s, '06 · G1 RESEARCH · 역할', '실험 설계와 실물 확인은 연구팀, 통합과 설치는 Codex', size=30)
    path = [('휴대폰 3대', '양손 · 허리', '앱 설치 · 시험: Codex'), ('노트북 서버', '휴대폰 자세로 사람 자세 추정', ''), ('G1', '공개 모델이 목표 자세를 따라감', '모델 연결: Codex')]
    P = []
    for k, (a, b, c) in enumerate(path):
        y = 2.05 + k * 1.42
        bx = box(s, 0.67, y, 4.2, 1.05, fill=WHITE, line=(BLUE if c else RULE), lw=1.5, radius=0.1)
        P += [bx, tx(s, a, 0.85, y + 0.1, 3.9, 0.36, size=17, bold=True), tx(s, b, 0.85, y + 0.5, 3.9, 0.3, size=13, color=MUTE)]
        if c: P.append(tx(s, c, 0.85, y + 0.74, 3.9, 0.28, size=12, color=BLUE, bold=True))
        if k < 2: P.append(line(s, 2.77, y + 1.07, 2.77, y + 1.4, color=INK, w=1.5, head=True))
    team = [('11월 16일', '입력을 휴대폰으로 바꾸기로 결정'), ('11월 21–22일', '양손 · 허리 세 대 배치, 실물 실험 7회'),
            ('11월', 'AR 팔꿈치 추정 사후 비교 · 녹화 3건 중 2건 오차 감소'), ('11월 25일', '논문 원고를 쓰고 KRoC 2027에 투고')]
    codex = [('10월 17–20일', '공개 모델을 G1 실행 코드에 연결, 운영 화면'), ('11월 16일', '실제 휴대폰에 앱을 설치하고 한 대로 시험'),
             ('11월 16일', '공개 저장소 코드를 52번 찾아 읽음'), ('11월 24일', '논문 초안 PR 작업을 도움')]
    sig = box(s, 4.87 - 0.16, 2.05 + 0.525 - 0.16, 0.32, 0.32, fill=BLUE, radius=0.5, name='signal')
    G = []
    for col, (rows, lab) in enumerate([(team, '연구팀'), (codex, 'Codex')]):
        y0 = 2.05 + col * 2.3
        color = INK if col == 0 else BLUE
        g = [chip(s, lab, 5.3, y0, 'person' if col == 0 else 'ai', size=13)[0]]
        for k, (d, t) in enumerate(rows):
            y = y0 + 0.45 + k * 0.42
            g += [tx(s, d, 5.3, y, 1.8, 0.34, size=14, color=color, bold=True), tx(s, t, 7.15, y, 5.55, 0.34, size=15)]
        G.append(g)
    src(s, '근거: 10월 작업은 G1 팀 저장소의 Codex 세션(61개), 11월 16 · 24일은 폰 원격조작 프로젝트 세션 · 논문 공부에 ChatGPT를 쓴 기록은 찾지 못해 적지 않았다 · g1/README.md')
    animate(s, [[sig]] + G, effects=[f'move:0,{2 * 1.42 / 7.5:.4f}', 'wipe', 'wipe'])
    transition(s)
    notes(s, '', '왼쪽은 휴대폰에서 로봇까지 신호가 가는 길입니다. (클릭) 휴대폰 자세가 노트북 서버를 거쳐 G1의 목표 자세가 됩니다. 같은 연구를 두 줄로 나누면, (클릭) 입력을 휴대폰으로 바꾸고, 세 대를 배치해 실물에서 실험하고, 휴대폰 AR로 팔꿈치를 추정하는 방법을 녹화 데이터로 비교하고, 논문을 쓴 건 연구팀입니다. (클릭) Codex는 공개 모델을 실행 코드에 연결하고, 휴대폰 앱을 설치해 시험하고, 공개 코드를 찾아 읽고, 논문 초안 PR을 도왔습니다.',
          '3번: 신호 점 이동 → 연구팀 → Codex.', '파란 점이 휴대폰에서 G1까지 내려간다. 위 검정은 연구팀, 아래 파랑은 Codex. 왼쪽 파란 테두리는 Codex가 손댄 부분.', 'g1/README.md 당시 Codex 항목',
          nxt='그 결과가 논문 그림으로 남은 모습.')


# ------------------------------------------------------------------ 17 G1: paper
def s_g1_paper():
    s = D.new('light', section=5)
    head(s, '06 · G1 RESEARCH · 논문', '그 실험을 논문으로 정리해 KRoC 2027에 투고했다', '질문: VR 없이 휴대폰 세 대로 실물 휴머노이드 상체를 조작할 수 있는가', size=30)
    fig = picture(s, G1 / 's19_a_paper_fig3_run7_timeline.png', 0.67, 2.5, 6.9, 3.98)
    notes_ = [('위 · 양팔 목표 각도', '사람 팔 높이가 로봇의 목표로 이어진다(측정값 아님)'),
              ('아래 · 자세 추정 지연', '로봇 구간 p95 115.2 ms(사후 계산). 앞 장의 114 ms는 서버가 실시간 보고한 10초 구간 값'),
              ('점선 · 자동 정지', '약 168초에 입력이 끊겨 스스로 멈췄다'),
              ('저자 3명 · 심사 결과 전', '「손에 든 스마트폰으로 G1 휴머노이드 상체 원격조작」 · 안상현 · 강재욱 · 박세환')]
    for k, (a, b) in enumerate(notes_):
        y = 2.5 + k * 1.0
        box(s, 7.95, y + 0.05, 0.05, 0.82, fill=NAVY if k == 3 else BLUE)
        tx(s, a, 8.17, y, 4.5, 0.34, size=16, bold=True)
        tx(s, b, 8.17, y + 0.36, 4.5, 0.6, size=13, color=MUTE, ls=1.08)
    src(s, '그림 3: 11월 22일 run 7 타임라인(논문 원고) · 원고와 그림 생성 코드는 공개 저장소 sesepark/smartphone-g1-teleop 고정 커밋 · g1/README.md')
    transition(s)
    notes(s, '', '이 실험을 VR 없이 휴대폰 세 대로 휴머노이드 상체를 조작할 수 있는가라는 질문으로 논문에 담았습니다. 저자 세 명이 KRoC 2027에 투고했고, 심사 결과는 아직입니다.',
          '없음.', '그림 3의 위 · 아래 패널과 점선.', 'g1/README.md 논문 항목', nxt='오늘 본 G1 장면을 종류별로 나눈다.')


# ------------------------------------------------------------------ 18 G1: three kinds of evidence
def s_g1_kinds():
    s = D.new('light', section=5)
    head(s, '06 · G1 RESEARCH · 구분', 'G1 작업은 실물 · 기록 · 시뮬레이션 세 종류다', size=30)
    G = []
    G.append([picture(s, G1 / 's18_d_one_phone_g1_arm_match_20261121_nofaceCrop.jpg', 0.67, 2.2, 5.0, 2.75, fill_box=True), chip(s, '실물', 0.67, 5.05, 'person', size=12)[0],
              tx(s, '실물 원격조작', 0.67, 5.45, 5.0, 0.38, size=18, bold=True),
              tx(s, '11월 21일 한 팔 시연, 22일 휴대폰 세 대 7회. 갠트리에 매단 상체 추종이다.', 0.67, 5.85, 5.0, 0.6, size=14, color=MUTE, ls=1.1)])
    G.append([picture(s, G1 / 's18_h_web_replay_run7_screen.jpg', 5.95, 2.2, 3.4, 2.75, fill_box=True), chip(s, '기록', 5.95, 5.05, 'navy', size=12)[0],
              tx(s, '기록 재생', 5.95, 5.45, 3.4, 0.38, size=18, bold=True),
              tx(s, '같은 날 실험 7을 공개 재생기에서 누구나 다시 본다.', 5.95, 5.85, 3.4, 0.6, size=14, color=MUTE, ls=1.1)])
    simb = box(s, 9.63, 2.2, 3.04, 2.75, fill=TINT, line=SKY, lw=1, radius=0.08)
    simt = tx(s, '점프가 첫 착지 뒤\n약 5.2초에 넘어졌다\n↓\n손 포함 G1 모델 · 실제\nPD 조건으로 다시 학습', 9.78, 2.3, 2.8, 2.55, size=15, bold=True, color=NAVY, align='c', anchor='m', ls=1.15)
    G.append([simb, simt, chip(s, '시뮬레이션', 9.63, 5.05, 'ai', size=12)[0], tx(s, 'SuperMimic 점프', 9.63, 5.45, 3.1, 0.38, size=18, bold=True),
              tx(s, '12월 1일 시뮬레이션 결과. 실물 점프는 다음 단계다.', 9.63, 5.85, 3.1, 0.6, size=14, color=MUTE, ls=1.1)])
    src(s, 'SuperMimic의 방법과 원래 코드는 원저자(HybridRobotics) 작업 · 시뮬레이션: 12월 1일 G1 중간발표(g1/README.md) · 재생기 sesepark.github.io/smartphone-g1-teleop')
    animate(s, G, effects=['rise'] * 3)
    transition(s)
    notes(s, '', 'G1 작업은 세 종류입니다. 둘은 방금 보셨고, 하나가 더 있습니다. (클릭) 실물 원격조작은 연구실에서 한 일이고, (클릭) 재생기는 그 기록을 누구나 다시 볼 수 있게 한 화면이고, (클릭) SuperMimic 점프는 원저자 방법을 G1 조건으로 시뮬레이션에서 다시 학습한 결과입니다. 실물 점프는 다음 단계입니다.',
          '3번. [12월 22일 실물 G1이 오면 이 장 뒤에 시연 구간을 넣는다. 오지 않아도 발표는 그대로 완결된다.]', '세 칸의 표식: 실물 · 기록 · 시뮬레이션.',
          'g1/README.md 중간발표 항목', nxt='한 번의 피드백이 다음 사람에게 어떻게 남는지로 정리한다.')


# ------------------------------------------------------------------ 19 relay: one feedback, reused
def s_relay():
    s = D.new('tint', section=6)
    head(s, '07 · NEXT', '한 번의 피드백이 다음 수업의 첫 화면이 되었다', '누가 고쳤는지 · 어디에 남겼는지 · 다음 수업이 어디서 열었는지', size=30)
    xs = [0.67, 4.85, 9.03]
    a = [box(s, xs[0], 2.55, 3.64, 2.65, fill=WHITE, radius=0.08),
         tx(s, 'W3 강사가 고쳤다', xs[0] + 0.25, 2.7, 3.2, 0.32, size=14, color=BLUE, bold=True),
         tx(s, '표 대신, 같은 그림 위에 거슬러 가는 화살표와 미분값을 그려 달라', xs[0] + 0.25, 3.15, 3.2, 1.8, size=19, bold=True, ls=1.15)]
    b = [box(s, xs[1], 2.55, 3.64, 2.65, fill=NAVY, radius=0.08),
         tx(s, '수업 제작 스킬에 남긴 한 줄', xs[1] + 0.25, 2.7, 3.2, 0.32, size=14, color=SKY, bold=True),
         tx(s, '“Backward는 Forward와 동일한 Network에서 반대 방향의 Gradient를 표시한다.”', xs[1] + 0.25, 3.15, 3.2, 1.4, size=18, color=WHITE, bold=True, ls=1.15),
         tx(s, 'Codex가 장표를 만들기 전 먼저 읽는 파일', xs[1] + 0.25, 4.65, 3.2, 0.35, size=13, color=BLUE_T)]
    c = [box(s, xs[2], 2.55, 3.64, 2.65, fill=WHITE, radius=0.08),
         tx(s, '다음 주 W4가 거기서 출발했다', xs[2] + 0.25, 2.7, 3.2, 0.32, size=14, color=BLUE, bold=True),
         tx(s, '1 × 0.5 × 0.5 × 0.5\n= 0.125', xs[2] + 0.2, 3.15, 3.35, 1.2, size=21, bold=True, ls=1.15),
         tx(s, '시간 역전파 화살표를 세 칸 거슬러 곱한다', xs[2] + 0.25, 4.55, 3.2, 0.5, size=13, color=MUTE, ls=1.1)]
    ar = [line(s, 4.38, 3.88, 4.78, 3.88, color=INK, w=2, head=True), line(s, 8.56, 3.88, 8.96, 3.88, color=INK, w=2, head=True)]
    fut = tx(s, '[[b:구상]]  다음 학기 W3 강사도 같은 스킬에서 첫 초안을 받는다. 아직 하지 않은 일이다.', 0.67, 5.38, 12.0, 0.35, size=14)
    how = tx(s, '시작은 작다. 매번 고쳐 주는 말 하나를, 에이전트가 먼저 읽는 파일에 한 줄로 적는다.', 0.67, 5.78, 12.0, 0.38, size=16)
    q = tx(s, '여러분 동아리에서 매주 반복해서 고쳐 주는 말 하나는 지금 어디에 남고 있나요?', 0.67, 6.18, 12.0, 0.4, size=18, bold=True)
    src(s, '실제로 재사용한 것: W3 → W4 · 규칙 문장: 교육팀 기록(education/README.md) · 구상: 다음 학기 적용은 아직 하지 않은 일')
    animate(s, [a, [ar[0]] + b, [ar[1]] + c, [fut], [how, q]], effects=['rise', 'wipe', 'wipe', 'rise', 'rise'])
    transition(s)
    notes(s, '', '정리하면 이렇습니다. (클릭) W3 강사가 한 번 고쳐 준 말이, (클릭) 수업 제작 스킬에 이 한 줄로 남았습니다. Backward는 Forward와 같은 Network 위에서 반대 방향으로 표시한다. (클릭) 다음 주 W4는 거기서 출발해, 화살표를 세 칸 거슬러 0.5를 세 번 곱했습니다. (클릭) 다음 학기 강사도 같은 스킬에서 시작하게 하려는 건 아직 구상입니다. (클릭) 시작은 작습니다. 반복해서 고쳐 주는 말 하나를, 에이전트가 매번 먼저 읽는 파일에 적어 두는 것부터입니다. 여러분 동아리에서 매주 반복해서 고쳐 주는 말 하나는 지금 어디에 남고 있나요?',
          '5번.', '세 칸: 고친 사람 → 규칙 한 줄 → 다음 수업.', 'education/README.md 수업 제작 항목', nxt='직접 열어 볼 세 곳으로 끝낸다.')


# ------------------------------------------------------------------ 20 QR
def s_qr():
    s = D.new('grid', section=6)
    tx(s, 'OPEN ON YOUR PHONE', 0.5, 1.2, 5, 0.3, size=10.5, color=BLUE, bold=True)
    tx(s, '공개한 세 곳은 지금 휴대폰으로 열 수 있다', 0.5, 1.5, 12, 0.6, size=30, name='title')
    items = [('repo', '저장소에서 수업과 코드 열기', 'github.com/shan1343/shape-openai-showcase', M / 'qr/repo.png'),
             ('demo', '웹에서 가상 예약해 보기', 'shan1343.github.io/shape-openai-showcase', M / 'qr/demo.png'),
             ('replay', 'G1 기록 다시 보기', 'sesepark.github.io/smartphone-g1-teleop', M / 'qr/replay.png')]
    for k, (key, act, url, qr) in enumerate(items):
        x = 0.5 + k * 4.2
        card = box(s, x, 2.3, 3.95, 4.3, fill=WHITE, line=RULE, lw=0.75, radius=0.1)
        q = picture(s, qr, x + 0.15, 2.42, 2.75, 2.75)
        prev = picture(s, V4 / f'qr-landing-{key}.png', x + 2.95, 2.5, 0.86, 1.47, crop=(0, 0, 1, 1), fill_box=True)
        pf = box(s, x + 2.95, 2.5, 0.86, 1.47, fill=None, line=RULE, lw=0.75, radius=0.05)
        tx(s, '도착\n화면', x + 2.95, 4.02, 0.9, 0.5, size=10, color=MUTE, ls=1.0)
        a = tx(s, act, x + 0.25, 5.3, 3.6, 0.42, size=20, bold=True)
        u = tx(s, url, x + 0.25, 5.8, 3.65, 0.5, size=13, color=BLUE, bold=True, ls=1.0)
        for sh in (prev, q, a, u): link(sh, URL[key])
    transition(s)
    notes(s, '', '공개한 세 곳은 지금 휴대폰으로 열 수 있습니다. 왼쪽은 수업 노트북과 대회 기록, 코드가 있는 저장소, 가운데는 가상 데이터로 예약해 볼 수 있는 웹 체험판, 오른쪽은 G1 실험 기록을 다시 보는 재생기입니다. 감사합니다.',
          '없음. 질문을 받는 동안 이 화면을 그대로 둔다.', 'QR 세 개와 각각의 도착 화면.', 'README.md · slides/README.md',
          'QR이 안 찍히면 아래 주소를 읽어 준다. PDF에서는 QR과 주소를 누르면 열린다.', nxt='질문을 받는다.')


ORDER = [s_cover, s_win, s_shape, s_web_people, s_web_rule, s_web_flow, s_edu_plan, s_w3_table, s_w3_graph, s_w4_a, s_w4_b,
         s_comp_reject, s_comp_trace, s_g1_path, s_g1_hero, s_g1_split, s_g1_paper, s_g1_kinds, s_relay, s_qr]

if __name__ == '__main__':
    for f in ORDER: f()
    cp = D.prs.core_properties; cp.title = 'SHAPE × OpenAI Showcase · 2026-12-22'; cp.author = 'SHAPE'; cp.subject = '한 학생이 고친 것이 다음 학생의 출발점이 된다'
    D.save(sys.argv[1]); print('saved', sys.argv[1], len(D.slides), 'slides')
