/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'test-9900.fg.onl',
        pathname: '/upload_resources/**',
      },
      {
        protocol: 'https',
        hostname: 'abklen.ru',
        pathname: '/upload_resources/**',
      },
    ],
  },
  productionBrowserSourceMaps: false,
  // Мета-теги всегда в <head> исходного HTML. Без этого Next отдаёт их потоком
  // в <body> на страницах проектов и услуг (в том числе для Googlebot)
  htmlLimitedBots: /.*/,
};

module.exports = nextConfig;