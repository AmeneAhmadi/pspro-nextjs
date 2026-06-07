"use client";
import { Provider } from "react-redux";
import { store } from "@/app/store/store";
import { SessionProvider } from "next-auth/react";
export default function AuthProvider({ children }) {
  return (
    <SessionProvider>
      <Provider store={store}>{children}</Provider>
    </SessionProvider>
  );
}
