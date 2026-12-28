'use client';

import { motion } from 'framer-motion';
import { HiExternalLink, HiCode } from 'react-icons/hi';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Marketing Funnel Pipeline',
      subtitle: 'Which marketing channels bring visitors who buy?',
      description:
        "A Databricks pipeline that turns raw visits from Google's public online store data into daily channel and funnel totals. It loads the events, cleans them, groups them into visits, and checks the results before anyone uses them. Channel means how a visitor was first acquired, and the data has no ad spend.",
      keyMetrics: ['98,897 Events', '2 Days of Data', '6 Quality Checks'],
      tech: ['Databricks', 'PySpark', 'SQL', 'Auto Loader', 'Delta Lake', 'BigQuery API', 'pytest'],
      github: 'https://github.com/PradeepMoorthy035790/marketing-pipeline',
      status: 'Complete',
      highlights: [
        'Referral traffic converted best on Black Friday 2020, at 3.55%',
        'Days that are already loaded are skipped, so the pipeline can be run again safely',
        'Quality checks stop the run when the data is wrong',
      ],
    },
    {
      id: 2,
      title: 'CHF 30-Day Readmission Risk Prediction',
      subtitle: 'Which heart failure patients need extra care?',
      description:
        'A model that flags heart failure patients at risk of returning to the hospital within 30 days. It also estimates which patient groups benefit most from extra care, so that limited staff time can go where it helps most.',
      keyMetrics: ['2,500 Patients', '30-Day Risk', '2-3x Projected Gain'],
      tech: ['Python', 'XGBoost', 'Scikit-learn', 'Survival Analysis', 'SHAP', 'Causal Inference'],
      status: 'Complete',
      highlights: [
        'Groups patients by risk and by how much they are likely to benefit from care',
        'Explains which factors drive each risk score',
        'Projects a 2-3x gain in return on care management',
      ],
    },
    {
      id: 3,
      title: 'Customer Churn Prediction',
      subtitle: 'Which telecom customers are likely to leave, and why?',
      description:
        'A model that predicts which customers are likely to leave a telecom company and explains the main reasons, built on a public dataset. About 27% of the customers had left, so I balanced the training data to help the model learn from them.',
      keyMetrics: ['7,043 Customers', '0.87 AUC', '27% Churned'],
      tech: ['Python', 'XGBoost', 'SHAP', 'SMOTE', 'Scikit-learn', 'Pandas'],
      github: 'https://github.com/PradeepMoorthy035790/telco-customer-churn',
      status: 'Complete',
      highlights: [
        'Month-to-month customers left far more often than those on two-year contracts (43% against 3%)',
        'New customers with fiber internet and monthly contracts were the highest-risk group',
        'SHAP shows the reasons behind each prediction',
      ],
    },
    {
      id: 4,
      title: 'Attrition Analytics',
      subtitle: 'Which employees are most likely to leave?',
      description:
        'Three Power BI dashboards showing attrition by department, pay, and tenure, built on a public IBM HR dataset. Filters let people explore the data without asking an analyst.',
      keyMetrics: ['1,470 Records', '35 Dimensions', '3 Dashboards'],
      tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
      github: 'https://github.com/PradeepMoorthy035790/HR-attrition-dashboard',
      status: 'Complete',
      highlights: [
        'Highest risk: R&D and Sales staff earning under $4K a month in their first 2 years',
        'Custom DAX measures and cross-filtering between charts',
      ],
    },
    {
      id: 5,
      title: 'Sales Dashboard',
      subtitle: 'How are sales doing by region and category?',
      description:
        'A Power BI dashboard on sample sales data, with key totals, trends, and filters by region, category, and customer segment.',
      keyMetrics: ['Regional Analysis', 'Sales Trends', 'Segments'],
      tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
      github: 'https://github.com/PradeepMoorthy035790/powerbi-sales-dashboard',
      status: 'Complete',
      highlights: [
        'Sales and performance by region and category',
        'Filters that let people answer their own questions',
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
          Data pipelines, predictive models, and dashboards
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
                    Highlights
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
                {project.github && (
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
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
