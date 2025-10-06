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
      <section className="relative text-white" style={{padding:'7rem 0', background:'linear-gradient(90deg,#0b3a86,#1e62d0)'}}>
        <div className="container" style={{textAlign:'center'}}>
          <h1 className="animate-fadeInUp" style={{fontWeight:700, fontSize:'2.5rem', marginBottom:'1rem'}}>Soluzioni di investimento e piani pensione per italiani all’estero</h1>
          <p className="animate-fadeInUp" style={{maxWidth:'48rem', margin:'0 auto 2rem', fontSize:'1.125rem', opacity:.95}}>Aiutiamo gli italiani residenti in Medio Oriente, Asia, Africa e Sud America a proteggere e far crescere il proprio capitale con piani internazionali sicuri, flessibili e fiscalmente efficienti.</p>
          <Link className="btn-primary" href="/contatti">Richiedi una consulenza</Link>
        </div>
      </section>

      <section className="section" style={{background:'#f9fafb'}}>
        <div className="container">
          <h2 className="h2" style={{textAlign:'center'}}>Perché scegliere ItalAdvice</h2>
          <div className="grid" style={{display:'grid', gridTemplateColumns:'repeat(1,minmax(0,1fr))', gap:'1.5rem'}}>
            <div className="card animate-fadeInUp" style={{padding:'1.5rem'}}><div style={{height:'5rem',width:'5rem', borderRadius:'9999px', background:'#dbeafe', marginBottom:'1rem'}}></div><p style={{fontSize:'1.125rem', fontWeight:600}}>Competenza su expat italiani in più continenti</p></div>
            <div className="card animate-fadeInUp" style={{padding:'1.5rem'}}><div style={{height:'5rem',width:'5rem', borderRadius:'9999px', background:'#dbeafe', marginBottom:'1rem'}}></div><p style={{fontSize:'1.125rem', fontWeight:600}}>Strumenti offshore con benefici fiscali</p></div>
            <div className="card animate-fadeInUp" style={{padding:'1.5rem'}}><div style={{height:'5rem',width:'5rem', borderRadius:'9999px', background:'#dbeafe', marginBottom:'1rem'}}></div><p style={{fontSize:'1.125rem', fontWeight:600}}>Gestione attiva e diversificata</p></div>
            <div className="card animate-fadeInUp" style={{padding:'1.5rem'}}><div style={{height:'5rem',width:'5rem', borderRadius:'9999px', background:'#dbeafe', marginBottom:'1rem'}}></div><p style={{fontSize:'1.125rem', fontWeight:600}}>Supporto personalizzato ovunque ti trovi</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h2" style={{textAlign:'center'}}>I nostri servizi</h2>
          <div className="grid" style={{display:'grid', gridTemplateColumns:'repeat(1,minmax(0,1fr))', gap:'1.5rem'}}>
            {[{
              title:'Piani pensione internazionali', href:'/servizi/piani-pensione-internazionali', img:'https://source.unsplash.com/800x500/?retirement,expat',
              desc:'Costruisci la tua pensione anche vivendo all’estero, con soluzioni sicure e flessibili e benefici fiscali tipici delle strutture offshore.'
            },{
              title:'Investimenti Lump Sum', href:'/servizi/investimenti-lump-sum', img:'https://source.unsplash.com/800x500/?investment,finance',
              desc:'Investi liquidità importanti in account gestiti attivamente con strategie diversificate e orientate alla crescita.'
            },{
              title:'Piani di risparmio offshore', href:'/servizi/piani-di-risparmio-offshore', img:'https://source.unsplash.com/800x500/?savings,family',
              desc:'Strumenti pensati per accumulare capitale nel tempo, ideali per famiglie expat italiane.'
            }].map((s,i)=> (
              <div key={i} className="card animate-fadeInUp" style={{overflow:'hidden'}}>
                <div className="relative" style={{height:'12rem', width:'100%', position:'relative'}}>
                  <Image src={s.img} alt={s.title} fill className="object-cover" />
                </div>
                <div style={{padding:'1.5rem'}}>
                  <h3 style={{fontSize:'1.25rem', fontWeight:600, marginBottom:'.5rem'}}>{s.title}</h3>
                  <p style={{color:'#475569', marginBottom:'1rem'}}>{s.desc}</p>
                  <Link href={s.href} style={{color:'#1d4ed8', fontWeight:600}}>Scopri di più →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{background:'#f3f4f6'}}>
        <div className="container">
          <h2 className="h2" style={{textAlign:'center'}}>Guide e Approfondimenti</h2>
          <div className="grid" style={{display:'grid', gridTemplateColumns:'repeat(1,minmax(0,1fr))', gap:'1.5rem'}}>
            {[ 
              { title:'Come un italiano a Dubai può costruire la sua pensione internazionale', img:'https://source.unsplash.com/800x500/?dubai,skyline' },
              { title:'I vantaggi fiscali degli investimenti offshore per chi vive all’estero', img:'https://source.unsplash.com/800x500/?offshore,taxes' },
              { title:'Qual è il piano di risparmio più adatto a una famiglia expat', img:'https://source.unsplash.com/800x500/?family,finance' }
            ].map((b,i)=>(
              <div key={i} className="card animate-fadeInUp" style={{overflow:'hidden'}}>
                <div className="relative" style={{height:'10rem', width:'100%', position:'relative'}}>
                  <Image src={b.img} alt={b.title} fill className="object-cover" />
                </div>
                <div style={{padding:'1.5rem'}}>
                  <h3 style={{fontSize:'1.125rem', fontWeight:600, marginBottom:'.5rem'}}>{b.title}</h3>
                  <a style={{color:'#1d4ed8', fontWeight:600}} href="#">Leggi di più →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{color:'#fff', background:'linear-gradient(90deg,#0b3a86,#1e62d0)'}}>
        <div className="container" style={{textAlign:'center'}}>
          <h2 className="h2" style={{marginBottom:'1rem'}}>Scopri il piano più adatto a te</h2>
          <p style={{maxWidth:'40rem', margin:'0 auto 2rem', opacity:.95'}}>Contattaci per una consulenza personalizzata e costruisci oggi il tuo futuro finanziario all’estero.</p>
          <Link className="btn-primary" href="/contatti">Contattaci</Link>
        </div>
      </section>
    </>
  );
}
