import type { Metadata } from 'next';
import './globals.css';
import './navkiran.css';

export const metadata: Metadata = {
  title: 'NavKiran Enterprises · Agency management',
  description: 'NavKiran Enterprises — LPG bookings, inventory, deliveries and collections in one workspace.',
  icons: { icon: '/brand/navkiran-logo.png', apple: '/brand/navkiran-logo.png' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
