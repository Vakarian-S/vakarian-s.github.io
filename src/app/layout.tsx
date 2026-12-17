import type { Metadata } from "next";
import { Barlow_Semi_Condensed, Grenze_Gotisch } from "next/font/google";
import "./globals.css";
import SvgDefs from "@/components/ui/SvgDefs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Display font for the name and headings
const grenze = Grenze_Gotisch({
    variable: "--font-grenze",
    weight: ["600", "800"],
    subsets: ["latin"],
});

// Body font for everything else
const barlow = Barlow_Semi_Condensed({
    variable: "--font-barlow",
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://vakarian-s.github.io"),
    title: "Sebastian Villarroel's Portfolio",
    description: "I build game engines, rendering code and gameplay systems in C++.",
    openGraph: {
        title: "Sebastian Villarroel's Portfolio",
        description: "I build game engines, rendering code and gameplay systems in C++.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        // The font variables sit on <html>, so the :root tokens in globals.css can read them
        <html lang="en" suppressHydrationWarning className={`${grenze.variable} ${barlow.variable}`}>
        <head>
            <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        </head>
        <body className="antialiased">
        <SvgDefs />
        <Header />
        <main>{children}</main>
        <Footer />
        </body>
        </html>
    );
}
