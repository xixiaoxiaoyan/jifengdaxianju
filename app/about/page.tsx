import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';

const networkCities = [
  '佛山', '南康', '成都', '重庆', '天津', '上海',
  '杭州', '苏州', '合肥', '南京', '济南', '武汉', '石家庄', '沈阳',
];

const values = [
  { title: '客户至上', desc: '以客户需求为导向，持续优化服务体验', icon: '🤝' },
  { title: '真诚服务', desc: '以诚为本，为每一位客户提供有温度的服务', icon: '💚' },
  { title: '安装省心', desc: '专业安装团队，标准作业流程，省心交付', icon: '🔧' },
  { title: '放心安心', desc: '全流程可追溯，交付结果透明清晰', icon: '🛡️' },
];

const qualifications = [
  '供应链管理服务企业资质',
  '道路运输经营许可证',
  '丙二类消防资质仓库',
  'ISO标准化管理体系（示意）',
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="关于吉风达"
        subtitle="北京家居物流仓配装一体化服务商，致力于帮助家居品牌实现高效交付。"
        breadcrumbs={[{ label: '关于吉风达' }]}
      />

      {/* 公司简介 */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading title="公司简介" center={false} />
              <div className="space-y-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                <p>
                  北京吉风达供应链管理有限公司成立于2018年，位于首都北京。公司旗下家居物流服务品牌"喜安居"，寓意"家有喜庆，安居乐业"。
                </p>
                <p>
                  公司始终践行"打造家居物流服务标准化"的理念，致力于为客户提供家居物流干线运输、仓储运营、配送安装、售后服务一体化供应链解决方案。
                </p>
                <p>
                  吉风达通过"一家公司完成从工厂提货、仓储管理、配送上楼、到家安装到售后维保的全流程交付"的服务模式，帮助客户降低货损、错送、漏送、售后扯皮和多方沟通成本。
                </p>
              </div>
            </div>

            {/* Placeholder visual */}
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50">
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <svg className="mb-4 h-16 w-16 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <p className="text-sm text-primary-400">公司照片占位</p>
                  <p className="mt-1 text-xs text-primary-300">建议尺寸：800×600px</p>
                  {/* 替换说明：将此 div 替换为 <Image> 组件或 <img> 标签 */}
                </div>
              </div>
              {/* Decorative */}
              <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-accent-100" />
            </div>
          </div>
        </div>
      </section>

      {/* 喜安居品牌 */}
      <section className="bg-slate-50">
        <div className="container-custom section-padding">
          <SectionHeading
            title="喜安居品牌"
            subtitle=""//"家有喜庆，安居乐业"
          />
          <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow-sm sm:p-12">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700">
              <span className="text-3xl font-bold text-white">喜</span>
            </div>
            <h3 className="mb-2 text-2xl font-bold text-primary-800">喜安居</h3>
            <p className="mb-4 text-lg font-medium text-accent-500">家有喜庆，安居乐业</p>
            <p className="leading-relaxed text-gray-600">
              "喜安居"是吉风达家居物流服务品牌，品牌名称寓意为"家有喜庆，安居乐业"，代表吉风达为终端用户提供省心、放心、舒心、安心的家居交付服务体验。
            </p>
          </div>
        </div>
      </section>

      {/* 企业理念 */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionHeading title="企业理念" subtitle="客户至上、真诚服务、安装省心、放心、舒心、安心" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl border border-gray-100 bg-white p-6 text-center transition-all duration-300 hover:border-primary-200 hover:shadow-md">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl">
                  {v.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold text-primary-800">{v.title}</h3>
                <p className="text-sm text-gray-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 仓储与车辆资源 */}
      <section className="bg-slate-50">
        <div className="container-custom section-padding">
          <SectionHeading title="仓储与车辆资源" />
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-500">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-bold text-primary-800">自有仓储</h3>
              <p className="mb-1 text-2xl font-extrabold text-accent-500">20000㎡</p>
              <p className="text-sm text-gray-500">北京大兴机场保税区自有丙二类仓库</p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-500">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 17h.01M16 17h.01M3 11h18" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-bold text-primary-800">运营车辆</h3>
              <p className="mb-1 text-2xl font-extrabold text-accent-500">50+</p>
              <p className="text-sm text-gray-500">可调配运营车辆，覆盖多种车型</p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-500">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-bold text-primary-800">服务覆盖</h3>
              <p className="mb-1 text-2xl font-extrabold text-accent-500">北京全境</p>
              <p className="text-sm text-gray-500">北京全境及周边配送无盲点覆盖</p>
            </div>
          </div>
        </div>
      </section>

      {/* 服务网络 */}
      <section className="gradient-mesh">
        <div className="container-custom section-padding">
          <SectionHeading title="全国服务网络" subtitle="吉风达在全国多个城市设有战略联盟公司" light />
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {networkCities.map((city) => (
              <span
                key={city}
                className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 企业资质 */}
      <section className="bg-white">
        <div className="container-custom section-padding">
          <SectionHeading title="企业资质" subtitle="吉风达持续完善企业资质和服务标准" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {qualifications.map((q) => (
              <div key={q} className="flex items-center gap-3 rounded-xl border border-gray-100 p-5 transition-all hover:border-primary-200 hover:shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50">
                  <svg className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-primary-800">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
