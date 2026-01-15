import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "BULAGA HOST — Hosting & Cloud",
  description: "Hebergements backend, frontend, bases de donnees, cloud + creation de sites IA.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <div className="container">
          <Navbar />
          {children}
          <div className="hr"></div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
