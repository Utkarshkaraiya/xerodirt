import './globals.css';
import Script from 'next/script';
import { Inter, Noto_Sans_Devanagari } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import RevealOnScroll from '@/components/RevealOnScroll';
import { CartProvider } from '@/context/CartContext';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: '--font-devanagari',
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  preload: false,
});

export const metadata = {
  title: 'XeroDirt — Professional Cleaning Services in Pune & Bangalore',
  description: 'On-demand washroom, kitchen, flat, and home cleaning services in Pune & Bangalore. Affordable, professional, and reliable. Book trained home cleaning experts online.',
  icons: {
    icon: '/xerodirt-favicon.ico',
  },
  keywords: 'cleaning services pune, cleaning services bangalore, washroom cleaning, flat cleaning, kitchen cleaning, home cleaning, xerodirt',
  openGraph: {
    title: 'XeroDirt — Professional Cleaning Services in Pune & Bangalore',
    description: 'Professional cleaning. Trusted people. Honest prices. Book home, bathroom, and kitchen cleaning in Pune & Bangalore.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'XeroDirt',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoDevanagari.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/xerodirt-favicon.ico" />
      </head>

      <body className="flex min-h-screen flex-col bg-[#F8F7F1] font-sans text-[#202520] antialiased selection:bg-[#C7E86B] selection:text-[#174C38]">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <RevealOnScroll />
        </CartProvider>

        {/* Google tag (gtag.js) */}
        <Script 
          src="https://www.googletagmanager.com/gtag/js?id=AW-18462388198" 
          strategy="afterInteractive" 
        />
        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18462388198');
          `}
        </Script>

        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          if (!window.__xdMetaPixelInitialized) {
            window.__xdMetaPixelInitialized = true;
            fbq('init', '4293199580939619');
            fbq('track', 'PageView');
          }
        `}}
        />
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }} src="https://www.facebook.com/tr?id=4293199580939619&ev=PageView&noscript=1" />
        </noscript>
        {/* End Meta Pixel Code */}


            <script src="https://app.agentive.co.in/widget/cmuqzlbz3001306l4wgqr5hop.js"></script>

      </body>
    </html>
  );
}
