import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#06070a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://satya-new-portfolio.vercel.app"),
  title: "Satya Eesa | VLSI & RTL Design, Embedded Robotics & Deep Learning",
  description:
    "Portfolio of Satya Eesa, B.Tech ECE undergraduate at IIIT Sri City (CGPA 9.05/10). Featuring Verilog RTL design, closed-loop PID robotics, autonomous rovers, TensorFlow/Keras deep learning benchmarks, leadership, and certifications.",
  keywords: [
    "Satya Eesa",
    "IIIT Sri City",
    "VLSI Design",
    "RTL Design",
    "Verilog HDL",
    "Icarus Verilog",
    "GTKWave",
    "Xilinx Vivado",
    "ESP32-S3",
    "Self-Balancing Robot",
    "PID Control",
    "Autonomous Rover",
    "Deep Learning",
    "TensorFlow",
    "Keras",
    "MobileNetV2"
  ],
  authors: [{ name: "Satya Eesa", url: "https://satya-new-portfolio.vercel.app" }],
  creator: "Satya Eesa",
  openGraph: {
    title: "Satya Eesa | VLSI & RTL Design, Embedded Robotics & Deep Learning",
    description:
      "B.Tech ECE undergraduate at IIIT Sri City (CGPA 9.05/10) building digital VLSI architectures, embedded robotics with PID control, and applied deep learning models.",
    url: "https://satya-new-portfolio.vercel.app",
    siteName: "Satya Eesa Portfolio",
    images: [
      {
        url: "/images/Satya_sq_pic.png",
        width: 800,
        height: 800,
        alt: "Satya Eesa",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans bg-slate-50 dark:bg-[#07090e] text-slate-900 dark:text-slate-100 antialiased selection:bg-indigo-500/30 selection:text-white transition-colors duration-300`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
