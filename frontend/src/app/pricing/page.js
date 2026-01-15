import LeadForm from "../../components/LeadForm";

export default function Pricing() {
  return (
    <main>
      <section className="hero">
        <div className="badge">Tarifs MVP • Personnalisables</div>
        <h1 className="h1">Offres d'hébergement</h1>
        <p className="p">Choisissez une base (Starter/Pro/Business) et on ajuste selon votre usage (CPU/RAM/SSD/Trafic).</p>
      </section>

      <section className="grid">
        <div className="card">
          <h3>Starter</h3>
          <p>Projets simples, vitrine, petits backends.</p>
          <div className="hr"></div>
          <p>✅ 1 site / app</p>
          <p>✅ Support standard</p>
          <p>✅ Backup (option)</p>
        </div>
        <div className="card">
          <h3>Pro</h3>
          <p>PME, e-commerce, apps stables.</p>
          <div className="hr"></div>
          <p>✅ 2–5 sites / apps</p>
          <p>✅ Monitoring basique</p>
          <p>✅ Backups planifiés</p>
        </div>
        <div className="card">
          <h3>Business</h3>
          <p>Charge élevée, SLA, haute disponibilité (sur demande).</p>
          <div className="hr"></div>
          <p>✅ Ressources dédiées</p>
          <p>✅ Priorité support</p>
          <p>✅ Stratégie backup + reprise</p>
        </div>
      </section>

      <section className="card" style={{marginTop: 14}}>
        <h3>Comparatif rapide</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Backend</th>
              <th>Frontend</th>
              <th>Database</th>
              <th>Cloud</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Starter</td>
              <td>✅ API simple</td>
              <td>✅ Site / app</td>
              <td>Option</td>
              <td>—</td>
            </tr>
            <tr>
              <td>Pro</td>
              <td>✅ API / Worker</td>
              <td>✅ Multi-sites</td>
              <td>✅ DB petite/moyenne</td>
              <td>Option</td>
            </tr>
            <tr>
              <td>Business</td>
              <td>✅ Haute charge</td>
              <td>✅ Optimisation</td>
              <td>✅ HA/Replica (sur demande)</td>
              <td>✅ VM + backup</td>
            </tr>
          </tbody>
        </table>
      </section>

      <div className="hr"></div>

      <section className="card">
        <h3>Commander / Devis</h3>
        <LeadForm defaultNeed="hosting_frontend" />
      </section>
    </main>
  );
}
