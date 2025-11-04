import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">آژانس هوش مصنوعی</h3>
            <p className="text-gray-400 leading-relaxed">
              مشاوره و هوشمندسازی کسب و کارها با استفاده از جدیدترین تکنولوژی‌های هوش مصنوعی
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">دسترسی سریع</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  خانه
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-400 hover:text-white transition-colors">
                  محصولات
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-white transition-colors">
                  مقالات
                </Link>
              </li>
              <li>
                <Link href="/academy" className="text-gray-400 hover:text-white transition-colors">
                  آکادمی
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">خدمات</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">بررسی و تحلیل</li>
              <li className="text-gray-400">اتوماسیون هوشمند</li>
              <li className="text-gray-400">جریان کاری</li>
              <li className="text-gray-400">ایجنت‌های آماده</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">تماس با ما</h3>
            <ul className="space-y-2 text-gray-400">
              <li>info@agenticaiagency.ir</li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  فرم تماس
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© ۱۴۰۳ آژانس هوش مصنوعی. تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  )
}
