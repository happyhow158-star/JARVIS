import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"JARVIS — Your AI, amplified",description:"A personal all-in-one AI assistant."};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
