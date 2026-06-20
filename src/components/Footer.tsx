import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/config";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 style={{ color: "white" }}>{siteConfig.name}</h3>
            <p>{siteConfig.tagline}</p>
            <p>{siteConfig.disclaimer}</p>
          </div>
          <div>
            <h3 style={{ color: "white" }}>Explore</h3>
            <ul>
              {navLinks.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 style={{ color: "white" }}>Systems</h3>
            <ul>
              <li>
                <Link href="/admission-chance-checker">Admission Checker</Link>
              </li>
              <li>
                <Link href="/document-upload">Document Upload</Link>
              </li>
              <li>
                <Link href="/student/login">Student Login</Link>
              </li>
              <li>
                <Link href="/admin/login">Admin Login</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 style={{ color: "white" }}>Contact</h3>
            <p>{siteConfig.location}</p>
            <p>
              <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
            </p>
            <p>{siteConfig.officeHours}</p>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} PHOENIX EDUCATION. Medical education counselling in Karad, Maharashtra.</div>
      </div>
    </footer>
  );
}
