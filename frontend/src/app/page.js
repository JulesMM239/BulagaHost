import Link from "next/link";
import LeadForm from "../components/LeadForm";

export default function Page() {
  const cpanel = process.env.NEXT_PUBLIC_CPANEL_URL || "#";
  const whm = process.env.NEXT_PUBLIC_WHM_URL || "#";

  return (
    <main>
      <section className="hero">
        <div className="badge">MVP prêt • Déploiement rapide • Support pro</div>
        <h1 className="h1">BULAGA HOST — Hébergement moderne & Cloud pour vos projets.</h1>
        <p className="p">
          Backend, Frontend, Bases de données & Cloud sur infrastructure Ubuntu.
          Accès client via <b>cPanel</b>. Et une offre de création de sites vitrines / e-commerce
          (IA + design) pour aller vite.
        </p>

        <div className="kpi">
          <span className="pill">SSL + Reverse proxy</span>
          <span className="pill">Déploiement Apps (FastAPI/Node)</span>
          <span className="pill">DB managées</span>
          <span className="pill">Cloud (VM, stockage, backup)</span>
        </div>

        <div style={{display:"flex", gap:12, flexWrap:"wrap", marginTop: 16}}>
          <Link className="btn btnPrimary" href="/pricing">Voir les offres</Link>
          <Link className="btn" href="/website-builder">Sites IA</Link>
          <a className="btn" href={cpanel} target="_blank" rel="noreferrer">Connexion cPanel</a>
          <a className="btn" href={whm} target="_blank" rel="noreferrer">Accès WHM</a>
        </div>
      </section>

      <section className="grid">
        <div className="card">
          <h3>Hébergement Backend</h3>
          <p>FastAPI, Node.js, Django, Laravel. Reverse proxy, logs, monitoring de base. Idéal pour APIs & services.</p>
        </div>
        <div className="card">
          <h3>Hébergement Frontend</h3>
          <p>Next.js, React, sites statiques, landing pages. Optimisé pour vitesse, SEO, et déploiement stable.</p>
        </div>
        <div className="card">
          <h3>Bases de données</h3>
          <p>Postgres/MySQL + options Redis. Sauvegardes, accès sécurisé, limitation des ressources selon offre.</p>
        </div>
        <div className="card">
          <h3>Cloud Solutions</h3>
          <p>VM, stockage, snapshots, backup, migration, sécurité. Pour entreprises et projets critiques.</p>
        </div>
      </section>

      <div className="hr"></div>

      <section className="card">
        <h3>Demander un devis / Commander</h3>
        <p className="p" style={{marginTop: 0}}>
          Remplissez ce formulaire : nous vous proposons une offre adaptée (ressources, stack, SLA, sauvegardes).
        </p>
        <LeadForm defaultNeed="hosting_backend" />
      </section>
    </main>
  );
}
