import Link from 'next/link';
import SectionHeading from './SectionHeading';

const cases = [
  {
    name: '志邦定制揽配业务',
    type: '定制家具配送案例',
    content: '仓配交接、预约配送、搬运上楼、入户码放、签收反馈',
    highlight: '标准化配送流程，降低错送、漏送和货损风险',
    tag: '配送',
  },
  {
    name: '兔宝宝定制揽配业务',
    type: '定制家具配送案例',
    content: '定制家具揽配、入户配送、验收签收',
    highlight: '适配定制家具复杂订单场景，保障配送准确性',
    tag: '配送',
  },
  {
    name: '京东生活家揽配业务',
    type: '家居建材服务案例',
    content: '揽收、配送、入户服务、签收反馈',
    highlight: '服务电商家居建材场景，注重履约体验',
    tag: '电商',
  },
  {
    name: '海淀学府壹号院别墅项目',
    type: '定制家具安装案例',
    content: '配送入户、柜体安装、现场验收',
    highlight: '别墅项目场景，注重安装细节和现场保护',
    tag: '安装',
  },
  {
    name: '房山熙湖悦著别墅项目',
    type: '定制家具安装案例',
    content: '配送上楼、入户安装、完工验收',
    highlight: '复杂户型安装服务，强调沟通与交付效果',
    tag: '安装',
  },
  {
    name: '通州月季园项目',
    type: '定制家具安装案例',
    content: '配送、安装、现场清理、客户验收',
    highlight: '标准化安装流程，保障终端体验',
    tag: '安装',
  },
];

const tagColors: Record<string, string> = {
  '配送': 'bg-blue-100 text-blue-700',
  '电商': 'bg-emerald-100 text-emerald-700',
  '安装': 'bg-orange-100 text-orange-700',
};

export default function Cases() {
  return (
    <section className="bg-slate-50">
      <div className="container-custom section-padding">
        <SectionHeading
          title="家居物流服务案例"
          subtitle="覆盖定制家具、家居建材、品牌揽配和工程项目等多种服务场景。"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <div
              key={c.name}
              className="group rounded-xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:border-primary-200 hover:shadow-lg"
            >
              {/* Tag */}
              <div className="mb-3">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${tagColors[c.tag] || 'bg-gray-100 text-gray-600'}`}>
                  {c.type}
                </span>
              </div>

              <h3 className="mb-2 text-lg font-bold text-primary-800 group-hover:text-primary-600">
                {c.name}
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-gray-500">{c.content}</p>
              <div className="rounded-lg bg-accent-50 px-3 py-2">
                <p className="text-xs font-medium text-accent-700">
                  <span className="mr-1">★</span>{c.highlight}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/cases" className="btn-secondary">
            查看更多案例
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
