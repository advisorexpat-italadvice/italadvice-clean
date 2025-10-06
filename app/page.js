import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'ItalAdvice — Investimenti e piani pensione per italiani all’estero',
  description: 'Soluzioni internazionali sicure, flessibili e fiscalmente efficienti per italiani residenti in Medio Oriente, Asia, Africa e Sud America.'
};

const features = [
  'Competenza su expat italiani in più continenti',
  'Strumenti offshore con benefici fiscali',
  'Gestione attiva e diversificata',
  'Supporto personalizzato ovunque ti trovi'
];

export default function Home() {
  return (
    <>
      <section
        className="relative text-white"
        style={{ padding: '7rem 0', background: 'linear-gradient(90deg,#0b3a86,#1e62d0)' }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <h1
            className="animate-fadeInUp"
            style={{ fontWeight: 700, fontSize: '2.5rem', marginBottom: '1rem' }}
          >
            Soluzioni di investimento e piani pensione per italiani all’estero
          </h1>
          <p
            className="animate-fadeInUp"
            style={{ maxWidth: '48rem', margin: '0 auto 2rem', fontSize: '1.125rem', opacity: 0.95 }}
          >
            Aiutiamo gli italiani residenti in Medio Oriente, Asia, Africa e Sud America a proteggere e far crescere il proprio capitale con piani internazionali sicuri, flessibili e fiscalmente efficienti.
          </p>
          <Link className="btn-primary" href="/contatti">Richiedi una consulenza</Link>
        </div>
      </section>

      <section className="section" style={{ background: '#f9fafb' }}>
        <div className="container">
          <h2 className="h2" style={{ textAlign: 'center' }}>Perché scegliere ItalAdvice</h2>
          <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(1,minmax(0,1fr))', gap: '1.5rem' }}>
            {features.map((f, i) => (
              <div key={i} className="card animate-fadeInUp" style={{ padding: '1.5rem' }}>
                <div style={{ height: '5rem', width: '5rem', borderRadius: '9999px', background: '#dbeafe', marginBottom: '1rem' }} />
                <p style={{ fontSize: '1.125rem', fontWeight: 600 }}>{f}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h2" style={{ textAlign: 'center' }}>I nostri servizi</h2>
          <div className="grid" style={{ display: 'grid', gr
