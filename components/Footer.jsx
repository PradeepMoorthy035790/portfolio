'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-12 mb-12 pb-12 border-b border-gray-700"
        >
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Pradeep Sathiamoorthy
            </h3>
            <p className="text-gray-400">
              Data Scientist | Business Analyst | Problem Solver
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById('about')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-blue-400 transition"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById('projects')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-blue-400 transition"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById('skills')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-blue-400 transition"
                >
                  Skills
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-gray-400 mb-2">
              📧{' '}
              <a
                href="mailto:pradeep035790@gmail.com"
                className="hover:text-blue-400 transition"
              >
                pradeep035790@gmail.com
              </a>
            </p>
            <p className="text-gray-400">📍 Boca Raton, FL</p>
          </div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center text-gray-400"
        >
          <p>
            © {currentYear} Pradeep Sathiamoorthy. All rights reserved. Crafted
            with{' '}
            <span className="text-red-500">❤️</span> using React & Next.js
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
