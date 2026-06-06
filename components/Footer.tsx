import Link from 'next/link';

const serviceLinks = [
  { label: '干线运输', href: '/services' },
  { label: '仓储运营', href: '/services' },
  { label: '同城配送', href: '/services' },
  { label: '到家安装', href: '/services' },
  { label: '售后维保', href: '/services' },
];

const navLinks = [
  { label: '首页', href: '/' },
  { label: '关于吉风达', href: '/about' },
  { label: '服务能力', href: '/services' },
  { label: '解决方案', href: '/solutions' },
  { label: '服务标准', href: '/standards' },
  { label: '项目案例', href: '/cases' },
  { label: '联系我们', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-gray-300">
      <div className="container-custom section-padding pb-8">
        {/* Main Footer */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-bold text-white">吉风达供应链 · 喜安居</div>
              </div>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-gray-400">
              北京吉风达供应链管理有限公司旗下家居物流服务品牌，专注家居物流干线运输、仓储运营、配送上楼、到家安装、售后维保一体化服务。
            </p>
            <p className="text-xs text-gray-500">
              喜安居 — 家有喜庆，安居乐业
            </p>
          </div>

          {/* Service Items */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">服务项目</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-accent-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">网站导航</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-accent-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">联系方式</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>电话：400-XXX-XXXX（替换为真实电话）</span>
              </div>
              <div className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>地址：北京市大兴区（替换为真实地址）</span>
              </div>
              <div className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>邮箱：contact@example.com（替换为真实邮箱）</span>
              </div>
              {/* QR Code Placeholder */}
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-white/10 text-xs text-gray-500">
                  二维码占位
                </div>
                <span className="text-xs text-gray-500">微信咨询</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-xs text-gray-500 sm:flex-row">
            <p>© 2018-2026 北京吉风达供应链管理有限公司 版权所有</p>
            <p>备案号：京ICP备XXXXXXXX号（替换为真实备案号）</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
