'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'

export default function AcademyPage() {
  const courses = [
    {
      title: 'مقدمات هوش مصنوعی برای کسب و کار',
      description: 'آشنایی با مفاهیم پایه هوش مصنوعی و کاربردهای آن در کسب و کارها',
      level: 'مقدماتی',
      duration: '۴ ساعت',
      lessons: 12,
      students: 245,
      icon: '🎓',
    },
    {
      title: 'اتوماسیون فرآیندهای کسب و کار',
      description: 'یادگیری روش‌های خودکارسازی فرآیندها با ابزارهای هوش مصنوعی',
      level: 'متوسط',
      duration: '۶ ساعت',
      lessons: 18,
      students: 189,
      icon: '⚙️',
    },
    {
      title: 'تحلیل داده با یادگیری ماشین',
      description: 'کاربرد یادگیری ماشین در تحلیل داده‌ها و تصمیم‌گیری هوشمند',
      level: 'پیشرفته',
      duration: '۸ ساعت',
      lessons: 24,
      students: 142,
      icon: '📊',
    },
    {
      title: 'طراحی چت‌بات‌های هوشمند',
      description: 'ساخت و پیاده‌سازی چت‌بات‌های هوشمند برای خدمات مشتری',
      level: 'متوسط',
      duration: '۵ ساعت',
      lessons: 15,
      students: 198,
      icon: '💬',
    },
    {
      title: 'مدیریت پروژه‌های AI',
      description: 'مدیریت و اجرای موفق پروژه‌های هوش مصنوعی در سازمان',
      level: 'پیشرفته',
      duration: '۷ ساعت',
      lessons: 20,
      students: 123,
      icon: '📋',
    },
    {
      title: 'امنیت و اخلاق در هوش مصنوعی',
      description: 'بررسی چالش‌های امنیتی و اخلاقی در استفاده از هوش مصنوعی',
      level: 'متوسط',
      duration: '۴ ساعت',
      lessons: 10,
      students: 167,
      icon: '🔒',
    },
  ]

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'مقدماتی':
        return 'bg-green-100 text-green-700'
      case 'متوسط':
        return 'bg-yellow-100 text-yellow-700'
      case 'پیشرفته':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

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
            <h1 className="text-5xl font-bold text-gray-900 mb-4">آکادمی</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              دوره‌های آموزشی جامع برای یادگیری هوش مصنوعی و کاربردهای آن در کسب و کار
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-primary-500 to-primary-700 h-32 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                  {course.icon}
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${getLevelColor(course.level)}`}>
                      {course.level}
                    </span>
                    <span className="text-sm text-gray-500">{course.duration}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <span>{course.lessons} درس</span>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <span>{course.students} دانشجو</span>
                    </div>
                  </div>

                  <button className="w-full mt-4 px-6 py-3 text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-md hover:shadow-lg">
                    مشاهده دوره
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
