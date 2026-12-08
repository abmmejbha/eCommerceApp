import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Logo from "@/components/Logo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL),
  title: {
    default: "Gizmora",
    template: "%s | Gizmora",
  },
  description: "Online shop in Bangladesh. Order now with cash on delivery.",
  openGraph: {
    siteName: "gizmorabd.com",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="bg-brand-navy">
          <div className="mx-auto flex h-16 max-w-5xl items-center px-6">
            <Link href="/" aria-label="Gizmora home">
              <Logo height={32} />
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
