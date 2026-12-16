import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import PrimaryNav from "@/components/site/PrimaryNav";
import SiteFooter from "@/components/site/SiteFooter";
import { ACCOUNTS } from "./content";
import "./globals.css";

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'Daniel "Ludo" DeAnda',
    template: '%s | Daniel "Ludo" DeAnda',
  },
  // description: '', TODO
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html
    lang="en"
    data-theme="dark"
    data-scroll-behavior="smooth"
    className={`${mulish.variable} h-full font-sans antialiased motion-safe:scroll-smooth`}
  >
    <body className="flex min-h-full min-w-84 flex-col bg-base-300">
      <PrimaryNav />
      <div className="relative z-10 flex flex-1 flex-col rounded-b-page bg-base-100 shadow-page">
        {children}
      </div>
      <SiteFooter
        contactLinks={[ACCOUNTS.email, ACCOUNTS.linkedIn]}
        codeLinks={[ACCOUNTS.gitHub, ACCOUNTS.codePen]}
        communityLinks={[ACCOUNTS.discord, ACCOUNTS.reddit]}
      />
    </body>
  </html>
);

export default RootLayout;
