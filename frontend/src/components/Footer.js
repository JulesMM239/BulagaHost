export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <div className="footer">
      <div>© {year} BULAGA HOST — bulagahost.net</div>
      <div>Support: support@bulagahost.net • SLA & onboarding sur demande</div>
    </div>
  );
}
