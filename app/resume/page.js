export const metadata = {
  title: 'Sumit Lohar — Resume',
  description: 'Resume of Sumit Lohar, Senior Motion Designer & Video Editor for SaaS, AI & Web3 brands.',
  openGraph: {
    title: 'Sumit Lohar — Resume',
    description: 'Senior Motion Designer & Video Editor · Bengaluru, India',
    images: ['/sumit-lohar-resume.webp'],
  },
};

const PDF = '/Sumit-Lohar-Resume.pdf';

// Clickable areas on the resume image (percent of image width/height)
const LINKS = [
  { label: 'Portfolio', href: 'https://www.motionbysumit.com', x: 43, y: 6.8, w: 20, h: 6.3 },
  { label: 'Call', href: 'tel:+916351004500', x: 74, y: 7.0, w: 16, h: 1.6 },
  { label: 'Email', href: 'mailto:sammalviya47@gmail.com', x: 74, y: 9.1, w: 21, h: 1.6 },
  { label: 'Behance', href: 'https://www.behance.net/Sumitlohar97', x: 45.98, y: 93.25, w: 10.38, h: 1.82 },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sumit-lohar-69694a10b/', x: 58.91, y: 93.27, w: 10.22, h: 1.82 },
];

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#060606] text-white">
      {/* The main site hides the native cursor for its custom one; bring it back here */}
      <style>{`html, body, *, *::before, *::after { cursor: auto !important; } a, button { cursor: pointer !important; }`}</style>
      <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#060606]/85 px-5 py-3 backdrop-blur">
        <a href="https://www.motionbysumit.com" className="text-xs font-medium uppercase tracking-[0.2em] text-white/80 hover:text-white">
          ● Sumit Lohar
        </a>
        <a
          href={PDF}
          download="Sumit-Lohar-Resume.pdf"
          className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-white/85"
        >
          Download PDF
        </a>
      </header>

      <div className="mx-auto w-full max-w-[900px] px-3 py-6 sm:py-10">
        <div className="relative overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10">
          <img
            src="/sumit-lohar-resume.webp"
            alt="Resume of Sumit Lohar — Senior Motion Designer & Video Editor"
            width={1800}
            height={3193}
            className="block h-auto w-full"
          />
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={l.label}
              title={l.label}
              className="absolute rounded"
              style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, height: `${l.h}%` }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
