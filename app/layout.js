import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'ItalAdvice — Investimenti e piani pensione per italiani all’estero',
  description: 'Soluzioni internazionali per italiani residenti in Medio Oriente, Asia, Africa e Sud America: piani pensione, investimenti lump sum, risparmio offshore.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body className="font-sans text-gray-800">
        <header className="bg-white/70 backdrop-blur sticky top-0 z-50 border-b">
          <nav className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'4rem'}}>
            <Link href="/" className="font-bold" style={{color:'#0b3a86'}}>ItalAdvice</Link>
            <div className="space-x-6 text-sm">
              <Link href="/">Home</Link>
              <Link href="/servizi/piani-pensione-internazionali">Piani pensione</Link>
              <Link href="/servizi/investimenti-lump-sum">Lump Sum</Link>
              <Link href="/servizi/piani-di-risparmio-offshore">Risparmio</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contatti" className="underline">Contatti</Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="border-t mt-20">
          <div className="container" style={{padding:'2.5rem 0',display:'flex',flexWrap:'wrap',gap:'1rem',alignItems:'center',justifyContent:'space-between',color:'#64748b',fontSize:'.875rem'}}>
            <p>© {new Date().getFullYear()} ItalAdvice. Tutti i diritti riservati.</p>
            <p>Italiani all’estero · Medio Oriente · Asia · Africa · Sud America</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
