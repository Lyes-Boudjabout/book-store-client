import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import NotifPopUp from "@/components/NotifPopUp";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Garderobe",
  description: "Garderobe is an online store for buying books online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        <NotifPopUp/>
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
