import LeadForm from "../../components/LeadForm";

export default function Cloud() {
  return (
    <main>
      <section className="hero">
        <div className="badge">Cloud • VM • Storage • Backup</div>
        <h1 className="h1">Solutions Cloud BULAGA</h1>
        <p className="p">
          Des solutions cloud sur mesure : VM, stockage, sauvegardes, snapshots, migration, sécurité.
          Idéal pour entreprises et projets critiques.
        </p>
      </section>

      <section className="grid">
        <div className="card">
          <h3>VM & Apps</h3>
          <p>VM Ubuntu optimisées, déploiement applicatif, reverse proxy, mises à jour et durcissement.</p>
        </div>
        <div className="card">
          <h3>Stockage & Backup</h3>
          <p>Sauvegardes planifiées, snapshots, stockage objet (selon infra), politiques de rétention.</p>
        </div>
        <div className="card">
          <h3>Sécurité</h3>
          <p>Firewall, Fail2ban, WAF (option), segmentation, logs, accès SSH sécurisé.</p>
        </div>
        <div className="card">
          <h3>Migration</h3>
          <p>Migration depuis VPS/Cloud existant, optimisation coûts/performance, documentation.</p>
        </div>
      </section>

      <div className="hr"></div>

      <section className="card">
        <h3>Demande Cloud (devis)</h3>
        <LeadForm defaultNeed="cloud" />
      </section>
    </main>
  );
}
