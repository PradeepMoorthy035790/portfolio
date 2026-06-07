'use client';

import { motion } from 'framer-motion';
import { HiExternalLink, HiCode } from 'react-icons/hi';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'CHF 30-Day Readmission Risk Prediction',
      subtitle: 'Clinical Risk Stratification & Intervention Framework',
      description:
        'Developed an operational risk-stratification model for 2,500 congestive heart failure (CHF) patients using Python, XGBoost, and survival analysis. Model isolates 34% variance in 30-day readmissions to protect hospital systems from federal HRRP financial penalties. Optimized clinical resource allocation through treatment effect heterogeneity analysis, shifting from population-average interventions to precision targeting.',
      keyMetrics: ['2,500+ Patients', '34% Variance Explained', '2-3x ROI Improvement'],
      tech: ['Python', 'XGBoost', 'Scikit-learn', 'Survival Analysis', 'SHAP'],
      status: 'Ongoing',
      highlights: [
        'Identified treatment effect heterogeneity across patient subgroups for precision targeting',
        'Designed dual-axis resource-efficiency framework to triage patients into operational tiers',
        'Improved hospital clinical staffing utilization efficiency by 40%',
      ],
    },
    {
      id: 2,
      title: 'Churn Prediction',
      subtitle: 'Machine Learning Model for Operational Forecasting',
      description:
        'Built XGBoost churn prediction model on 7,043 outpatient scheduling records to forecast missed appointment likelihood and optimize clinic efficiency. Model compensated for class imbalance (73% completed, 27% no-show) using SMOTE, delivering high minority class recall for proactive double-booking of high-risk slots.',
      keyMetrics: ['0.87 Accuracy', '7,043 Records', '27% Minority Class'],
      tech: ['XGBoost', 'SHAP', 'Scikit-learn', 'Pandas', 'Python'],
      github: 'https://github.com/PradeepMoorthy035790/churn-prediction',
      status: 'Complete',
      highlights: [
        'Applied SMOTE to handle class imbalance and maximize minority class recall',
        'Used SHAP to identify operational factors driving missed appointments',
        'Provided actionable insights to minimize unutilized clinic capacity',
      ],
    },
    {
      id: 3,
      title: 'Sales Dashboard',
      subtitle: 'Interactive Business Intelligence & Performance Analysis',
      description:
        'Comprehensive Power BI dashboard analyzing sales data with real-time performance tracking. Visualized key performance indicators, sales trends, regional performance, and segment analysis with interactive filters for stakeholder insights.',
      keyMetrics: ['Multiple KPIs', 'Regional Analysis', 'Trend Forecasting'],
      tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
      github: 'https://github.com/PradeepMoorthy035790/powerbi-sales-dashboard',
      status: 'Complete',
      highlights: [
        'Sales and performance analysis by region and category',
        'Interactive dashboards enabling self-service analytics',
        'Trend visualization and performance metrics',
      ],
    },
    {
      id: 4,
      title: 'Attrition Dashboard',
      subtitle: 'Executive BI for Workforce Analytics & Risk Identification',
      description:
        'Designed 3 executive Power BI dashboards analyzing 1,470 employee records across 35 dimensions to identify workforce attrition risk. Built dynamic DAX measures enabling non-technical stakeholders to self-serve custom analytics and identify retention drivers.',
      keyMetrics: ['1,470 Records', '35 Dimensions', '3 Dashboards'],
      tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
      github: 'https://github.com/PradeepMoorthy035790/attrition-dashboard',
      status: 'Complete',
      highlights: [
        'Identified high-risk attrition cohorts using predictive analysis',
        'Built dynamic DAX measures and cross-filtering analytics',
        'Enabled self-service insights reducing ad-hoc analyst requests by 40%',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 bg-white dark:bg-primary">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900 dark:text-white"
        >
          Featured Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center text-gray-600 dark:text-gray-400 mb-16 text-lg"
        >
          Healthcare analytics projects showcasing clinical risk stratification, operational optimization, and predictive modeling
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="project-card glass rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-blue-100">{project.subtitle}</p>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Metrics */}
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Key Metrics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.keyMetrics.map((metric, idx) => (
                      <span
                        key={idx}
                        className="text-sm font-bold text-blue-600 dark:text-blue-400"
                      >
                        {metric}
                        {idx < project.keyMetrics.length - 1 && ' •'}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
                    Key Achievements
                  </p>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-gray-700 dark:text-gray-300 flex gap-2">
                        <span className="text-blue-600 dark:text-blue-400 flex-shrink-0">✓</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mb-6">
                  <span
                    className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                      project.status === 'Complete'
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                        : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* GitHub Link */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:opacity-80 transition"
                >
                  <HiCode size={20} />
                  View on GitHub
                  <HiExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
