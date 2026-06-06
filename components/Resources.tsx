import SectionHeading from './SectionHeading';

const resources = [
  {
    title: '自有仓储资源',
    desc: '北京大兴机场保税区约20000㎡仓库',
    detail: '丙二类仓库标准，配备完善的仓储设施',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    gradient: 'from-primary-500 to-primary-700',
  },
  {
    title: '车辆调度能力',
    desc: '50+可调配运营车辆',
    detail: '覆盖各类车型，满足不同配送需求',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 17h.01M16 17h.01M3 11h18M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4M3 11v6a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-6" />
      </svg>
    ),
    gradient: 'from-accent-400 to-accent-600',
  },
  {
    title: '服务区域覆盖',
    desc: '北京全境及周边无盲点覆盖',
    detail: '同城配送、到区到县、无盲区服务',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    gradient: 'from-emerald-500 to-emerald-700',
  },
];

export default function Resources() {
  return (
    <section className="bg-white">
      <div className="container-custom section-padding">
        <SectionHeading
          title="北京本地仓储与配送资源保障"
        />

        <p className="mx-auto mb-10 max-w-3xl text-center text-sm leading-relaxed text-gray-500 sm:text-base">
          吉风达在北京大兴机场保税区拥有自有丙二类仓库资源，可为家居客户提供仓储、分拣、订单出库、仓配交接等服务。同时配备50+可调配运营车辆，覆盖北京全境及周边区域。
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {resources.map((resource) => (
            <div
              key={resource.title}
              className="group relative overflow-hidden rounded-2xl"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${resource.gradient} opacity-90`} />

              {/* Decorative */}
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
              <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-white/5" />

              <div className="relative p-8 text-white">
                <div className="mb-4 opacity-90">{resource.icon}</div>
                <h3 className="mb-2 text-xl font-bold">{resource.title}</h3>
                <p className="mb-1 text-base font-semibold opacity-90">{resource.desc}</p>
                <p className="text-sm opacity-70">{resource.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Service network */}
        <div className="mt-12 rounded-xl bg-slate-50 p-6 sm:p-8">
          <h3 className="mb-4 text-center text-lg font-bold text-primary-800">全国服务网络</h3>
          <p className="mb-6 text-center text-sm text-gray-500">
            除北京本地服务外，吉风达在全国多个城市设有战略联盟公司
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['佛山', '南康', '成都', '重庆', '天津', '上海', '杭州', '苏州', '合肥', '南京', '济南', '武汉', '石家庄', '沈阳'].map((city) => (
              <span
                key={city}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-primary-600 shadow-sm"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
