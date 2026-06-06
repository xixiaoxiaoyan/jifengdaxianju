import SectionHeading from './SectionHeading';

const standards = [
  {
    title: '预约标准',
    desc: '配送前进行预约沟通，确认时间、地址、数量和入户条件。',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    title: '装车标准',
    desc: '按照大不压小、重不压轻、分类码放原则，降低运输破损风险。',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    title: '入户标准',
    desc: '搬运上楼、铺设地膜、分户码放，保护客户现场环境。',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
      </svg>
    ),
  },
  {
    title: '签收标准',
    desc: '上传送货单、验收单、货物码放照片，交付结果清晰可追溯。',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Standards() {
  return (
    <section className="gradient-mesh">
      <div className="container-custom section-padding">
        <SectionHeading
          title="用标准化流程保障每一次交付"
          subtitle="家居物流的关键不只是送达，更是安全、准确、可追溯的交付体验。"
          light
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((standard, i) => (
            <div
              key={standard.title}
              className="group rounded-xl bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/20 text-accent-400 transition-colors group-hover:bg-accent-500 group-hover:text-white">
                {standard.icon}
              </div>
              <div className="mb-1 text-xs font-bold uppercase tracking-wider text-accent-400">
                0{i + 1}
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">{standard.title}</h3>
              <p className="text-sm leading-relaxed text-gray-300">{standard.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
