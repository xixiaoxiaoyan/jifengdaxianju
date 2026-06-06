'use client';

import PageHero from '@/components/PageHero';

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="联系我们"
        subtitle="如果您正在寻找北京区域家居仓配装服务，欢迎联系我们。吉风达可根据您的产品类型、服务区域和订单模式，为您提供定制化物流交付方案。"
        breadcrumbs={[{ label: '联系我们' }]}
      />

      <section className="bg-white">
        <div className="container-custom section-padding">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="mb-6 text-2xl font-bold text-primary-800">联系方式</h2>

              <div className="space-y-5">
                {/* Phone */}
                <div className="flex items-start gap-4 rounded-xl border border-gray-100 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">服务电话</h3>
                    <p className="mt-1 text-sm text-gray-500">400-XXX-XXXX</p>
                    <p className="text-xs text-gray-400">（替换为真实电话）</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 rounded-xl border border-gray-100 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">公司地址</h3>
                    <p className="mt-1 text-sm text-gray-500">北京市大兴区（替换为真实地址）</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 rounded-xl border border-gray-100 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">电子邮箱</h3>
                    <p className="mt-1 text-sm text-gray-500">contact@example.com（替换为真实邮箱）</p>
                  </div>
                </div>

                {/* QR Code */}
                <div className="flex items-start gap-4 rounded-xl border border-gray-100 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">微信咨询</h3>
                    <div className="mt-2 flex h-24 w-24 items-center justify-center rounded-lg bg-gray-50 text-xs text-gray-400">
                      二维码占位
                    </div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-6 overflow-hidden rounded-xl border border-gray-100">
                <div className="flex aspect-[4/3] flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-8">
                  <svg className="mb-3 h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <p className="text-sm text-gray-400">地图占位区域</p>
                  <p className="mt-1 text-xs text-gray-300">可嵌入百度/高德地图组件</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="mb-6 text-2xl font-bold text-primary-800">合作咨询</h2>
              {/* TODO: 对接真实提交接口 */}
              <form onSubmit={(e) => e.preventDefault()} className="rounded-2xl border border-gray-100 bg-slate-50 p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      公司名称 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="请输入公司名称"
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      联系人 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="请输入联系人姓名"
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      手机号 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="请输入手机号码"
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">服务城市</label>
                    <input
                      type="text"
                      placeholder="如：北京"
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">产品类型</label>
                    <select className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                      <option value="">请选择产品类型</option>
                      <option value="定制家具">定制家具</option>
                      <option value="成品家具">成品家具</option>
                      <option value="家居建材">家居建材</option>
                      <option value="其他">其他</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">服务需求</label>
                    <select className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                      <option value="">请选择服务需求</option>
                      <option value="干线运输">干线运输</option>
                      <option value="仓储运营">仓储运营</option>
                      <option value="同城配送">同城配送</option>
                      <option value="到家安装">到家安装</option>
                      <option value="仓配装一体化">仓配装一体化</option>
                      <option value="其他">其他</option>
                    </select>
                  </div>
                </div>
                <div className="mt-5">
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">备注说明</label>
                  <textarea
                    rows={5}
                    placeholder="请描述您的具体需求或问题"
                    className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="mt-6">
                  <button type="submit" className="btn-primary w-full py-3 text-base sm:w-auto sm:px-12">
                    提交合作咨询
                  </button>
                  <p className="mt-3 text-xs text-gray-400">
                    提交即表示您同意我们的隐私政策，我们将在1个工作日内与您联系
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
