import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Synaptic — AI Agents, Skills & Workflows Multi-Plataforma",
  description:
    "Construímos AI agents, skills e workflows para opencode, Claude, Gemini e Codex. Consultoria personalizada + marketplace de assets prontos.",
  openGraph: {
    title: "Synaptic — AI Agents Multi-Plataforma",
    description:
      "Construímos AI agents, skills e workflows para opencode, Claude, Gemini e Codex.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
