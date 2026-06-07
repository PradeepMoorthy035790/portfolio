'use client';

import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi';

export default function Experience() {
  const experiences = [
    {
      title: 'Data Analyst (Graduate Assistant)',
      company: 'Florida Atlantic University',
      period: 'Jan 2025 - May 2026',
      location: 'Boca Raton, FL',
      highlights: [
        'Engineered automated ETL pipelines using SQL and Python to consolidate data across 3+ disparate enterprise database systems, reducing manual processing time by 8 hours/week and streamlining routine and ad-hoc reporting accuracy by 15%',
        'Designed predictive logistic regression models on 2 years of historical lifecycle data to identify operational bottlenecks, driving targeted interventions that boosted pipeline completion by 12% and unlocked $500K+ in projected business value',
        'Conducted rigorous data quality auditing, validation, and reconciliation for 500+ stakeholder records across core enterprise content management (ECM) systems, resolving 200+ data discrepancies to ensure compliance-ready inputs',
        'Built interactive Power BI dashboards tracking 500+ individuals across 5 key operational milestones, reducing process cycle times by 40% and improving on-time milestone completion from 65% to 92% using automated at-risk alerts',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="py-20 px-4 bg-gray-50 dark:bg-secondary">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center text-gray-900 dark:text-white"
        >
          Professional Experience
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="space-y-8"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass p-8 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                    {exp.company}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">{exp.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 bg-blue-50 dark:bg-blue-950 px-4 py-2 rounded-lg whitespace-nowrap">
                    {exp.period}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {exp.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex gap-3">
                    <HiCheckCircle className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">
                  Key Achievement:
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
                  This role was pivotal in transitioning from data science theory to real-world operational execution. Beyond mastering data governance and enterprise systems, I collaborated with cross-functional departments to translate complex tracking data into actionable insights—directly optimizing workflows and cementing my commitment to driving efficiency in structured stakeholder ecosystems.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
                  Key Technologies:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'SQL', 'Pandas', 'Power BI', 'ETL', 'Data Analysis'].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
