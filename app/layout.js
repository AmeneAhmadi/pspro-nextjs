import localFont from "next/font/local";
import LayoutWrapper from "./ui/components/common/LayoutWrapper";
import "./globals.css";


const yekan = localFont({
  src: "../public/assets/fonts/IRANYekanRegular.woff",
  variable: "--font-yekan",
  // weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "پی اس پرو | خرید کنسول بازی و کامپیوتر و گیم",
  description: "پی اس پرو محلی برای خرید کنسول بازی، کامپیوتر، گیم، پی اس فایو، مانیتور و هر چیزی که مربوط به بازی باشد",
  icons: {
    icon: "/assets/icons/pp.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${yekan.variable} antialiased`}>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
