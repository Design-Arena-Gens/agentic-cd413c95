'use client'

import { motion } from 'framer-motion'

export default function Features() {
  const features = [
    {
      title: 'تحلیل هوشمند',
      description: 'تحلیل عمیق داده‌های کسب و کار با استفاده از هوش مصنوعی پیشرفته',
      icon: '📊',
    },
    {
      title: 'اتوماسیون کامل',
      description: 'خودکارسازی فرآیندهای تکراری و زمان‌بر کسب و کار',
      icon: '⚙️',
    },
    {
      title: 'صرفه‌جویی هزینه',
      description: 'کاهش قابل توجه هزینه‌های عملیاتی و دورریز منابع',
      icon: '💰',
    },
    {
      title: 'افزایش بهره‌وری',
      description: 'بهبود کارایی تیم و افزایش سرعت انجام کارها',
      icon: '🚀',
    },
    {
      title: 'پشتیبانی ۲۴/۷',
      description: 'پشتیبانی و مشاوره مستمر در تمام مراحل پیاده‌سازی',
      icon: '🛟',
    },
    {
      title: 'امنیت بالا',
      description: 'حفاظت کامل از داده‌ها با استانداردهای امنیتی روز دنیا',
      icon: '🔒',
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            چرا ما را انتخاب کنید؟
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            مزایای همکاری با آژانس هوش مصنوعی
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
