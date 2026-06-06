import PageHero from '@/components/PageHero';
import Link from 'next/link';

const solutions = [
  {
    title: '家具工厂仓配装解决方案',
    pain: '订单多、发货复杂、终端交付不可控、客户投诉影响品牌。',
    plan: '工厂提货、仓储入库、订单分拣、预约配送、搬运上楼、上门安装、售后回访。',
    flow: ['生产排产', '工厂提货', '到仓入库', '订单分拣', '预约配送', '入户安装', '签收回访'],
    value: '减少工厂多方对接成本，提高终端交付稳定性。',
    color: 'from-blue-500 to-blue-700',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
      </svg>
    ),
  },
  {
    title: '定制家居品牌交付解决方案',
    pain: '板件数量多、分户复杂、安装要求高、售后链路长。',
    plan: '齐套入库、分户管理、预约配送、标准入户、专业安装、签收留痕。',
    flow: ['齐套入库', '分户储存', '出库复核', '配送上楼', '到家安装', '完工验收'],
    value: '降低货损、错发、漏发和安装异常风险。',
    color: 'from-emerald-500 to-emerald-700',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    title: '电商家居配送安装解决方案',
    pain: '订单分散、用户预约难、上门服务体验要求高、售后响应要快。',
    plan: '统一预约、集中调度、配送上楼、上门安装、客服回访。',
    flow: ['订单接收', '用户预约', '调度派单', '配送安装', '签收反馈', '售后处理'],
    value: '提升平台履约体验，增强终端用户满意度。',
    color: 'from-orange-400 to-orange-600',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
      </svg>
    ),
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title="解决方案"
        subtitle="针对不同客户场景，提供定制化的家居物流交付解决方案。"
        breadcrumbs={[{ label: '解决方案' }]}
      />

      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="space-y-20">
            {solutions.map((s, i) => (
              <div key={s.title} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                {/* Header */}
                <div className={`bg-gradient-to-r ${s.color} p-6 sm:p-8`}>
                  <div className="flex items-center gap-4 text-white">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                      {s.icon}
                    </div>
                    <h2 className="text-xl font-bold sm:text-2xl">{s.title}</h2>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  {/* Pain Points */}
                  <div className="mb-6 rounded-xl bg-red-50 p-5">
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-red-700">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      客户痛点
                    </h3>
                    <p className="text-sm text-red-600">{s.pain}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6 rounded-xl bg-primary-50 p-5">
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-primary-700">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      吉风达方案
                    </h3>
                    <p className="text-sm text-primary-600">{s.plan}</p>
                  </div>

                  {/* Flow */}
                  <div className="mb-6">
                    <h3 className="mb-4 text-sm font-bold text-gray-700">服务流程</h3>
                    <div className="flex flex-wrap items-center gap-2">
                      {s.flow.map((step, j) => (
                        <span key={step} className="flex items-center gap-2">
                          <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700">
                            {step}
                          </span>
                          {j < s.flow.length - 1 && (
                            <svg className="h-4 w-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Value */}
                  <div className="flex items-start gap-3 rounded-xl bg-accent-50 p-5">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    <div>
                      <h3 className="text-sm font-bold text-accent-700">合作价值</h3>
                      <p className="mt-1 text-sm text-accent-600">{s.value}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="mb-4 text-gray-500">需要定制化解决方案？联系我们获取专属服务方案。</p>
            <Link href="/contact" className="btn-primary">
              获取合作方案
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
