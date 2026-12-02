import { Html, Head, Main, NextScript, DocumentProps } from 'next/document'

// Pages with a URL per language set <html lang> from their path: the Spanish guides live under /guias.
export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  const lang = __NEXT_DATA__.page.includes('/guias') ? 'es' : 'en'
  return (
    <Html lang={lang}>
      <Head>
        <script
          defer
          src="https://umami.mardeleva.synology.me/script.js"
          data-website-id="2f85967f-f2b6-4762-922a-2e7aacaa7daa"
        ></script>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
