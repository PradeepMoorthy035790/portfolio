'use client';

import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi';

export default function Experience() {
  const experiences = [
    {
      title: 'Data Engineer',
      company: 'Royal Caribbean Cruises Ltd. (contract through Kforce)',
      period: 'Sep 2026 - Present',
      location: 'Miami, FL',
      summary:
        'I help move marketing and customer data from older systems to Databricks, so that teams can report from one trusted place.',
      highlights: [
        'Building tables: I built core marketing tables in development. Each load adds or updates only the records that changed, and I compare the results with the original data in testing.',
        'Planning the move: I reviewed marketing and CRM tables column by column, then recommended whether to reuse, extend, build, fix, or retire each one.',
        'Replacing older reports: I built a customer view, now in development, to help reports move off Oracle.',
        'Fixing data at the source: I found inconsistent codes in customer contact data, raised them with the data owner, and verified the fix.',
        'Removing duplicates: I checked guest purchase data for a table in development, found duplicate records, and set a rule to remove them.',
        'Helping the contact center: I developed and tested an update that adds ship, sail date, and recent trips to customer profiles.',
      ],
      tech: ['Databricks', 'Delta Lake', 'PySpark', 'SQL', 'Python', 'Git'],
    },
    {
      title: 'Data Analyst (Graduate Assistant)',
      company: 'Florida Atlantic University',
      period: 'Jan 2025 - May 2026',
      location: 'Boca Raton, FL',
      summary:
        'I turned records from several university systems into reports and dashboards that staff used to keep work on track.',
      highlights: [
        'Automated reporting across 3+ systems with SQL and Python, saving 8 hours a week and raising accuracy by 15%.',
        'Used 2 years of data and logistic regression to find bottlenecks, helping raise pipeline completion by 12% with $500K+ in projected value.',
        'Audited 500+ records and resolved 200+ discrepancies before reporting.',
        'Built Power BI dashboards tracking 500+ people across 5 milestones, with alerts for those falling behind. On-time completion rose from 65% to 92%.',
      ],
      tech: ['Python', 'SQL', 'Pandas', 'Power BI', 'OnBase', 'Banner'],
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

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                {exp.summary}
              </p>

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

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
                  Key Technologies:
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map(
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
