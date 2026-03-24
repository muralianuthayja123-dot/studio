
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Guardian Sense | Environmental Health Intelligence',
  description: 'AI-driven IoT environmental health monitoring and risk assessment',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent selection:text-accent-foreground">{children}</body>
    </html>
  );
}
