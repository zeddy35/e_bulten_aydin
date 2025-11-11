import "./globals.css";

export const metadata = {
  title: "Aydın Valiliği Bülten",
  description: "Canva tasarımından tek sayfa scroll site",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
