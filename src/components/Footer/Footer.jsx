import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../Logo';

const footerLinks = {
  Company: [
    { label: 'Features', path: '/' },
    { label: 'Pricing', path: '/' },
    { label: 'Affiliate Program', path: '/' },
    { label: 'Press Kit', path: '/' },
  ],
  Support: [
    { label: 'Account', path: '/' },
    { label: 'Help', path: '/' },
    { label: 'Contact Us', path: '/' },
    { label: 'Customer Support', path: '/' },
  ],
  Legals: [
    { label: 'Terms & Conditions', path: '/' },
    { label: 'Privacy Policy', path: '/' },
    { label: 'Licensing', path: '/' },
  ],
};

function Footer() {
  return (
    <footer className="bg-gray-400 border-t border-black py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap -mx-6">
          {/* Logo and copyright */}
          <div className="w-full md:w-1/2 lg:w-5/12 px-6 mb-8 md:mb-0">
            <div className="flex flex-col h-full justify-between">
              <Logo width="100px" />
              <p className="mt-4 text-sm text-gray-600">
                &copy; 2023 DevUI. All Rights Reserved.
              </p>
            </div>
          </div>

          {/* Footer links */}
          {Object.entries(footerLinks).map(([section, links], index) => (
            <div
              key={section}
              className={`w-full md:w-1/2 lg:w-${index === 2 ? '3' : '2'}/12 px-6 mb-8 md:mb-0`}
            >
              <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-4">
                {section}
              </h3>
              <ul>
                {links.map((link) => (
                  <li key={link.label} className="mb-2">
                    <Link
                      to={link.path}
                      className="text-base font-medium text-gray-900 hover:text-gray-700 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
