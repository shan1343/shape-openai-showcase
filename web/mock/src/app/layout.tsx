import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TopButton } from "@/components/top-button";
import { DemoBanner } from "@/components/demo-banner";
import { ReservationNow } from "@/components/reservation-now";
import "./fonts.css";
import "./globals.css";
import "./responsive-additions.css";
import "./feature-additions.css";
import "./header-fixes.css";
import "./site-polish.css";

/**
 * 글꼴은 `app/fonts.css` 가 실어 보냅니다.
 *
 * 예전에는 `font-family` 에 Pretendard·Apple SD Gothic Neo·Noto Sans KR 을
 * 늘어놓고 **보는 사람 컴퓨터에 그 글꼴이 깔려 있기를 기대**했습니다. 맥에는
 * Apple SD Gothic Neo 가 있어 의도대로 보였지만, 리눅스·윈도에는 저 목록에
 * 든 글꼴이 하나도 없어 Arial(리눅스에서는 Liberation Sans)로 떨어집니다.
 * 같은 글이 환경마다 다른 폭으로 그려지니, 여유가 십몇 픽셀뿐이던 칸은
 * 그대로 무너졌습니다.
 *
 * 그래서 글꼴 파일을 함께 배포합니다. 다만 `next/font/local` 로 **한 벌
 * 2MB** 를 통째로 보내던 것을 92개 `unicode-range` 조각으로 바꿨습니다.
 * 왜 그랬는지와 판 번호를 어떻게 다루는지는 `fonts.css` 머리말에 적어
 * 두었습니다.
 */

export const metadata: Metadata = {
  title: { default: "SHAPE | SNU Physical AI Club", template: "%s | SHAPE" },
  description: "서울대학교 휴머노이드 및 Physical AI 동아리 SHAPE",
  keywords: [
    "서울대학교",
    "SNU",
    "SHAPE",
    "Physical AI",
    "휴머노이드",
    "로보틱스",
    "학생 동아리",
  ],
  /**
   * 파비콘은 여기서 지정하지 않습니다.
   *
   * 예전에는 `icons` 로 `/icon-192.png` 만 가리켰는데, 브라우저·검색엔진·슬랙
   * 미리보기 중 상당수는 그 태그를 보기 전에 `/favicon.ico` 부터 찾습니다.
   * 그 자리에 아무것도 없으면 Vercel 이 자기 기본 아이콘을 대신 내주고,
   * 그래서 탭에 SHAPE 심볼 대신 Vercel 삼각형이 떴습니다.
   *
   * 그래서 Next 의 파일 규칙(`app/favicon.ico`, `app/icon.png`,
   * `app/apple-icon.png`)으로 옮겼습니다. 파일 규칙은 이 `metadata` 객체보다
   * 우선하므로 둘을 함께 두면 한쪽이 조용히 무시됩니다.
   */
  appleWebApp: { capable: true, title: "SHAPE", statusBarStyle: "default" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "SHAPE",
    title: "SHAPE | SNU Physical AI Club",
    description: "서울대학교 휴머노이드 및 Physical AI 동아리 SHAPE",
  },
  twitter: {
    card: "summary",
    title: "SHAPE | SNU Physical AI Club",
    description: "서울대학교 휴머노이드 및 Physical AI 동아리 SHAPE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body>
        <DemoBanner />
        <SiteHeader />
        {children}
        <SiteFooter />
        <TopButton />
        <ReservationNow />
      </body>
    </html>
  );
}
