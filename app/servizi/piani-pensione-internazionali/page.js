import Image from 'next/image';
export const metadata = { title: 'Piani pensione internazionali per italiani all’estero — ItalAdvice', description: 'Costruisci e proteggi il tuo reddito futuro con soluzioni pensionistiche internazionali pensate per italiani residenti in Medio Oriente, Asia, Africa e Sud America. I piani sono flessibili, sicuri e beneficiano dell’efficienza fiscale tipica delle strutture offshore.' };
export default function Page(){
  return (
    <div className="section">
      <div className="container">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-3">Piani pensione internazionali per italiani all’estero</h1>
          <p className="text-gray-700" style={{maxWidth:'48rem'}}>Costruisci e proteggi il tuo reddito futuro con soluzioni pensionistiche internazionali pensate per italiani residenti in Medio Oriente, Asia, Africa e Sud America. I piani sono flessibili, sicuri e beneficiano dell’efficienza fiscale tipica delle strutture offshore.</p>
        </div>

        <div className="grid" style={{display:'grid', gridTemplateColumns:'repeat(1,minmax(0,1fr))', gap:'2rem'}}>
          <div className="space-y-6">
            <div className="card" style={{padding:'1.5rem'}}>
              <h2 className="text-xl font-semibold mb-3">Vantaggi principali</h2>
              <ul className="list-disc" style={{paddingLeft:'1.5rem', color:'#334155'}}>
                <li>Efficienza fiscale tramite strutture offshore</li>
                <li>Gestione professionale e accesso a mercati globali</li>
                <li>Flessibilità di versamenti/prelievi adatta alla vita da expat</li>
                <li>Trasparenza dei costi e reportistica chiara</li>
              </ul>
            </div>
            <div className="card" style={{padding:'1.5rem'}}>
              <h2 className="text-xl font-semibold mb-3">Per chi è indicato</h2>
              <p className="text-gray-700">Italiani che vivono e lavorano in Medio Oriente, Asia, Africa e Sud America e desiderano costruire o ottimizzare il patrimonio con soluzioni internazionali affidabili.</p>
            </div>
            <div className="card" style={{padding:'1.5rem'}}>
              <h2 className="text-xl font-semibold mb-3">Come lavoriamo</h2>
              <ol className="list-decimal" style={{paddingLeft:'1.5rem', color:'#334155'}}>
                <li>Analisi profilo, obiettivi e orizzonte temporale</li>
                <li>Proposta su misura con asset allocation e costi</li>
                <li>Implementazione con monitoring periodico</li>
              </ol>
            </div>
          </div>
          <aside className="space-y-6">
            <div className="card" style={{overflow:'hidden'}}>
              <div className="relative" style={{height:'10rem', width:'100%', position:'relative'}}><Image src="https://source.unsplash.com/800x500/?finance,global" alt="Piani pensione internazionali per italiani all’estero" fill className="object-cover"/></div>
              <div style={{padding:'1.5rem'}}>
                <h3 className="font-semibold mb-2">Parla con noi</h3>
                <p className="text-gray-700 mb-4">Richiedi una consulenza personalizzata per valutare la soluzione adatta a te.</p>
                <a href="/contatti" style={{color:'#1d4ed8', fontWeight:600}}>Contattaci →</a>
              </div>
            </div>
            <div className="card" style={{padding:'1.5rem'}}>
              <h3 className="font-semibold mb-2">FAQ rapide</h3>
              <ul className="list-disc" style={{paddingLeft:'1.5rem', color:'#334155'}}>
                <li>Come funziona la fiscalità nel paese di residenza?</li>
                <li>Posso trasferire piani esistenti in questi strumenti?</li>
                <li>Quali sono i costi e le penali di uscita?</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
