import './globals.css';

export const metadata = {
  title: 'Avinash Dara | Senior Product Manager',
  description: 'Senior Product Manager - AI Systems and Enterprise SaaS.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
