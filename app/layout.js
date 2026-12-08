import "./globals.css";

export const metadata = {
  title: "죽은척하는생선가게",
  description: "대표가 직접 선별하고 손질해 진공 포장하는 죽은척하는생선가게입니다.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
