import React from 'react';
import { Heart, Mail, Phone, MapPin, Linkedin, ExternalLink } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" }
      ]
    },
    {
      title: "Connect",
      links: [
        { 
          name: "LinkedIn", 
          href: `https://${siteConfig.linkedin}`,
          external: true
        },
        { 
          name: "Email", 
          href: `mailto:${siteConfig.email}`,
          external: true
        }
      ]
    }
  ];

  const scrollToSection = (sectionId) => {
    if (sectionId.startsWith('#')) {
      const element = document.getElementById(sectionId.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-backgroundSecondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-text">
                {siteConfig.name.split(' ').map((word, index) => (
                  <span key={index} className={index === 1 ? 'text-primary' : ''}>
                    {word}
                    {index === 0 && ' '}
                  </span>
                ))}
              </h3>
              <p className="text-textSecondary leading-relaxed max-w-md">
                {siteConfig.role}
              </p>
              <p className="text-textMuted text-sm max-w-md">
                {siteConfig.tagline}
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-textSecondary">
                <Mail className="w-4 h-4 text-primary" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary transition-colors">
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-textSecondary">
                <Phone className="w-4 h-4 text-primary" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-primary transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-textSecondary">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{siteConfig.location}</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index} className="space-y-4">
              <h4 className="font-semibold text-text">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-textSecondary hover:text-primary transition-colors inline-flex items-center gap-1"
                      >
                        {link.name}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <button
                        onClick={() => scrollToSection(link.href)}
                        className="text-textSecondary hover:text-primary transition-colors text-left"
                      >
                        {link.name}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-textMuted text-sm">
            <span>© {currentYear} {siteConfig.name}. Made with</span>
            <Heart className="w-4 h-4 text-red-500" />
            <span>using React & FastAPI</span>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href={`https://${siteConfig.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-backgroundTertiary hover:bg-primary text-textMuted hover:text-background rounded-lg transition-all duration-300 hover:-translate-y-1"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="p-2 bg-backgroundTertiary hover:bg-primary text-textMuted hover:text-background rounded-lg transition-all duration-300 hover:-translate-y-1"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;