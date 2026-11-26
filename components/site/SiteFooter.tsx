'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

const PHONE_DISPLAY = '0906 989 3085';
const PHONE_TEL = '+2349069893085';
const EMAIL = 'facilities.management@orangeislandng.com';
const INSTAGRAM_URL = 'https://www.instagram.com/orangeislandng/';
const INSTAGRAM_HANDLE = '@orangeislandng';

/* ---------- icons (inline SVG, inherit currentColor) ---------- */
const svgProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const PinIcon = () => (
  <svg {...svgProps}>
    <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const PhoneIcon = () => (
  <svg {...svgProps}>
    <path d="M5 3.5h3.2l1.6 4.2-2.2 1.4a11 11 0 0 0 5.3 5.3l1.4-2.2 4.2 1.6V17a2 2 0 0 1-2 2A15.5 15.5 0 0 1 3 5.5a2 2 0 0 1 2-2z" />
  </svg>
);

const MailIcon = () => (
  <svg {...svgProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </svg>
);

const InstagramIcon = () => (
  <svg {...svgProps}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

/* ---------- building blocks ---------- */
function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="footer-contact-row">
      <span className="footer-icon">{icon}</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
        <span className="footer-label">{label}</span>
        <span style={{ fontSize: '15px', lineHeight: 1.5, color: '#FFFFFF', overflowWrap: 'break-word' }}>{children}</span>
      </span>
    </li>
  );
}

function ColumnTitle({ children }: { children: ReactNode }) {
  return <h2 className="footer-title">{children}</h2>;
}

export default function SiteFooter() {
  const pathname = usePathname() || '/';
  if (pathname.startsWith('/admin')) return null;

  return (
    <footer id={pathname === '/' ? 'contact' : undefined} className="tpl site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {/* brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <Image src="/logo-white.png" alt="Orange Island" width={1047} height={484} style={{ height: '56px', width: 'auto', display: 'block', alignSelf: 'flex-start' }} />
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.65, color: '#C3D2DB', maxWidth: '320px' }}>
              A master planned waterfront community on the Lagos Lagoon, delivered by Orange Island Development Company.
            </p>
            <span className="footer-badge">PROUDLY NIGERIAN</span>
          </div>

          {/* contact */}
          <div>
            <ColumnTitle>Contact us</ColumnTitle>
            <ul className="footer-list">
              <ContactRow icon={<PhoneIcon />} label="Facilities helpdesk">
                <a href={`tel:${PHONE_TEL}`} className="footer-link-strong">{PHONE_DISPLAY}</a>
              </ContactRow>
              <ContactRow icon={<MailIcon />} label="Email">
                <a href={`mailto:${EMAIL}`} className="footer-link-strong">facilities.management<wbr />@orangeislandng.com</a>
              </ContactRow>
              <ContactRow icon={<PinIcon />} label="Address">
                <span style={{ color: '#D6DFE5' }}>Oba Ademola Elegushi Boulevard, Lagoon District, Freedom Way, Lekki Phase 1, Lagos</span>
              </ContactRow>
            </ul>
          </div>

          {/* links */}
          <div>
            <ColumnTitle>The island</ColumnTitle>
            <ul className="footer-list footer-nav">
              <li><Link href="/about">Who we are</Link></li>
              <li><Link href="/utilities">Utilities &amp; infrastructure</Link></li>
              <li><Link href="/building">Building on the island</Link></li>
              <li><Link href="/approval-process">Approval process</Link></li>
              <li><Link href="/blog">News &amp; media</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* social */}
          <div>
            <ColumnTitle>Follow us</ColumnTitle>
            <ul className="footer-list">
              <ContactRow icon={<InstagramIcon />} label="Instagram">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="footer-link-strong">{INSTAGRAM_HANDLE}</a>
              </ContactRow>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Orange Island Development Company. All rights reserved.</span>
          <span style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <a href="#">Terms &amp; Conditions</a>
            <a href="#">Privacy Policy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
