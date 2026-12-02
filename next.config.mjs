import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // Não anuncia a tecnologia do servidor no cabeçalho X-Powered-By (recomendação OWASP:
  // reduz a informação disponível para quem procura versões vulneráveis).
  poweredByHeader: false,
  // O Next injeta no pacote principal um conjunto de polyfills (trimStart, Array.flat/at,
  // Object.fromEntries/hasOwn, Promise.finally...) que todos os navegadores suportados já têm
  // (Chrome/Edge/Firefox 111+, Safari 16.4+). Tirá-los corta ~12 KiB de JavaScript legado no
  // carregamento inicial (alerta "JavaScript legado" do PageSpeed). Só vale para o bundle do navegador.
  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /build[/\\]polyfills[/\\]polyfill-module(\.js)?$/,
          fileURLToPath(new URL("./src/lib/polyfill-vazio.js", import.meta.url)),
        ),
      );
    }
    return config;
  },
  async headers() {
    // Cabeçalhos de segurança HTTP padrão, sem risco de quebrar nada existente (nenhuma API de
    // câmera/mic/geolocalização/pagamento é usada no site, e o site nunca precisa ser embutido em
    // iframe). CSP fica de fora por enquanto — exigiria mapear com precisão todo script inline do
    // Next.js e do JSON-LD para não quebrar a hidratação; ver relatório da tarefa.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
