import React from 'react';
import Link from 'next/link';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  companyName: string;
  contactEmail: string;
  footerLinks?: Array<{ section: string; links: FooterLink[] }>;
}

export const Footer: React.FC<FooterProps> = ({
  companyName,
  contactEmail,
  footerLinks = [],
}) => {
  return (
    <footer className="bg-charcoal text-ivory py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-2">{companyName}</h3>
            <p className="text-gray-400 text-sm">
              Building tomorrow's solutions today.
            </p>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.section}>
              <h4 className="font-display font-semibold text-ivory mb-4">{section.section}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-ivory transition text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-purple my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} {companyName}. All rights reserved.</p>
          <a
            href={`mailto:${contactEmail}`}
            className="hover:text-ivory transition mt-4 md:mt-0"
          >
            {contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
};
