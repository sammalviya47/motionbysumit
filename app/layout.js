import './globals.css';

export const metadata = {
  title: 'Sumit Lohar — Motion Designer for SaaS, AI & Web3',
  description: 'Cinematic motion graphics & product films crafted for ambitious SaaS, AI and Web3 brands.',
  other: {
    // ChatGPT Business Hub ownership verification
    'business-profile-verification': 'SkkDT8Cwac1AnwFYn9gyzLYKhLxiS4wDZEjxa2H4rOc',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#060606] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
