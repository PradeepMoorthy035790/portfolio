'use client';

import { motion } from 'framer-motion';
import { HiExternalLink, HiCode } from 'react-icons/hi';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Olist E-Commerce Analytics',
      subtitle: '10-Phase Business Analytics Platform',
      description:
        'Comprehensive analytics platform for Brazilian e-commerce analyzing 1.5M+ records across 9 datasets. Will build CLV engine, cohort analysis, product intelligence, and revenue forecasting models. Expected to identify $5M+ impact opportunity through data-driven optimization.',
      keyMetrics: ['1.5M+ Records', '99K+ Customers', '$5M+ Potential'],
      tech: ['Python', 'Pandas', 'Scikit-learn', 'Statsmodels', 'Matplotlib'],
      status: 'In Progress (Phase 3/10)',
      highlights: [
        'Identify customers in critical churn risk and develop retention strategies',
        'Pinpoint At-Risk VIPs with high recovery potential for targeted interventions',
        'Detect revenue seasonality patterns to optimize inventory and forecasting',
      ],
    },
    {
      id: 2,
      title: 'Telco Customer Churn Prediction',
      subtitle: 'Machine Learning Model for Telecom Industry',
      description:
        'Built XGBoost churn prediction model on 7,043 telecom customers achieving 0.87 accuracy. Revealed contract type as primary retention driver: month-to-month contracts churn at 43% vs. 3% for two-year contracts.',
      keyMetrics: ['0.87 Accuracy', '7,043 Customers', '43% vs 3% Churn'],
      tech: ['XGBoost', 'SHAP', 'Scikit-learn', 'Pandas', 'Python'],
      github: 'https://github.com/PradeepMoorthy035790/telco-customer-churn',
      status: 'Complete',
      highlights: [
        'Handled heavily skewed dataset (73% non-churn, 27% churn)',
        'Applied SHAP for model explainability and business insights',
        'Converted model output into clear retention strategies',
      ],
    },
    {
      id: 3,
      title: 'Information Retrieval System',
      subtitle: 'Advanced Search Algorithms for Financial Data',
      description:
        'Built and compared 4 retrieval methods (BM25 Default, BM25 Tuned, Semantic Search, Hybrid) on 32,668 financial news documents. BM25 Default achieved 0.988 MAP, 626% better than semantic search.',
      keyMetrics: ['0.988 MAP', '99% Precision@10', '32.6K+ Documents'],
      tech: ['Python', 'Information Retrieval', 'NLP', 'XGBoost', 'Scikit-learn'],
      github: 'https://github.com/PradeepMoorthy035790/business-IR-project',
      status: 'Complete',
      highlights: [
        'Implemented 4 distinct retrieval algorithms',
        'Evaluated on 10 financial queries with 200 relevance judgments',
        'Generated comprehensive performance metrics (P@10, MAP, nDCG@10)',
      ],
    },
    {
      id: 4,
      title: 'Superstore Sales Dashboard',
      subtitle: 'Sales & Profit Analysis with Interactive BI',
      description:
        'Comprehensive Power BI dashboard analyzing sales data from a fictional Superstore. Visualized key performance indicators, sales trends, product performance, and customer segments with interactive filters for real-time insights.',
      keyMetrics: ['Multiple KPIs', 'Regional Analysis', 'Product Intelligence'],
      tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
      github: 'https://github.com/PradeepMoorthy035790/powerbi-sales-dashboard',
      status: 'Complete',
      highlights: [
        'Sales and profit analysis by region and category',
        'Top-performing products and customer segment analysis',
        'Monthly trends and discount impact visualization',
      ],
    },
    {
      id: 5,
      title: 'HR Attrition Dashboard',
      subtitle: 'Interactive Business Intelligence Analysis',
      description:
        'Designed 3 executive Power BI dashboards analyzing 1,470 employee records across 35 dimensions. Identified employees earning under $4K/month in R&D/Sales within first 2 years as highest-risk cohort.',
      keyMetrics: ['1,470 Records', '35 Dimensions', '3 Dashboards'],
      tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
      github: 'https://github.com/PradeepMoorthy035790/HR-attrition-dashboard',
      status: 'Complete',
      highlights: [
        'Built dynamic DAX measures and cross-filtering slicers',
        'Enabled self-service analytics for non-technical stakeholders',
        'Identified key retention drivers by department and compensation',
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
          Real-world projects showcasing data science, analytics, and machine learning expertise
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
