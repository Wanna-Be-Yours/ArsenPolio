import './globals.css';
import { AudioProvider } from '../context/AudioContext';

export const metadata = {
  title: 'Ziary',
  description: 'Anything About Zennrch',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <AudioProvider>
          {children}
        </AudioProvider>
      </body>
    </html>
  );
}