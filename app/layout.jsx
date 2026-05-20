import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Pradeep Sathiamoorthy | Data Scientist',
  description:
    'Data Scientist specializing in predictive modeling, business analytics, and actionable insights from complex data.',
  keywords: ['Data Science', 'Analytics', 'Python', 'Machine Learning', 'Power BI'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-primary text-gray-900 dark:text-white transition-colors">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
