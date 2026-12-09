import type { Metadata } from "next";
import { Oswald, Roboto } from "next/font/google";
import "./globals.css";

//Components
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-oswald",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "GymCore",
  description: "Your ultimate destination for fitness and health.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // <html
    //   lang="en"
    //   className={`${oswald.variable} ${roboto.variable} h-full antialiased`}
    // >
    <html lang="en" className="bg-gray-200">
      {/* <body className="min-h-full flex flex-col"> */}
      <body
        className={`${oswald.variable} ${roboto.variable} w-full max-w-[1920px] mx-auto bg-white`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
