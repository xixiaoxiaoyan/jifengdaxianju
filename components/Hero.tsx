import Link from 'next/link';

const serviceTags = ['干线运输', '仓储运营', '同城配送', '到家安装', '售后维保'];

const sellingPoints = [
  { icon: '🔗', text: '一站式交付闭环' },
  { icon: '📍', text: '北京本地仓配资源' },
  { icon: '🏠', text: '家居行业专属服务' },
  { icon: '📋', text: '标准化作业流程' },
];

const visualCards = [
  {
    title: '仓储管理',
    desc: '20000㎡自有仓库',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    gradient: 'from-blue-500 to-blue-700',
  },
  {
    title: '车辆调度',
    desc: '50+运营车辆',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 17h.01M16 17h.01M3 11h18M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4M3 11v6a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-6" />
      </svg>
    ),
    gradient: 'from-orange-400 to-orange-600',
  },
  {
    title: '安装服务',
    desc: '专业到家安装',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    gradient: 'from-emerald-500 to-emerald-700',
  },
  {
    title: '流程管控',
    desc: '全链路可追溯',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    gradient: 'from-violet-500 to-violet-700',
  },
];

const dataMetrics = [
  { value: '99.2%', label: '准时交付率' },
  { value: '0.3%', label: '货损率' },
  { value: '4.9', label: '客户满意度' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-slate-50 pt-16">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary-100/40" />
        <div className="absolute -left-20 top-1/2 h-60 w-60 rounded-full bg-accent-100/30" />
        <div className="absolute right-1/4 top-1/3 h-4 w-4 rounded-full bg-accent-400/40" />
        <div className="absolute left-1/3 bottom-1/4 h-3 w-3 rounded-full bg-primary-400/30" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle, #1e40af 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }} />
      </div>

      <div className="container-custom relative px-4 py-12 sm:px-6 sm:py-16 lg:flex lg:items-center lg:gap-12 lg:py-20 lg:px-8">
        {/* Left Content */}
        <div className="lg:flex-1">
          {/* Service tags */}
          <div className="mb-6 flex flex-wrap gap-2">
            {serviceTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-600 sm:text-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl font-extrabold leading-tight text-primary-900 sm:text-4xl lg:text-5xl">
            北京家居物流
            <br />
            <span className="text-accent-500">仓配装一体化</span>服务商
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            专注家具、定制家居、建材产品的干线运输、仓储运营、配送上楼、到家安装与售后维保服务，帮助品牌客户实现从工厂到用户家的高效交付。
          </p>

          {/* Selling points */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            {sellingPoints.map((point) => (
              <div
                key={point.text}
                className="flex items-center gap-2 rounded-lg bg-white/80 px-3 py-2 shadow-sm backdrop-blur-sm"
              >
                <span className="text-lg">{point.icon}</span>
                <span className="text-xs font-medium text-gray-700 sm:text-sm">{point.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <Link href="/contact" className="btn-primary px-6 py-3 text-sm sm:text-base">
              获取合作方案
              <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/contact" className="btn-secondary px-6 py-3 text-sm sm:text-base">
              咨询仓配装服务
            </Link>
          </div>
        </div>

        {/* Right Visual Area */}
        <div className="mt-10 lg:mt-0 lg:flex-1">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {visualCards.map((card, i) => (
              <div
                key={card.title}
                className={`rounded-xl bg-gradient-to-br ${card.gradient} p-4 text-white shadow-lg sm:p-5 ${
                  i === 0 ? 'translate-y-0' : i === 1 ? 'translate-y-3' : i === 2 ? '-translate-y-1' : 'translate-y-2'
                }`}
              >
                <div className="mb-3 opacity-90">{card.icon}</div>
                <h3 className="text-sm font-bold sm:text-base">{card.title}</h3>
                <p className="mt-1 text-xs opacity-80 sm:text-sm">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Data metrics bar */}
          <div className="mt-4 flex items-center justify-around rounded-xl bg-white p-4 shadow-lg sm:p-5">
            {dataMetrics.map((metric, i) => (
              <div key={metric.label} className="text-center">
                <div className="text-lg font-bold text-primary-600 sm:text-xl">{metric.value}</div>
                <div className="text-[10px] text-gray-400 sm:text-xs">{metric.label}</div>
                {i < dataMetrics.length - 1 && (
                  <div className="absolute right-0 top-1/2 h-8 w-px -translate-y-1/2 bg-gray-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
