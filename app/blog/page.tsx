'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'

export default function BlogPage() {
  const articles = [
    {
      title: 'نقش هوش مصنوعی در تحول کسب و کارها',
      excerpt: 'چگونه هوش مصنوعی می‌تواند فرآیندهای کسب و کار شما را متحول کند و بهره‌وری را افزایش دهد',
      date: '۱۴۰۳/۰۸/۱۵',
      category: 'هوش مصنوعی',
      image: '🤖',
    },
    {
      title: 'اتوماسیون هوشمند: آینده کسب و کارها',
      excerpt: 'بررسی مزایا و چالش‌های پیاده‌سازی اتوماسیون هوشمند در سازمان‌ها',
      date: '۱۴۰۳/۰۸/۱۰',
      category: 'اتوماسیون',
      image: '⚙️',
    },
    {
      title: 'کاهش هزینه‌های عملیاتی با هوش مصنوعی',
      excerpt: 'راهکارهای عملی برای شناسایی و کاهش هزینه‌های غیرضروری با استفاده از AI',
      date: '۱۴۰۳/۰۸/۰۵',
      category: 'مدیریت هزینه',
      image: '💰',
    },
    {
      title: 'چت‌بات‌های هوشمند و خدمات مشتریان',
      excerpt: 'چگونه چت‌بات‌های هوشمند می‌توانند تجربه مشتری را بهبود بخشند',
      date: '۱۴۰۳/۰۷/۲۸',
      category: 'پشتیبانی مشتری',
      image: '💬',
    },
    {
      title: 'تحلیل داده با یادگیری ماشین',
      excerpt: 'استفاده از یادگیری ماشین برای تحلیل داده‌های کسب و کار و تصمیم‌گیری بهتر',
      date: '۱۴۰۳/۰۷/۲۰',
      category: 'تحلیل داده',
      image: '📊',
    },
    {
      title: 'امنیت در سیستم‌های هوشمند',
      excerpt: 'بهترین روش‌ها برای حفظ امنیت داده‌ها در پیاده‌سازی سیستم‌های هوش مصنوعی',
      date: '۱۴۰۳/۰۷/۱۵',
      category: 'امنیت',
      image: '🔒',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-4">مقالات</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              آخرین مقالات و اخبار در حوزه هوش مصنوعی و هوشمندسازی کسب و کارها
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="bg-gradient-to-br from-primary-100 to-primary-200 h-48 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-300">
                  {article.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 text-xs font-medium bg-primary-100 text-primary-700 rounded-full">
                      {article.category}
                    </span>
                    <span className="text-sm text-gray-500">{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{article.excerpt}</p>
                  <button className="mt-4 text-primary-600 font-medium hover:text-primary-700 transition-colors">
                    ادامه مطلب ←
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
