import Document, { Head, Html, Main, NextScript } from 'next/document';
import type { ReactElement } from 'react';

import SeoBase from '@/components/templates/seo-base';

export class CustomDocument extends Document {
  render(): ReactElement {
    return (
      <Html lang="en" className="dark" style={{ background: '#121718' }}>
        <Head>
          <SeoBase />
          {/* Marks JS as available so reveal animations may start hidden. */}
          <script
            dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }}
          />
          {/* Platypi (display serif) isn't in this Next version's next/font catalog. */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Platypi:wght@300;400;600&display=swap"
            rel="stylesheet"
          />
        </Head>

        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default CustomDocument;
