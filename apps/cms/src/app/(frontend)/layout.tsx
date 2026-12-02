import React from 'react';

export const metadata = {
  title: '软件测评君 CMS',
  description: 'Payload CMS 3 Content Hub for 软件测评君 (appcpj.com)',
};

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
