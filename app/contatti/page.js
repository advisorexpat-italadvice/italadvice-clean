export const metadata = { title: 'Contatti — ItalAdvice', description:'Contattaci per una consulenza personalizzata.' };
export default function Contatti(){
  return (
    <div className="container section">
      <h1 className="text-3xl font-bold mb-6">Contatti</h1>
      <form className="grid" style={{display:'grid', gridTemplateColumns:'repeat(1,minmax(0,1fr))', gap:'1.5rem', maxWidth:'48rem'}} action="https://formspree.io/f/INSERISCI_TUO_CODICE" method="POST">
        <input className="border rounded-xl p-3" name="name" placeholder="Nome e Cognome" required/>
        <input className="border rounded-xl p-3" name="email" type="email" placeholder="Email" required/>
        <input className="border rounded-xl p-3" name="country" placeholder="Paese di residenza"/>
        <textarea className="border rounded-xl p-3" rows="6" name="message" placeholder="Messaggio" required></textarea>
        <button className="btn-primary" type="submit">Invia richiesta</button>
      </form>
    </div>
  );
}