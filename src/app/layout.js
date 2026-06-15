import './globals.css';

export const metadata = {
  title: 'Smart World API Console',
  description: 'Next.js Powered Backend Console for Smart World Services',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
