import PageHero from '@/components/PageHero';
import Link from 'next/link';

const categories = [
  {
    name: '定制家具安装案例',
    cases: [
      {
        name: '海淀学府壹号院别墅项目',
        content: '配送入户、柜体安装、现场验收',
        highlight: '别墅项目场景，注重安装细节和现场保护',
      },
      {
        name: '房山熙湖悦著别墅项目',
        content: '配送上楼、入户安装、完工验收',
        highlight: '复杂户型安装服务，强调沟通与交付效果',
      },
      {
        name: '通州月季园项目',
        content: '配送、安装、现场清理、客户验收',
        highlight: '标准化安装流程，保障终端体验',
      },
      {
        name: '丰台首开华润城项目',
        content: '到家配送、安装施工、验收反馈',
        highlight: '城市住宅项目交付，注重效率与规范',
      },
    ],
  },
  {
    name: '定制家具配送案例',
    cases: [
      {
        name: '志邦定制揽配业务',
        content: '仓配交接、预约配送、搬运上楼、入户码放、签收反馈',
        highlight: '标准化配送流程，降低错送、漏送和货损风险',
      },
      {
        name: '兔宝宝定制揽配业务',
        content: '定制家具揽配、入户配送、验收签收',
        highlight: '适配定制家具复杂订单场景，保障配送准确性',
      },
    ],
  },
  {
    name: '家居建材服务案例',
    cases: [
      {
        name: '京东生活家揽配业务',
        content: '揽收、配送、入户服务、签收反馈',
        highlight: '服务电商家居建材场景，注重履约体验',
      },
    ],
  },
];

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  '定制家具安装案例': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  '定制家具配送案例': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  '家居建材服务案例': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
};

export default function CasesPage() {
  return (
    <>
      <PageHero
        title="项目案例"
        subtitle="覆盖定制家具、家居建材、品牌揽配和工程项目等多种服务场景。"
        breadcrumbs={[{ label: '项目案例' }]}
      />

      <section className="bg-white">
        <div className="container-custom section-padding">
          {categories.map((cat) => {
            const colors = categoryColors[cat.name] || { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' };

            return (
              <div key={cat.name} className="mb-14 last:mb-0">
                <div className="mb-6 flex items-center gap-3">
                  <span className={`rounded-full px-4 py-1.5 text-sm font-semibold ${colors.bg} ${colors.text}`}>
                    {cat.name}
                  </span>
                  <div className="h-px flex-1 bg-gray-200" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {cat.cases.map((c) => (
                    <div
                      key={c.name}
                      className="group rounded-xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:border-primary-200 hover:shadow-lg"
                    >
                      {/* Visual placeholder */}
                      <div className="mb-4 aspect-[16/9] overflow-hidden rounded-lg bg-gradient-to-br from-gray-50 to-gray-100">
                        <div className="flex h-full flex-col items-center justify-center">
                          <svg className="mb-2 h-8 w-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-xs text-gray-300">项目图片占位</span>
                        </div>
                      </div>

                      <h3 className="mb-2 text-lg font-bold text-primary-800 group-hover:text-primary-600">
                        {c.name}
                      </h3>

                      <div className="mb-3">
                        <p className="mb-1 text-xs font-medium text-gray-400">服务内容</p>
                        <p className="text-sm text-gray-600">{c.content}</p>
                      </div>

                      <div className={`rounded-lg ${colors.bg} px-3 py-2`}>
                        <p className={`text-xs font-medium ${colors.text}`}>
                          <span className="mr-1">★</span>{c.highlight}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link href="/contact" className="btn-primary">
              咨询更多案例详情
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
