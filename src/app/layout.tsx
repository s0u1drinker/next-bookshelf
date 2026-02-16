import type { PropsWithChildren } from 'react';
import './../styles/main.css';

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
