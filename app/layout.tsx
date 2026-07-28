import type { Metadata } from "next";
import "../styles/globals.css";
import "../styles/loader.css";

export const metadata: Metadata = { title: "RYZE Digital | Build brands that rise", description: "Premium digital experiences, websites and AI automation for ambitious businesses.", icons: { icon: "/icon.svg" }, openGraph: { title: "RYZE Digital", description: "Build brands that rise." } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
