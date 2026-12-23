import { ArrowUp, ArrowUpRight, Github, Linkedin, Twitter } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const socials = [
    { label: "GitHub", href: portfolioConfig.social.github, icon: Github },
    { label: "LinkedIn", href: portfolioConfig.social.linkedin, icon: Linkedin },
    { label: "X / Twitter", href: portfolioConfig.social.twitter, icon: Twitter },
  ].filter((social) => social.href);

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a href="#top" className="brand-mark" aria-label="Back to top">
          <span>{portfolioConfig.personal.initials}</span>
          <span className="brand-name">{portfolioConfig.personal.name}</span>
        </a>
        <p>{portfolioConfig.labels.footerNote}</p>
        <a className="back-top" href="#top">
          Back to top <ArrowUp size={15} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {year} {portfolioConfig.personal.name}. {portfolioConfig.labels.copyright}</span>
        <div className="footer-socials">
          {socials.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${label} (opens in a new tab)`}>
              <Icon size={16} strokeWidth={1.7} />
              <ArrowUpRight size={10} className="social-arrow" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
