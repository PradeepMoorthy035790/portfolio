'use client';

import { motion } from 'framer-motion';
import {
  SiPython,
  SiR,
  SiLinux,
  SiScikitlearn,
} from 'react-icons/si';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Programming & Technical Skills',
      skills: [
        { name: 'Python', icon: SiPython, color: '#3776ab' },
        { name: 'R', icon: SiR, color: '#276dc3' },
        { name: 'SQL', icon: null, color: '#336791' },
        { name: 'Linux', icon: SiLinux, color: '#FCC624' },
      ],
    },
    {
      category: 'Data Engineering & Processing',
      skills: [
        { name: 'ETL Pipelines', icon: null, color: '#0EA5E9' },
        { name: 'Data Preprocessing', icon: null, color: '#0EA5E9' },
        { name: 'Statistical Analysis', icon: null, color: '#0EA5E9' },
        { name: 'NumPy & Pandas', icon: null, color: '#0EA5E9' },
        { name: 'SMOTE & KNN', icon: null, color: '#0EA5E9' },
        { name: 'Data Quality Auditing', icon: null, color: '#0EA5E9' },
      ],
    },
    {
      category: 'Machine Learning & AI',
      skills: [
        { name: 'Scikit-learn', icon: SiScikitlearn, color: '#f7931e' },
        { name: 'XGBoost', icon: null, color: '#1890ff' },
        { name: 'Feature Engineering', icon: null, color: '#6366f1' },
        { name: 'SHAP (Explainability)', icon: null, color: '#6366f1' },
        { name: 'Deep Learning (CNN/VGG)', icon: null, color: '#6366f1' },
        { name: 'Survival Analysis', icon: null, color: '#6366f1' },
      ],
    },
    {
      category: 'Visualization, BI & Healthcare Systems',
      skills: [
        { name: 'Power BI (DAX/Power Query)', icon: null, color: '#F2CC8F' },
        { name: 'Tableau', icon: null, color: '#E74E1F' },
        { name: 'Matplotlib & Seaborn', icon: null, color: '#11557C' },
        { name: 'Excel (Advanced)', icon: null, color: '#217346' },
        { name: 'Banner (Healthcare ERP)', icon: null, color: '#FF6B6B' },
        { name: 'OnBase (ECM System)', icon: null, color: '#4D96FF' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 px-4 bg-gray-50 dark:bg-secondary">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900 dark:text-white"
        >
          Technical Skills
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center text-gray-600 dark:text-gray-400 mb-16 text-lg"
        >
          Healthcare-focused technical expertise spanning predictive modeling, data engineering, and clinical systems
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="space-y-12"
        >
          {skillCategories.map((category, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {category.category}
                </h3>
              </div>

              {/* Horizontal Scrolling Skills */}
              <div className="overflow-x-auto pb-4 -mx-4 px-4">
                <div className="flex gap-4 min-w-min">
                  {category.skills.map((skill, skillIdx) => {
                    const IconComponent = skill.icon;
                    return (
                      <motion.div
                        key={skillIdx}
                        whileHover={{ scale: 1.1, y: -8 }}
                        whileTap={{ scale: 0.95 }}
                        className="skill-badge flex flex-col items-center gap-3 p-4 glass rounded-lg border border-gray-200 dark:border-gray-700 min-w-max hover:shadow-lg transition"
                      >
                        {IconComponent ? (
                          <IconComponent
                            size={40}
                            style={{ color: skill.color }}
                          />
                        ) : (
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                            style={{ backgroundColor: skill.color }}
                          >
                            {skill.name.charAt(0)}
                          </div>
                        )}
                        <span className="text-sm font-semibold text-gray-900 dark:text-white text-center">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Core Competencies */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 pt-12 border-t border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Core Competencies
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Risk Stratification',
                desc: 'Building models to identify high-risk patient cohorts for targeted interventions',
              },
              {
                title: 'Clinical Analytics',
                desc: 'Translating healthcare datasets into operational and clinical improvements',
              },
              {
                title: 'Automated ETL',
                desc: 'Engineering enterprise data pipelines that consolidate disparate systems',
              },
              {
                title: 'Interactive Dashboards',
                desc: 'Designing real-time Power BI and Tableau solutions for clinical stakeholders',
              },
              {
                title: 'Data Quality & Compliance',
                desc: 'Ensuring regulatory-ready datasets through rigorous auditing and reconciliation',
              },
              {
                title: 'Healthcare Systems',
                desc: 'Experience with Banner ERP, OnBase ECM, and enterprise database systems',
              },
            ].map((competency, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="p-6 glass rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {competency.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400">{competency.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
