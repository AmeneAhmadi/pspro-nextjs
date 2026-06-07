"use client";

import { ReduxProvider } from "@/app/store/provider";
import AuthProvider from "./AuthProvider";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";

export default function LayoutWrapper({ children }) {
  return (
    <>
      <ReduxProvider>
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </ReduxProvider>
    </>
  );
}
