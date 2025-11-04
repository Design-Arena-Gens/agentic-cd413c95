'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'

export default function ProductsPage() {
  const products = [
    {
      title: 'ایجنت پشتیبانی مشتریان',
      description: 'ایجنت هوشمند برای پاسخگویی خودکار به سوالات مشتریان با دقت بالا و پشتیبانی ۲۴/۷',
      price: 'تماس بگیرید',
      features: ['پاسخگویی خودکار', 'پشتیبانی چند زبانه', 'یادگیری مستمر', 'یکپارچگی با CRM'],
    },
    {
      title: 'ایجنت تحلیل داده',
      description: 'تحلیل هوشمند داده‌های کسب و کار و ارائه گزارش‌های جامع برای تصمیم‌گیری بهتر',
      price: 'تماس بگیرید',
      features: ['تحلیل بلادرنگ', 'گزارش‌های تصویری', 'پیش‌بینی روندها', 'هشدارهای هوشمند'],
    },
    {
      title: 'ایجنت مدیریت فروش',
      description: 'اتوماسیون فرآیند فروش از مرحله سرنخ تا بستن قرارداد با هوش مصنوعی',
      price: 'تماس بگیرید',
      features: ['مدیریت سرنخ', 'پیگیری خودکار', 'پیش‌بینی فروش', 'گزارش‌های فروش'],
    },
    {
      title: 'ایجنت منابع انسانی',
      description: 'اتوماسیون فرآیندهای منابع انسانی از استخدام تا مدیریت عملکرد کارکنان',
      price: 'تماس بگیرید',
      features: ['غربالگری رزومه', 'برنامه‌ریزی مصاحبه', 'ارزیابی عملکرد', 'مدیریت حضور و غیاب'],
    },
    {
      title: 'ایجنت مدیریت پروژه',
      description: 'مدیریت هوشمند پروژه‌ها، تخصیص منابع و پیگیری پیشرفت به صورت خودکار',
      price: 'تماس بگیرید',
      features: ['برنامه‌ریزی خودکار', 'تخصیص منابع', 'پیگیری وظایف', 'گزارش پیشرفت'],
    },
    {
      title: 'ایجنت مالی',
      description: 'مدیریت مالی هوشمند، پیش‌بینی جریان نقدی و کنترل هزینه‌ها',
      price: 'تماس بگیرید',
      features: ['مدیریت صورتحساب', 'پیش‌بینی مالی', 'کنترل بودجه', 'گزارش‌های مالی'],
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
            <h1 className="text-5xl font-bold text-gray-900 mb-4">محصولات ما</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              ایجنت‌های هوشمند آماده و قابل شخصی‌سازی برای نیازهای مختلف کسب و کار
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{product.title}</h3>
                <p className="text-gray-600 mb-6">{product.description}</p>

                <div className="mb-6">
                  <p className="text-3xl font-bold text-primary-600">{product.price}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3 space-x-reverse">
                      <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full px-6 py-3 text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-md hover:shadow-lg">
                  درخواست دمو
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
