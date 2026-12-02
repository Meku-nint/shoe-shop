import './globals.css';
import { LanguageProvider } from '../lib/language';
import AppFooter from '../components/ui/AppFooter';
import PwaRegister from '../components/PwaRegister';

export const metadata = {
  title: 'Shoe Shop - Store Management',
  description: 'Store stock and sales management',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Shoe Shop',
  },
  icons: {
    icon: '/icons/icon.svg',
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0f172a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <PwaRegister />
        <LanguageProvider>{children}<AppFooter /></LanguageProvider>
      </body>
    </html>
  );
}
