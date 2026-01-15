import Link from "next/link";

export default function Navbar() {
  const brand = process.env.NEXT_PUBLIC_BRAND || "BULAGA HOST";
  const cpanel = process.env.NEXT_PUBLIC_CPANEL_URL || "#";
  const whm = process.env.NEXT_PUBLIC_WHM_URL || "#";

  return (
    <div className="nav">
      <div style={{display:"flex", alignItems:"center", gap:12}}>
        <div className="brand">{brand}</div>
        <span className="badge">bulagahost.net • Hosting & Cloud</span>
      </div>

      <div className="menu">
        <Link className="btn" href="/pricing">Tarifs</Link>
        <Link className="btn" href="/cloud">Cloud</Link>
        <Link className="btn" href="/website-builder">Sites IA</Link>
        <Link className="btn" href="/support">Support</Link>
        <a className="btn" href={cpanel} target="_blank" rel="noreferrer">Connexion cPanel</a>
        <a className="btn" href={whm} target="_blank" rel="noreferrer">WHM</a>
      </div>
    </div>
  );
}
