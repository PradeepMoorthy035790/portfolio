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
        'Extracted, cleaned, and consolidated international student application data from multiple enterprise systems using SQL and Python, supporting faster admissions decisions across 500+ applicants',
        'Built a scheduled ETL pipeline in Python (Pandas, SQLAlchemy) replacing a manual 8-hour/week process — cutting report turnaround to under 1 hour with zero data entry errors',
        'Applied logistic regression on 2 years of historical application records, surfacing 3 key predictors of incomplete submissions to prioritize recruitment outreach',
        'Validated and reconciled 500+ application records, identifying and resolving 200+ data discrepancies across multiple systems',
        'Built a Power BI dashboard monitoring onboarding completion rates across 500+ students and 5 key milestones for real-time visibility',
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
                  This role was pivotal in transitioning from data science theory to real-world practice. I gained hands-on experience managing enterprise systems while directly impacting decision-making for 500+ students—cementing my commitment to solving practical problems with data.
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
