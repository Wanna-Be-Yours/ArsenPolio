import './globals.css';

export const metadata = {
  title: 'Ziary',
  description: 'Anything About Zennrch',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}