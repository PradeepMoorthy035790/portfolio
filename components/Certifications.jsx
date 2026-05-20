'use client';

function Certifications() {
  const certificates = [
    {
      id: 1,
      title: 'The Deadline Effect',
      subtitle: 'Mastering Time Management',
      icon: '⏰',
      color: 'from-orange-400 to-orange-600',
    },
    {
      id: 2,
      title: 'Problem Solving',
      subtitle: 'Basic Certificate',
      icon: '🧩',
      color: 'from-purple-400 to-purple-600',
    },
    {
      id: 3,
      title: 'Python Fundamentals',
      subtitle: 'Basic Certificate',
      icon: '🐍',
      color: 'from-blue-400 to-blue-600',
    },
    {
      id: 4,
      title: 'Google Data Analytics',
      subtitle: 'Coursera Professional Certificate',
      icon: '📊',
      color: 'from-red-400 to-red-600',
    },
  ];

  const handleCertClick = () => {
    window.open(
      'https://www.linkedin.com/in/pradeepsmoorthy/details/certifications/',
      '_blank'
    );
  };

  return (
    <section id="certifications" className="py-20 px-4 bg-white dark:bg-primary">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900 dark:text-white">
          Certifications & Credentials
        </h2>

        <p className="text-center text-gray-600 dark:text-gray-400 mb-16 text-lg">
          Professional certifications and credentials demonstrating expertise
        </p>

        <div className="relative mb-12">
          <div className="mb-4 text-center text-sm text-gray-500 dark:text-gray-400">
            Scroll or swipe →
          </div>

          <div className="overflow-x-auto pb-4 -mx-4 px-4 scroll-smooth">
            <div className="flex gap-6 min-w-min">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  onClick={handleCertClick}
                  className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 min-w-max w-80 cursor-pointer hover:shadow-xl transition"
                >
                  <div
                    className={`bg-gradient-to-br ${cert.color} p-8 text-white relative overflow-hidden`}
                  >
                    <div className="absolute top-0 right-0 opacity-20 text-6xl">
                      {cert.icon}
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">🏆</span>
                        <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">
                          Certified
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-1">{cert.title}</h3>
                      <p className="text-white/80 text-sm">{cert.subtitle}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Click to verify on LinkedIn
                      </p>
                      <span className="text-blue-600 dark:text-blue-400">↗</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute right-0 top-0 bottom-4 w-8 bg-gradient-to-l from-white dark:from-primary to-transparent pointer-events-none" />
        </div>

        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            View all certifications and professional credentials
          </p>
          <button
            onClick={handleCertClick}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
          >
            🏆
            View on LinkedIn
            ↗
          </button>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
