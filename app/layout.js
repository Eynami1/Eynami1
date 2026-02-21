import './globals.css';

export const metadata = {
  title: 'Hello World Color App',
  description: 'Click text to randomize its color'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
