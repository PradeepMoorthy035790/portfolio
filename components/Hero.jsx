'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { HiArrowDown } from 'react-icons/hi';

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4 bg-gradient-to-b from-white to-gray-50 dark:from-primary dark:to-secondary">
      <div className="w-full max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left md:text-left"
          >
            <motion.h1
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900 dark:text-white"
            >
              Pradeep Sathiamoorthy
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4"
            >
              Healthcare Business Analyst
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg md:text-lg text-gray-500 dark:text-gray-400 mb-8"
            >
              I bridge bioinformatics and data science to transform healthcare datasets into operational strategies.
              Specializing in predictive modeling, automated ETL pipelines, and interactive dashboards that optimize
              clinical workflows and drive measurable business outcomes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex gap-4 flex-wrap"
            >
              <button
                onClick={scrollToProjects}
                className="px-8 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition transform hover:scale-105"
              >
                View My Work
              </button>
              <a
                href="#contact"
                className="px-8 py-3 border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-950 transition"
              >
                Get in Touch
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column - Headshot */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative w-80 h-96 md:w-72 md:h-80">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 opacity-20 blur-3xl"></div>
              <Image
                src="/headshot.png"
                alt="Pradeep Sathiamoorthy"
                fill
                className="w-full h-full object-cover rounded-2xl border-4 border-blue-500/20 dark:border-blue-400/20 shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-16 flex justify-center"
        >
          <HiArrowDown className="text-2xl text-blue-600 dark:text-blue-400" />
        </motion.div>
      </div>
    </section>
  );
}
