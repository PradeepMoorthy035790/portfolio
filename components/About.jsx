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
            I'm a <span className="font-semibold text-blue-600 dark:text-blue-400">Healthcare Business Analyst</span> with a Master's degree in Data Science & Analytics from Florida Atlantic University and a foundation in Bioinformatics. I translate complex healthcare and genomic datasets into actionable operational strategies that drive measurable business impact.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            My expertise spans <span className="font-semibold text-blue-600 dark:text-blue-400">predictive modeling, automated ETL pipelines, business intelligence dashboards, and statistical analysis</span>. I combine clinical acumen with technical precision to solve real-world healthcare challenges—from improving patient outcomes to optimizing operational workflows and enforcing regulatory compliance.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            I'm passionate about <span className="font-semibold text-blue-600 dark:text-blue-400">discovering patterns within healthcare data</span> that drive precision interventions and inform strategic decisions. Whether analyzing patient cohorts, building risk-stratification models, or designing resource-efficiency frameworks, I focus on human-centered analysis that improves lives.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            With hands-on experience in <span className="font-semibold text-blue-600 dark:text-blue-400">Python, SQL, Power BI, XGBoost, and healthcare systems (Banner, OnBase)</span>, I build data solutions that translate clinical complexity into actionable business strategy.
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
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Data-Driven Solutions</p>
            <p className="text-gray-600 dark:text-gray-400">Turning Data into Business Strategy</p>
          </div>

          <div className="p-6 glass rounded-lg hover:shadow-lg transition">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Python | SQL | Power BI</p>
            <p className="text-gray-600 dark:text-gray-400">Core Technical Stack</p>
          </div>

          <div className="p-6 glass rounded-lg hover:shadow-lg transition">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Predictive Analytics</p>
            <p className="text-gray-600 dark:text-gray-400">Forecasting & Pattern Recognition</p>
          </div>

          <div className="p-6 glass rounded-lg hover:shadow-lg transition">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Business Intelligence</p>
            <p className="text-gray-600 dark:text-gray-400">Interactive Reporting & KPIs</p>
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
