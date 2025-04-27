
import React from 'react';
import { Mail, Briefcase, Linkedin } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-20 bg-secondary" id="about">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary">
              Anna Martí Estapé
            </h1>
            <p className="text-lg text-gray-600">
              Urban Planning & Sustainability Professional based in Groningen
            </p>
            <div className="flex flex-col space-y-3">
              <a href="mailto:annamaes2002@gmail.com" className="flex items-center space-x-2 text-gray-600 hover:text-primary transition-colors">
                <Mail size={20} />
                <span>annamaes2002@gmail.com</span>
              </a>
              <a href="https://www.linkedin.com/in/anna-marti-estape" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-600 hover:text-primary transition-colors">
                <Briefcase size={20} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
          <div className="relative flex flex-col items-center">
            <img
              src="/lovable-uploads/28f54e67-3f4b-4d6e-9d96-4f540df27d88.png"
              alt="Anna Martí Estapé"
              className="rounded-lg shadow-xl mx-auto max-w-md animate-fade-in"
            />
            <a 
              href="https://www.linkedin.com/in/anna-marti-estape" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-4 flex items-center space-x-2 text-gray-600 hover:text-primary transition-colors"
            >
              <Linkedin size={24} />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
