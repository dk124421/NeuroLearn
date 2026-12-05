import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { BehaviorProvider } from "@/context/BehaviorContext";
import { Toaster } from "react-hot-toast";

const font = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "NeuroLearn | AI-Personalized Course Marketplace",
  description:
    "Discover top-rated engineering, AI, data science, design, cloud, and business courses on NeuroLearn with real-time AI learner behavior insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${font.className} bg-white text-midnight_text antialiased`}>
        <BehaviorProvider>
          <Toaster position="bottom-right" />
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </BehaviorProvider>
      </body>
    </html>
  );
}
