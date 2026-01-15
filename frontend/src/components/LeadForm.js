"use client";

import { useState } from "react";
import { submitLead } from "../lib/api";

const NEEDS = [
  { v: "hosting_backend", t: "Hébergement Backend (API / Apps)" },
  { v: "hosting_frontend", t: "Hébergement Frontend (Web / Static / Next.js)" },
  { v: "database", t: "Base de données managée (Postgres/MySQL/Redis)" },
  { v: "cloud", t: "Solutions Cloud (VM, stockage, backup)" },
  { v: "website_ai", t: "Site vitrine (IA + design)" },
  { v: "ecommerce_ai", t: "Site e-commerce (IA + design)" },
  { v: "design", t: "Design graphique (logo, UI, bannières)" },
];

export default function LeadForm({ defaultNeed = "hosting_backend" }) {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    company: "",
    need: defaultNeed,
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(null);
  const [err, setErr] = useState(null);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setOk(null);
    setErr(null);
    try {
      const payload = {
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        company: form.company.trim() || null,
        need: form.need,
        message: form.message.trim() || null,
      };
      const out = await submitLead(payload);
      setOk(`Demande envoyée (ID: ${out.id}). Notre équipe vous recontacte rapidement.`);
      setForm((s) => ({ ...s, message: "" }));
    } catch (e2) {
      setErr("Impossible d'envoyer la demande. Vérifiez l'email et réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="form">
        <div>
          <label className="label">Nom complet</label>
          <input className="input" name="full_name" required value={form.full_name} onChange={onChange} placeholder="Ex: Jimmy Kambale" />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input" name="email" required value={form.email} onChange={onChange} placeholder="Ex: you@company.com" />
        </div>
        <div>
          <label className="label">Téléphone</label>
          <input className="input" name="phone" value={form.phone} onChange={onChange} placeholder="Optionnel" />
        </div>
        <div>
          <label className="label">Société</label>
          <input className="input" name="company" value={form.company} onChange={onChange} placeholder="Optionnel" />
        </div>
        <div className="full">
          <label className="label">Besoin</label>
          <select className="select" name="need" value={form.need} onChange={onChange}>
            {NEEDS.map((x) => (
              <option key={x.v} value={x.v}>{x.t}</option>
            ))}
          </select>
        </div>
        <div className="full">
          <label className="label">Message</label>
          <textarea className="textarea" name="message" value={form.message} onChange={onChange} placeholder="Décrivez votre projet (stack, trafic, stockage, délais...)"></textarea>
        </div>
      </div>

      <div style={{display:"flex", gap:10, flexWrap:"wrap", marginTop: 12}}>
        <button className="btn btnPrimary" disabled={loading} type="submit">
          {loading ? "Envoi..." : "Envoyer la demande"}
        </button>
        <span className="note">Vos informations sont utilisées uniquement pour vous recontacter.</span>
      </div>

      {ok && <div className="alertOk">{ok}</div>}
      {err && <div className="alertErr">{err}</div>}
    </form>
  );
}
