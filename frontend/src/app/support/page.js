export default function Support() {
  return (
    <main>
      <section className="hero">
        <div className="badge">Support • SLA • Maintenance</div>
        <h1 className="h1">Support & Assistance</h1>
        <p className="p">
          Nous proposons un support technique adapté à votre offre (standard ou prioritaire) et un accompagnement
          pour déploiement, migration, sécurité et optimisation.
        </p>
      </section>

      <section className="grid">
        <div className="card">
          <h3>Canaux</h3>
          <p>Email: support@bulagahost.net</p>
          <p>WhatsApp / Téléphone: sur demande</p>
          <p>Tickets: via module client (phase 2)</p>
        </div>
        <div className="card">
          <h3>SLA (MVP)</h3>
          <p>Standard: heures ouvrables</p>
          <p>Prioritaire: réponse accélérée (offre Business)</p>
          <p>Maintenance planifiée: préavis</p>
        </div>
        <div className="card">
          <h3>Guides</h3>
          <p>Connexion cPanel, création emails, upload site, DB, SSL, sauvegardes — (KB phase 2)</p>
        </div>
        <div className="card">
          <h3>Sécurité</h3>
          <p>Recommandations: mots de passe forts, 2FA (cPanel), restrictions IP, sauvegardes hors-site.</p>
        </div>
      </section>
    </main>
  );
}
