import Link from "next/link";
import Image from "next/image";
import { FaTiktok, FaFacebook, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { SITE, SOCIAL, NAV_LINKS } from "../_lib/constants";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h3 className={styles.brandName}>{SITE.name}</h3>
            <p className={styles.brandTagline}>{SITE.tagline}</p>
            <p className={styles.brandDesc}>
              Committed to transformative leadership and community development
              for Karura Ward.
            </p>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.links}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <a href={`tel:${SITE.phone[0]}`} className={styles.link}>
                  {SITE.phone[0]}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE.phone[1]}`} className={styles.link}>
                  {SITE.phone[1]}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className={styles.link}>
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Follow</h4>
            <div className={styles.social}>
              <a
                href={SOCIAL.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="TikTok"
              >
                <FaTiktok />
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href={SOCIAL.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        <section className={styles.developerShowcase} aria-labelledby="developer-title">
          <div className={styles.developerAccent} aria-hidden="true" />
          <div className={styles.developerContent}>
            <span className={styles.developerEyebrow}>Digital craftsmanship</span>
            <h3 id="developer-title" className={styles.developerTitle}>
              Designed &amp; Developed by <span>Elvis Bitolo</span>
            </h3>
            <p className={styles.developerDescription}>
              Strategy, design and development — bringing ideas to life on the web.
            </p>
            <div className={styles.developerActions}>
              <a
                href="https://elvis-bitolo.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.portfolioLink}
                aria-label="Visit Elvis Bitolo's web developer portfolio"
              >
                Explore My Portfolio <span aria-hidden="true">↗</span>
              </a>
              <div className={styles.developerSocials} aria-label="Developer social profiles">
                <a href="https://github.com/elvisbitolo" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://linkedin.com/in/elvis-bitolo/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
            <p className={styles.developerLocation}>Web Developer <span aria-hidden="true">·</span> Nairobi, Kenya</p>
          </div>
          <span className={styles.developerMonogram} aria-hidden="true">EB</span>
        </section>

        <div className={styles.bottom}>
          <p>&copy; {year} {SITE.name}. All rights reserved.</p>
          <p className={styles.harambee}>
            <Image
              src="/kenya-flag.png"
              alt="Kenya flag"
              width={36}
              height={24}
              className={styles.flag}
            />
            Harambee
          </p>
          <p>Paid for by the Austine Omondi Campaign</p>
        </div>
      </div>
    </footer>
  );
}
