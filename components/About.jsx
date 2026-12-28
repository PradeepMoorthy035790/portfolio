'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white dark:bg-primary">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center text-gray-900 dark:text-white"
        >
          About Me
        </motion.h2>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            I'm a <span className="font-semibold text-blue-600 dark:text-blue-400">Data Engineer</span> who builds reliable data pipelines and moves business data to modern platforms. At Royal Caribbean, on contract through Kforce, I help move marketing data to Databricks.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            Much of my work is making sure data can be trusted. I <span className="font-semibold text-blue-600 dark:text-blue-400">compare new tables with the original data, find duplicates and inconsistent codes, and work with data owners</span> to get problems fixed.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            Before that, I was a data analyst at Florida Atlantic University, where I <span className="font-semibold text-blue-600 dark:text-blue-400">automated reporting and built dashboards</span> that helped teams finish work on time.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            I have a Master's in Data Science and Analytics and a bachelor's in Bioinformatics. I also build projects to practice what I learn, from data pipelines to healthcare models.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          <div className="p-6 glass rounded-lg hover:shadow-lg transition">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Data Pipelines</p>
            <p className="text-gray-600 dark:text-gray-400">Loading, cleaning, and organizing business data</p>
          </div>

          <div className="p-6 glass rounded-lg hover:shadow-lg transition">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Databricks | PySpark | SQL</p>
            <p className="text-gray-600 dark:text-gray-400">Main tools, along with Python</p>
          </div>

          <div className="p-6 glass rounded-lg hover:shadow-lg transition">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Data Quality</p>
            <p className="text-gray-600 dark:text-gray-400">Checks that catch bad data before it reaches reports</p>
          </div>

          <div className="p-6 glass rounded-lg hover:shadow-lg transition">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Reporting & Analytics</p>
            <p className="text-gray-600 dark:text-gray-400">Power BI dashboards and predictive models</p>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-16 pt-12 border-t border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Education</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 glass rounded-lg">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Master of Science in Data Science & Analytics
              </h4>
              <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">
                Florida Atlantic University, FL
              </p>
              <p className="text-gray-600 dark:text-gray-400">2024 - 2026 | GPA: 4.0/4.0</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                Academic Excellence Certificate
              </p>
            </div>

            <div className="p-6 glass rounded-lg">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Bachelor of Technology in Bioinformatics
              </h4>
              <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">
                SASTRA University, India
              </p>
              <p className="text-gray-600 dark:text-gray-400">2020 - 2024 | CGPA: 8.29/10</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
