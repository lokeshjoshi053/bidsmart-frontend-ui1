import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import ReactQueryProvider from "@/context/reactQueryProvider";
import { ReduxProvider } from "@/redux/provider";
import PrivyWrapper from "@/context/privy";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import ChatbotWrapper from "@/context/chatbotWrapper";
import "./globals.css";

export const metadata: Metadata = {
  title: "BidSmart",
  description:
    "BidSmart is the ultimate penny auction platform for NFTs and digital assets. Bid, win, and earn daily rewards and commissions. BidSmart makes winning easy and rewarding!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className="overflow-x-hidden ">
        <PrivyWrapper>
          <ReactQueryProvider>
            <ReduxProvider>
              <ChatbotWrapper>
                <Header />
                <div className="min-h-screen bg-pageGradient">{children}</div>
                <Toaster />
                <Footer />
              </ChatbotWrapper>
            </ReduxProvider>
          </ReactQueryProvider>
        </PrivyWrapper>
      </body>
    </html>
  );
}
