import React from 'react';
import { Github, Linkedin, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-4 px-8">
      <div className="flex justify-between items-center">
        <div>
          <p>Ivin Mathew Kurian</p>
        </div>
        <div className="flex space-x-6">
          <a href="https://github.com/Ivin-Mathew" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://www.linkedin.com/in/ivin-mk/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="https://ivin-mathew.is-a.dev" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
            <Globe className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
