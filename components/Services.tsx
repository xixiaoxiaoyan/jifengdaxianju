import Link from 'next/link';
import SectionHeading from './SectionHeading';

const services = [
  {
    title: '干线运输',
    desc: '工厂提货、直提直送、物流干线运输、全程定位可控、直达到仓。',
    keywords: ['工厂提货', '干线运输', '直达到仓', '全程可控'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: '仓储运营',
    desc: '卸货分拣、验货入库、订单出库、仓配交接、定期盘点。',
    keywords: ['验货入库', '订单出库', '分拣管理', '定期盘点'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    title: '同城配送',
    desc: '调度分单、二次预约、装车配送、搬运上楼、入户码放、验货签收。',
    keywords: ['预约配送', '搬运上楼', '入户码放', '验收签收'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 17h.01M16 17h.01M3 11h18M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4M3 11v6a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-6" />
      </svg>
    ),
    color: 'from-orange-400 to-orange-500',
  },
  {
    title: '到家安装',
    desc: '入户安装、现场沟通调改、柜体防护、垃圾清理、完工验收。',
    keywords: ['入户安装', '现场调改', '防护清理', '完工验收'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    title: '售后维保',
    desc: '售后理赔、统一指派上门、维修保养、客服回访。',
    keywords: ['售后理赔', '维修保养', '统一指派', '客服回访'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    color: 'from-violet-500 to-violet-600',
  },
];

export default function Services() {
  return (
    <section className="bg-white">
      <div className="container-custom section-padding">
        <SectionHeading
          title="覆盖家居交付全链路的五大服务能力"
          subtitle="从工厂端到用户家中，吉风达提供运输、仓储、配送、安装、售后一体化服务。"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group relative overflow-hidden rounded-xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:border-transparent hover:shadow-xl sm:p-8 ${
                i >= 3 ? 'lg:col-span-1' : ''
              } ${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${service.color} text-white transition-transform duration-300 group-hover:scale-110`}>
                  {service.icon}
                </div>

                <h3 className="mb-3 text-xl font-bold text-primary-800 group-hover:text-white">
                  {service.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-500 group-hover:text-white/90">
                  {service.desc}
                </p>

                {/* Keywords */}
                <div className="flex flex-wrap gap-2">
                  {service.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600 group-hover:bg-white/20 group-hover:text-white/90"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/services" className="btn-secondary">
            了解更多服务详情
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
