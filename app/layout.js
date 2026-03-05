import './globals.css';

export const metadata = {
  title: 'Ziary — Creative Portfolio',
  description: 'Portfolio pribadi Ziary — Karya, Musik, dan Seni',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}