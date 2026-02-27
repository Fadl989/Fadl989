export const metadata = {
  title: 'Exchange AI KB',
  description: 'AI-first troubleshooting knowledge base for Exchange Online'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'Arial, sans-serif', maxWidth: 900, margin: '2rem auto', lineHeight: 1.6 }}>
        {children}
      </body>
    </html>
  );
}
