"""Motion graphic from the real run 7 record (smartphone-g1-teleop docs/data/run7.*), not decorated:
left = human pose estimated from three phones, right = G1 target pose sent to SONIC (not robot measurement),
bottom = arm elevation targets with a playhead. Window 35-47 s of the robot window, real time, 30 fps."""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
for f in Path.home().joinpath('Library/Fonts').glob('Pretendard-*.otf'): fm.fontManager.addfont(str(f))
plt.rcParams['font.family'] = 'Pretendard'
import os
R = Path(os.environ.get('G1_DATA', 'smartphone-g1-teleop/docs/data'))  # sesepark/smartphone-g1-teleop 의 docs/data
OUT = Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
d = json.load(open(R / 'run7.json')); a = np.fromfile(R / 'run7.bin', dtype='<i2').reshape(d['frames'], 282)
hum = a[:, :72].reshape(-1, 24, 3).astype(float); g1 = a[:, 72:162].reshape(-1, 30, 3).astype(float)
t = np.array(d['series']['t']); le = np.array(d['series']['left_elev'], float); re = np.array(d['series']['right_elev'], float)
T0, T1 = 35.0, 47.0
idx = np.where((t >= T0) & (t <= T1))[0]
INK, BLUE, MUTE, RULE, NAVY = '#111111', '#2855F3', '#696D76', '#E1E4E9', '#173878'
par = d['parents']
names = d['robot']['body_names']; ix = {n: i for i, n in enumerate(names)}
chains = [['pelvis', 'waist_yaw_link', 'torso_link'],
          ['torso_link', 'left_shoulder_pitch_link', 'left_elbow_link', 'left_wrist_yaw_link'],
          ['torso_link', 'right_shoulder_pitch_link', 'right_elbow_link', 'right_wrist_yaw_link'],
          ['pelvis', 'left_hip_pitch_link', 'left_knee_link', 'left_ankle_roll_link'],
          ['pelvis', 'right_hip_pitch_link', 'right_knee_link', 'right_ankle_roll_link']]
# human: y up; put the person's left on the viewer's right (front view), same as the robot
lx = np.sign(hum[:, 16, 0].mean() - hum[:, 17, 0].mean())
def hxy(f): p = hum[f]; return p[:, 0] * lx, p[:, 1]
def gxy(f): p = g1[f]; return p[:, 1], p[:, 2] - 800  # y = robot left -> viewer right, z up
W, H, DPI = 12.8, 6.0, 100
UP = {0, 3, 6, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23}
hy0 = hum[idx][:, list(UP), 1]; hx0 = hum[idx][:, list(UP), 0]
HY = (hy0.min() - 120, hy0.max() + 120); HX = max(abs(hx0.min()), abs(hx0.max())) + 150
gz0 = g1[idx][:, :, 2] - 800; GY = (gz0.min() - 80, gz0.max() + 150)
print('ranges', HY, HX, GY)
for k, f in enumerate(idx):
    fig = plt.figure(figsize=(W, H), dpi=DPI, facecolor='white')
    ax1 = fig.add_axes([0.0, 0.29, 0.34, 0.62]); ax2 = fig.add_axes([0.33, 0.29, 0.32, 0.62]); ax3 = fig.add_axes([0.66, 0.30, 0.33, 0.66])
    ax4 = fig.add_axes([0.07, 0.07, 0.91, 0.19])
    x, y = hxy(f)
    for j, pj in enumerate(par):
        if pj >= 0 and j in UP and pj in UP:
            ax1.plot([x[j], x[pj]], [y[j], y[pj]], color=INK, lw=7, solid_capstyle='round')
    ax1.add_patch(plt.Circle((x[15], y[15] + 60), 95, color=INK))
    for j in (20, 21, 0):  # phones: both hands and the waist belt
        ax1.add_patch(plt.Rectangle((x[j] - 45, y[j] - 75), 90, 150, color=BLUE, zorder=4))
    gx, gy = gxy(f)
    for ch in chains[:3]:
        ii = [ix[n] for n in ch]; ax2.plot(gx[ii], gy[ii], color=NAVY, lw=8, solid_capstyle='round')
    ax2.scatter(gx[[ix['left_wrist_yaw_link'], ix['right_wrist_yaw_link']]], gy[[ix['left_wrist_yaw_link'], ix['right_wrist_yaw_link']]], s=160, color=NAVY, zorder=3)
    ax1.set_xlim(-HX, HX); ax1.set_ylim(*HY)
    ax2.set_xlim(-650, 650); ax2.set_ylim(*GY)
    for ax, ttl in ((ax1, '사람 · 휴대폰 3대'), (ax2, 'G1 · 보낸 목표 자세')):
        ax.set_aspect('equal'); ax.axis('off')
    fig.text(0.03, 0.93, '사람 · 휴대폰 3대(파랑)', fontsize=24, color=INK, fontweight='bold')
    fig.text(0.37, 0.93, 'G1 · 보낸 목표 자세', fontsize=24, color=NAVY, fontweight='bold')
    ax3.axis('off')
    ax3.text(0.02, 0.83, f'{t[f]:5.1f} 초', fontsize=46, color=INK, fontweight='bold', va='top')
    ax3.text(0.02, 0.50, f'왼팔 목표 {le[f]:+4.0f}°', fontsize=30, color=BLUE, va='top', fontweight='bold')
    ax3.text(0.02, 0.28, f'오른팔 목표 {re[f]:+4.0f}°', fontsize=30, color=NAVY, va='top', fontweight='bold')
    ax3.text(0.02, 0.12, '실험 7 기록 · 1배속 · 로봇 관절 측정값 아님', fontsize=17, color=MUTE, va='top', linespacing=1.3)
    ax4.plot(t[idx], le[idx], color=BLUE, lw=3); ax4.plot(t[idx], re[idx], color=NAVY, lw=3, alpha=0.8)
    ax4.axvline(t[f], color=INK, lw=2)
    ax4.set_xlim(T0, T1); ax4.set_ylim(-75, 75); ax4.set_yticks([-50, 0, 50])
    for sp in ('top', 'right'): ax4.spines[sp].set_visible(False)
    for sp in ('left', 'bottom'): ax4.spines[sp].set_color(RULE)
    ax4.tick_params(colors=MUTE, labelsize=15)
    ax4.text(T0 + 0.1, 62, '팔 높이 목표(°)  ', fontsize=16, color=MUTE, va='top')
    fig.savefig(OUT / f'f{k:04d}.png', facecolor='white'); plt.close(fig)
print(len(idx), 'frames')
