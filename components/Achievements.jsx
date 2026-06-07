'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiChevronDown } from 'react-icons/hi';

export default function Achievements() {
  const [expanded, setExpanded] = useState(null);

  const achievements = [
    {
      id: 1,
      title: 'Academic Excellence Award',
      summary: 'Achieved 4.0 GPA across all graduate coursework',
      description:
        'Maintained straight A\'s throughout my Master\'s degree program at Florida Atlantic University, demonstrating exceptional commitment to academic excellence and mastery of complex data science concepts.',
      icon: '🏆',
      color: 'from-yellow-400 to-orange-600',
    },
    {
      id: 2,
      title: 'Motivational Speaker',
      summary: 'Delivered graduation address to 400+ FAU graduates',
      description:
        'Selected to deliver a motivational graduation speech at Florida Atlantic University, inspiring over 400 graduates with a message of hope, perseverance, and determination. This moment marked a significant achievement in my journey—recognized on LinkedIn with 21K+ impressions.',
      link: 'https://www.linkedin.com/posts/pradeepsmoorthy_fau-graduation-growth-ugcPost-7462583489008340992-21OG/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADYgiaIBS-vRGZrL7TSQlOHDO2I1oQcm8fM',
      icon: '🎤',
      color: 'from-purple-400 to-pink-600',
    },
    {
      id: 3,
      title: 'International Student Ambassador',
      summary: 'Selected as 1 of 6 for international marketing campaign',
      description:
        'Chosen as one of only 6 students globally to represent Florida Atlantic University and Study Group in professional marketing interviews for international student recruitment. Received professional photo shoots, Letter of Recommendation, and Certificate of Appreciation. Featured in global recruitment campaign reaching international audiences.',
      link: 'https://www.linkedin.com/posts/pradeepsmoorthy_certificate-of-participation-ugcPost-7453538059129815040-buCE/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADYgiaIBS-vRGZrL7TSQlOHDO2I1oQcm8fM',
      icon: '🌟',
      color: 'from-blue-400 to-cyan-600',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="achievements" className="py-20 px-4 bg-gray-50 dark:bg-secondary">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900 dark:text-white"
        >
          Achievements & Recognition
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center text-gray-600 dark:text-gray-400 mb-16 text-lg"
        >
          Milestones that reflect commitment to excellence and leadership
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="space-y-6"
        >
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.id}
              variants={itemVariants}
              onClick={() =>
                setExpanded(expanded === achievement.id ? null : achievement.id)
              }
              className="cursor-pointer"
            >
              <div
                className={`glass rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 transition-all duration-300 ${
                  expanded === achievement.id ? 'shadow-lg' : 'hover:shadow-md'
                }`}
              >
                {/* Header */}
                <div
                  className={`bg-gradient-to-r ${achievement.color} p-6 text-white`}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl flex-shrink-0">
                      {achievement.icon}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-white/90 font-medium">
                        {achievement.summary}
                      </p>
                    </div>
                    <motion.div
                      animate={{
                        rotate: expanded === achievement.id ? 180 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 mt-1"
                    >
                      <HiChevronDown size={24} className="text-white" />
                    </motion.div>
                  </div>
                </div>

                {/* Expandable Content */}
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={
                    expanded === achievement.id
                      ? { height: 'auto', opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 bg-white dark:bg-primary border-t border-gray-200 dark:border-gray-700">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      {achievement.description}
                    </p>
                    {achievement.link && (
                      <a
                        href={achievement.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:opacity-80 transition text-sm"
                      >
                        View on LinkedIn ↗
                      </a>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 p-6 glass rounded-lg border border-gray-200 dark:border-gray-700 text-center"
        >
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            These achievements reflect my dedication to continuous learning, leadership, and making a meaningful impact in everything I do.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
