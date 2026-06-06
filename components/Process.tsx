import SectionHeading from './SectionHeading';

const processSteps = [
  { title: '工厂提货', desc: '车辆到厂装货', icon: '🏭' },
  { title: '仓储入库', desc: '验货分拣入库', icon: '📦' },
  { title: '订单分拣', desc: '按单分拣出库', icon: '📋' },
  { title: '预约配送', desc: '二次预约确认', icon: '📞' },
  { title: '搬运上楼', desc: '入户搬运码放', icon: '🏗️' },
  { title: '到家安装', desc: '专业安装验收', icon: '🔧' },
  { title: '签收反馈', desc: '拍照上传签收', icon: '✅' },
  { title: '售后维保', desc: '回访维修保养', icon: '🛡️' },
];

export default function Process() {
  return (
    <section className="bg-slate-50">
      <div className="container-custom section-padding">
        <SectionHeading
          title="从工厂到用户家的全流程交付服务"
          subtitle="一家公司承接家居产品从出厂到入户安装的完整服务链路，减少多方对接，让交付过程更高效、更可控。"
        />

        <div className="relative">
          {/* Desktop: horizontal flow */}
          <div className="hidden lg:block">
            <div className="flex items-start justify-between">
              {processSteps.map((step, i) => (
                <div key={step.title} className="flex flex-col items-center" style={{ width: '12%' }}>
                  {/* Node */}
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl shadow-md ring-4 ring-primary-100">
                    {step.icon}
                  </div>

                  {/* Arrow line */}
                  {i < processSteps.length - 1 && (
                    <div className="absolute top-8 left-[calc(12%*0.5+12%*VAR)] right-[calc(50%-12%*3.5)] h-0.5 bg-primary-200" />
                  )}

                  <h4 className="mt-3 text-sm font-bold text-primary-800">{step.title}</h4>
                  <p className="mt-1 text-center text-xs text-gray-400">{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Connecting line */}
            <div className="absolute left-[6%] right-[6%] top-8 h-0.5 bg-gradient-to-r from-primary-300 via-accent-300 to-primary-300" />
          </div>

          {/* Mobile/Tablet: vertical flow */}
          <div className="lg:hidden">
            <div className="relative ml-8 border-l-2 border-primary-200 pl-8">
              {processSteps.map((step, i) => (
                <div key={step.title} className="relative mb-8 last:mb-0">
                  {/* Node dot */}
                  <div className="absolute -left-[41px] flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow-md ring-4 ring-primary-50">
                    {step.icon}
                  </div>

                  <div className="rounded-xl bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-500 text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <h4 className="font-bold text-primary-800">{step.title}</h4>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom description */}
        <div className="mt-12 rounded-xl bg-white p-6 shadow-sm sm:p-8">
          <p className="text-center text-sm leading-relaxed text-gray-600 sm:text-base">
            吉风达通过<span className="font-semibold text-primary-600">"干线运输 + 仓储运营 + 同城配送 + 到家安装 + 售后维保"</span>的一体化服务模式，帮助客户减少多方对接，提高交付效率，降低货损、错送和售后沟通成本。
          </p>
        </div>
      </div>
    </section>
  );
}
