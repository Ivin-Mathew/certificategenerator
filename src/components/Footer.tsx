import React from 'react';
import { Github, Linkedin, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  const year = new Date;
  return (
    <footer className="bg-gray-800 border-t border-gray-700 text-white py-6 px-8 mt-16">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <p className="text-gray-300">
            © {`${year.getFullYear()} `}
            <span className="font-semibold">Ivin Mathew Kurian</span>. All rights
            reserved.
          </p>
        </div>
        <div className="flex space-x-6">
          <a
            href="https://github.com/Ivin-Mathew"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/ivin-mk/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="https://ivin-mathew.is-a.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
            aria-label="Website"
          >
            <Globe className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
