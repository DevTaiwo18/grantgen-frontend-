import React from "react";
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()

  const handleNavigation = (path) => {
    navigate(path)
  }

  return (
    <footer className="bg-gray-900 text-white py-12 px-4 mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <button 
              onClick={() => handleNavigation('/')}
              className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-4 hover:scale-105 transition-transform duration-200 text-left"
            >
              GrantGen
            </button>
            <p className="text-gray-400 leading-relaxed mb-4">
              The Operating System for Grant Capital. Streamline your grant management process with AI-powered proposals.
            </p>
            <p className="text-sm text-gray-500">
              Built with ❤️ by{" "}
              <span className="text-orange-400 font-medium">Adeyemi Taiwo</span>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-lg font-semibold mb-4 text-white">Quick Links</h5>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => handleNavigation('/')}
                  className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-sm text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/#features')}
                  className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-sm text-left"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/proposal')}
                  className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-sm text-left"
                >
                  Generate Proposal
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="text-lg font-semibold mb-4 text-white">Get in Touch</h5>
            <div className="space-y-3 text-gray-400 text-sm">
              <p className="leading-relaxed">
                Ready to transform your grant writing process?
              </p>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a 
                  href="mailto:hello@grantgen.com" 
                  className="text-orange-400 hover:text-orange-300 transition-colors duration-200"
                >
                  hello@grantgen.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} GrantGen. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;