import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const currentYear = new Date().getFullYear();

const socialLinks = [
  { icon: Github, href: 'https://github.com/N0THINKK', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/renaldyizza', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:renaldyyizza@gmail.com', label: 'Email' },
];

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#hero" className="text-2xl font-bold text-gradient mb-4 block">
              Renaldy.
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Informatics Engineering student passionate about mobile development, 
              backend, and frontend engineering.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 hover:bg-indigo-500/10 transition-all duration-300"
                  aria-label={link.label}
                >
                  <link.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slate-400 hover:text-indigo-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:renaldyyizza@gmail.com"
                  className="text-slate-400 hover:text-indigo-400 transition-colors text-sm flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  renaldyyizza@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+6281218667906"
                  className="text-slate-400 hover:text-indigo-400 transition-colors text-sm"
                >
                  +62 812-1866-7906
                </a>
              </li>
              <li className="text-slate-400 text-sm">
                Surabaya, East Java, Indonesia
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © {currentYear} Renaldy Saputra. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Built with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
