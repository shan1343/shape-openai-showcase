"use client";

import { Check, Mail, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { AutoTextarea, LONG_FORM_ROWS } from "@/components/auto-textarea";
import { API_URL } from "@/lib/api";
import { ShapeSymbol } from "@/components/shape-symbol";

const recipient = "contact@example.com";

/**
 * 문의 폼.
 *
 * 예전에는 `mailto:` 를 열었습니다. 메일 앱이 걸려 있지 않은 기기 — 브라우저에서
 * Gmail 만 쓰는 학생 대부분 — 에서는 보내기를 눌러도 **아무 일도 일어나지
 * 않았습니다.** 오류도 안내도 없이, 네 칸을 채운 사람은 보냈다고 생각하고
 * 떠났습니다. 가입 문의가 들어오는 창구라 조용히 사라지는 것이 제일 곤란합니다.
 *
 * 지금은 서버에 담고 운영진이 관리자 화면의 '문의' 탭에서 봅니다. 보내지 못했을
 * 때는 **적은 내용을 지우지 않고** 메일 주소로 직접 보낼 수 있게 안내합니다 —
 * 실패한 화면에서 사람이 다시 타이핑하게 만들면 그냥 떠납니다.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  // 사람 눈에는 안 보이는 칸. 자동 프로그램은 폼의 모든 칸을 채우므로 여기에
  // 무언가 들어오면 사람이 쓴 것이 아닙니다. 서버가 같은 기준으로 거릅니다.
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    const response = await fetch(`${API_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, replyTo, subject, message, website }),
    }).catch(() => null);
    if (!response?.ok) { setState("failed"); return; }
    setState("sent");
    setName(""); setReplyTo(""); setSubject(""); setMessage("");
  }

  return (
    <div className="contact-layout">
      <aside className="contact-card">
        <span>DIRECT CONTACT</span>
        <div className="contact-brand-lockup">
          <ShapeSymbol className="contact-symbol" />
          <h3>
            <strong>SHAPE</strong>
            <span>Together</span>
          </h3>
        </div>
        <p>동아리 가입, 프로젝트 협업, 장비 및 행사 관련 문의를 환영합니다.</p>
        <p><Mail size={18} /> {recipient} · 체험용 주소</p>
      </aside>
      {state === "sent" ? (
        <div className="contact-form contact-sent">
          <Check size={34} aria-hidden="true" />
          <h3>문의 양식을 확인했습니다</h3>
          <p>
            체험용 접수가 완료되었습니다. 입력한 내용은 전송하거나 저장하지 않습니다.
          </p>
          <button className="button secondary" type="button" onClick={() => setState("idle")}>
            다시 작성하기
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={submit}>
          <div className="contact-form-row">
            <label>
              이름
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="이름"
                maxLength={80}
                autoComplete="name"
              />
            </label>
            <label>
              회신 이메일
              <input
                required
                type="email"
                value={replyTo}
                onChange={(event) => setReplyTo(event.target.value)}
                placeholder="you@example.com"
                maxLength={200}
                autoComplete="email"
              />
            </label>
          </div>
          <label>
            제목
            <input
              required
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="문의 제목"
              maxLength={160}
            />
          </label>
          <label>
            내용
            {/* 3,000자까지 받는 칸입니다. 자라지 않는 상자로 두면 170px 창에
                대고 그만큼을 적게 됩니다(실제로 그랬습니다). */}
            <AutoTextarea
              value={message}
              onChange={setMessage}
              minRows={5}
              maxRows={LONG_FORM_ROWS}
              placeholder="문의 내용을 입력해 주세요."
              maxLength={3000}
              required
            />
          </label>
          {/* 사람에게는 보이지 않는 칸입니다. 읽어 주는 기계도 건너뛰도록
              aria-hidden 과 tabIndex 를 함께 둡니다. 숨기는 방법은 이미 있는
              `.sr-only` 를 그대로 씁니다 — 감사 스크립트가 건너뛰는 이름이라
              "잘린 글" 로 잘못 잡히지 않습니다. */}
          <div className="sr-only contact-trap" aria-hidden="true">
            <label>
              이 칸은 비워 두세요
              <input
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>
          <div className="inline-actions contact-submit">
            <button className="button" type="submit" disabled={state === "sending"}>
              {state === "sending" ? "보내는 중…" : "체험 접수"} <Send size={16} />
            </button>
          </div>
          {state === "failed" && (
            <div className="save-notice danger contact-failed">
              <p>
                <b>문의를 보내지 못했습니다.</b> 적으신 내용은 그대로 있습니다. 다시 눌러 보시고,
                입력 내용을 확인해 주세요.
              </p>

            </div>
          )}
        </form>
      )}
    </div>
  );
}
