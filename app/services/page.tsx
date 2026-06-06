import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';

const services = [
  {
    title: '干线运输',
    intro: '承接家具工厂端提货、直提直送、干线运输、到仓交接等服务。',
    items: ['工厂提货', '装车检查', '短途运输', '干线运输', '直达到仓', '过程跟踪'],
    clients: '家具工厂、定制家居品牌、家居建材企业',
    value: '提升发货效率，减少中转沟通，保障货物按计划入库。',
    color: 'from-blue-500 to-blue-600',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: '仓储运营',
    intro: '为家居客户提供仓储、验货、分拣、入库、出库、盘点等运营服务。',
    items: ['卸货分拣', '验货入库', '订单储存', '出库装卸', '仓配交接', '定期盘点'],
    clients: '定制家居品牌、电商平台、工程项目客户',
    value: '提升库存管理效率，降低错发、漏发和分拣错误风险。',
    color: 'from-cyan-500 to-cyan-600',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: '同城配送',
    intro: '覆盖北京全境及周边区域，为家居产品提供预约配送、搬运上楼、入户码放和签收反馈。',
    items: ['调度分单', '二次预约', '装车配送', '送货上楼', '铺设地膜', '入户分货', '验货签收'],
    clients: '家居品牌、电商平台、门店经销商',
    value: '提升终端交付体验，减少客户投诉和配送异常。',
    color: 'from-orange-400 to-orange-500',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 17h.01M16 17h.01M3 11h18M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4M3 11v6a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-6" />
      </svg>
    ),
  },
  {
    title: '到家安装',
    intro: '提供定制家具、柜体、家居建材等产品的上门安装服务。',
    items: ['入户安装', '现场沟通', '尺寸测量', '现场裁改', '柜体防护', '垃圾清理', '现场验收'],
    clients: '定制家居品牌、家具企业、工程项目客户',
    value: '保障终端安装效果，提升品牌服务口碑。',
    color: 'from-emerald-500 to-emerald-600',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: '售后维保',
    intro: '提供售后理赔、维修保养、统一指派上门、客服回访等服务。',
    items: ['异常处理', '售后理赔', '维修保养', '客服回访', '服务闭环'],
    clients: '品牌客户、电商平台、工程项目客户',
    value: '缩短售后响应链路，提升用户满意度。',
    color: 'from-violet-500 to-violet-600',
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="服务能力"
        subtitle="覆盖家居交付全链路的五大核心服务，从工厂到用户家的一体化交付。"
        breadcrumbs={[{ label: '服务能力' }]}
      />

      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="space-y-16">
            {services.map((s, i) => (
              <div
                key={s.title}
                className={`grid items-start gap-8 lg:grid-cols-2 ${
                  i % 2 === 1 ? 'lg:direction-rtl' : ''
                }`}
              >
                {/* Text Content */}
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-white" style={{
                    backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                  }}>
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} text-white`}>
                      {s.icon}
                    </div>
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-primary-800">{s.title}</h3>
                  <p className="mb-4 leading-relaxed text-gray-600">{s.intro}</p>

                  {/* Service items */}
                  <div className="mb-4 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span key={item} className="rounded-full bg-primary-50 px-3 py-1 text-sm text-primary-600">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium text-gray-700">适用客户：</span><span className="text-gray-500">{s.clients}</span></p>
                    <p><span className="font-medium text-gray-700">服务价值：</span><span className="text-gray-500">{s.value}</span></p>
                  </div>
                </div>

                {/* Visual Placeholder */}
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100">
                    <div className="flex h-full flex-col items-center justify-center p-8">
                      <div className={`mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} text-white opacity-50`}>
                        {s.icon}
                      </div>
                      <p className="text-sm text-gray-400">{s.title}服务图片占位</p>
                      <p className="mt-1 text-xs text-gray-300">建议尺寸：800×600px</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
