import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: '北京吉风达供应链｜喜安居家居物流仓配装服务',
  description:
    '北京吉风达供应链管理有限公司旗下喜安居品牌，专注家居物流干线运输、仓储运营、配送上楼、到家安装、售后维保一体化服务。',
  keywords:
    '北京家居物流, 吉风达供应链, 喜安居, 家具配送安装, 家居仓配装, 北京家具仓储配送, 定制家具配送安装, 家居供应链服务',
  openGraph: {
    title: '北京吉风达供应链｜喜安居家居物流仓配装服务',
    description:
      '北京吉风达供应链管理有限公司旗下喜安居品牌，专注家居物流干线运输、仓储运营、配送上楼、到家安装、售后维保一体化服务。',
    siteName: '吉风达供应链 · 喜安居',
    type: 'website',
    locale: 'zh_CN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-white">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
