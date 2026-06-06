'use client';

import SectionHeading from './SectionHeading';

export default function ContactForm() {
  return (
    <section className="bg-slate-50">
      <div className="container-custom section-padding">
        <SectionHeading
          title="需要北京家居仓配装服务？"
          subtitle="留下您的需求，我们将为您提供定制化物流交付方案。"
        />

        <div className="mx-auto max-w-3xl">
          {/* TODO: 对接真实提交接口 */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="rounded-2xl bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* 公司名称 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  公司名称 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="请输入公司名称"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              {/* 联系人 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  联系人 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="请输入联系人姓名"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              {/* 手机号 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  手机号 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="请输入手机号码"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              {/* 服务城市 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  服务城市
                </label>
                <input
                  type="text"
                  placeholder="如：北京"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              {/* 产品类型 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  产品类型
                </label>
                <select className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                  <option value="">请选择产品类型</option>
                  <option value="定制家具">定制家具</option>
                  <option value="成品家具">成品家具</option>
                  <option value="家居建材">家居建材</option>
                  <option value="其他">其他</option>
                </select>
              </div>

              {/* 服务需求 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  服务需求
                </label>
                <select className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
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

            {/* 备注 */}
            <div className="mt-5">
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                备注说明
              </label>
              <textarea
                rows={4}
                placeholder="请描述您的具体需求或问题"
                className="w-full resize-none rounded-lg border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>

            {/* Submit */}
            <div className="mt-6 text-center">
              <button type="submit" className="btn-primary px-10 py-3 text-base">
                提交合作咨询
              </button>
              <p className="mt-3 text-xs text-gray-400">
                提交即表示您同意我们的隐私政策，我们将在1个工作日内与您联系
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
