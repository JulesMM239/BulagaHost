import LeadForm from "../../components/LeadForm";

export default function Builder() {
  return (
    <main>
      <section className="hero">
        <div className="badge">IA + Design • Livraison rapide</div>
        <h1 className="h1">Création de sites (vitrine & e-commerce)</h1>
        <p className="p">
          Nous générons une base moderne (structure pages, contenus, sections) et vous livrons un site propre,
          optimisé, prêt pour votre activité. Option e-commerce + design graphique complet.
        </p>
        <div className="kpi">
          <span className="pill">Branding + UI</span>
          <span className="pill">Pages pro (Accueil, À propos, Services, Contact)</span>
          <span className="pill">E-commerce (catalogue, stock, paiement - sur scope)</span>
          <span className="pill">SEO de base</span>
        </div>
      </section>

      <section className="grid">
        <div className="card">
          <h3>Vitrine Express</h3>
          <p>Pour entreprises : présentation + services + formulaire contact. Livraison rapide avec design propre.</p>
        </div>
        <div className="card">
          <h3>E-commerce Rapide</h3>
          <p>Catalogue, fiches produits, stock, images. Paiement et livraison selon votre contexte.</p>
        </div>
        <div className="card">
          <h3>Design Graphique</h3>
          <p>Logo, palette, bannières, UI kit. Identité visuelle cohérente et professionnelle.</p>
        </div>
        <div className="card">
          <h3>Hébergement inclus</h3>
          <p>On héberge votre site chez BULAGA HOST pour un cycle complet (maintenance optionnelle).</p>
        </div>
      </section>

      <div className="hr"></div>

      <section className="card">
        <h3>Décrivez votre site</h3>
        <LeadForm defaultNeed="website_ai" />
        <div className="note">
          Astuce: indiquez votre domaine, activité, pages souhaitées, exemples de sites, couleurs, langues (FR/EN), et si vous voulez e-commerce.
        </div>
      </section>
    </main>
  );
}
