import PageHero from '@/components/PageHero';
import Link from 'next/link';

const standards = [
  {
    title: '工厂提货标准',
    items: ['车辆到厂', '领取单据', '清点检查', '标准装车', '办理离厂手续'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 17h.01M16 17h.01M3 11h18M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4M3 11v6a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-6" />
      </svg>
    ),
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: '仓储管理标准',
    items: ['卸货分拣', '验货入库', '订单储存', '出库装卸', '定期盘点'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
      </svg>
    ),
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    title: '装车码放标准',
    items: ['车辆底边平整干燥', '货物分类码放', '大不压小', '重不压轻', '不同订单清晰标注'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    color: 'from-orange-400 to-orange-500',
  },
  {
    title: '配送入户标准',
    items: ['预约配送', '到车卸货', '搬运上楼', '铺设地膜', '分户码放', '验货签收'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
      </svg>
    ),
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    title: '安装服务标准',
    items: ['现场沟通', '测量尺寸', '柜体安装', '现场裁改', '防护清理', '完工验收'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'from-violet-500 to-violet-600',
  },
  {
    title: '签收反馈标准',
    items: ['上传送货单', '上传验收单', '上传货物码放照片', '形成交付记录'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'from-pink-500 to-pink-600',
  },
  {
    title: '异常处理标准',
    items: ['发现破损及时检查', '拍照留存', '沟通确认', '售后跟进', '闭环处理'],
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    color: 'from-amber-500 to-amber-600',
  },
];

export default function StandardsPage() {
  return (
    <>
      <PageHero
        title="服务标准"
        subtitle="用标准化流程保障每一次交付，安全、准确、可追溯。"
        breadcrumbs={[{ label: '服务标准' }]}
      />

      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {standards.map((s, i) => (
              <div key={s.title} className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-lg">
                {/* Top bar */}
                <div className={`h-2 bg-gradient-to-r ${s.color}`} />

                <div className="p-6">
                  {/* Number + Icon */}
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-3xl font-black text-gray-100">0{i + 1}</span>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-white`}>
                      {s.icon}
                    </div>
                  </div>

                  <h3 className="mb-4 text-lg font-bold text-primary-800">{s.title}</h3>

                  {/* Items */}
                  <ul className="space-y-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="h-4 w-4 shrink-0 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-700 p-8 text-center text-white sm:p-12">
            <h2 className="text-2xl font-bold">标准化流程保障每一次交付</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-white/80">
              吉风达通过标准化的作业流程，确保从工厂提货到入户安装的每一个环节都有据可依、有迹可循。
            </p>
            <Link href="/contact" className="mt-6 inline-flex rounded-lg bg-white px-8 py-3 text-sm font-semibold text-primary-600 transition-all hover:bg-gray-50">
              咨询合作方案
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
