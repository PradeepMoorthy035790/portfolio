import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Pradeep Sathiamoorthy | Data Engineer',
  description:
    'Data engineer who builds reliable data pipelines and moves business data to modern platforms.',
  keywords: ['Data Engineering', 'Databricks', 'PySpark', 'SQL', 'Python', 'Power BI'],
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
