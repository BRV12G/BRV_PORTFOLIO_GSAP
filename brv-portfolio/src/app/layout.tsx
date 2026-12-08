import type { Metadata } from "next";
import { Lato, Playfair_Display } from "next/font/google";
import { SiteHeader } from "../components/site-header";
import { NameIntro } from "../components/name-intro";
import { PageTransitionProvider } from "../components/page-transition-provider";
import { ThemeProvider } from "../components/theme-provider";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Bhairavi Gawas | Software Developer Portfolio",
  description: "The portfolio of Bhairavi Gawas, a software developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <PageTransitionProvider>
            <NameIntro>
              <SiteHeader />
              {children}
            </NameIntro>
          </PageTransitionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
