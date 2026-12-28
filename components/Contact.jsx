'use client';

import { motion } from 'framer-motion';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

export default function Contact() {
  const contactMethods = [
    {
      icon: HiMail,
      title: 'Email',
      value: 'pradeep035790@gmail.com',
      link: 'mailto:pradeep035790@gmail.com',
    },
    {
      icon: HiLocationMarker,
      title: 'Location',
      value: 'Delray Beach, FL',
      link: '#',
    },
  ];

  const socialLinks = [
    {
      icon: FaLinkedin,
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/pradeepsmoorthy/',
      color: '#0a66c2',
    },
    {
      icon: FaGithub,
      name: 'GitHub',
      url: 'https://github.com/PradeepMoorthy035790',
      color: '#333',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-white dark:bg-primary">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900 dark:text-white"
        >
          Let's Connect
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center text-gray-600 dark:text-gray-400 mb-16 text-lg"
        >
          I'm always open to discussing new projects, data engineering opportunities, or collaborations.
          Feel free to reach out!
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-2xl mx-auto">
          {contactMethods.map((method, idx) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={idx}
                href={method.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="glass p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition text-center group cursor-pointer"
              >
                <div className="flex justify-center mb-4 transform group-hover:scale-110 group-hover:-translate-y-2 transition">
                  <Icon
                    size={40}
                    className="text-blue-600 dark:text-blue-400"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {method.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 break-all">
                  {method.value}
                </p>
              </motion.a>
            );
          })}
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex justify-center gap-8 mb-16"
        >
          {socialLinks.map((social, idx) => {
            const Icon = social.icon;
            return (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
                aria-label={social.name}
              >
                <div className="p-4 rounded-full bg-gray-100 dark:bg-secondary border-2 border-gray-200 dark:border-gray-700 group-hover:border-blue-600 dark:group-hover:border-blue-400 transition">
                  <Icon
                    size={32}
                    style={{ color: social.color }}
                    className="group-hover:scale-110 transition"
                  />
                </div>
                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm font-semibold text-gray-600 dark:text-gray-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition">
                  {social.name}
                </span>
              </a>
            );
          })}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center"
        >
          <a
            href="mailto:pradeep035790@gmail.com"
            className="inline-block px-10 py-4 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-bold text-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition transform hover:scale-105"
          >
            Send Me an Email
          </a>
        </motion.div>
      </div>
    </section>
  );
}
