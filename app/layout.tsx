import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hack Me Not — The digital fixer",
  description: "Clear, discreet digital problem-solving for individuals and small businesses."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
