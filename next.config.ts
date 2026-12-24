/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Next 16 refuses to optimize images whose host resolves to a private/loopback IP (SSRF guard).
    // Ours always do: the docker stand uses localhost, and on the server abklen.ru points to 127.0.0.1
    // in /etc/hosts. Safe here because remotePatterns below only allow our own hosts.
    dangerouslyAllowLocalIP: true,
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
      // local docker stand (docker_site)
      {
        protocol: 'http',
        hostname: 'localhost',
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