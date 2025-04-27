
import React from 'react';
import { Mail, Link } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-20 bg-white" id="contact">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-text-primary">Contact</h2>
        <div className="max-w-2xl mx-auto text-center space-y-8 animate-fade-in">
          <p className="text-lg text-gray-600">
            I'm currently based in Groningen, Netherlands. Feel free to reach out for collaborations or opportunities!
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a
              href="mailto:annamaes2002@gmail.com"
              className="flex items-center justify-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-accent transition-colors"
            >
              <Mail size={20} />
              <span>Email Me</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 bg-secondary text-text-primary px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Link size={20} />
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
