import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import { RegistraServiceWorker } from "@/components/registra-service-worker";

import "./globals.css";

// Inter é a família de UI. JetBrains Mono só aparece em eyebrow, label de
// formulário, badge, timer e metadado — nunca em corpo de texto (doc 04).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // O nome da aba é sempre "Reps Club" (pedido do Otávio, 05/10): nenhuma página
  // define título próprio. Uma página que voltar a definir troca o nome da aba.
  title: "Reps Club",
  description:
    "Clube de desafios e diário de treino de musculação: registre o treino com foto e cargas, pontue a cada dia e desafie a sua turma.",
  // O iOS não lê o manifest: o nome da tela inicial sai daqui, e o ícone de
  // `app/apple-icon.png`. Os ícones são todos por convenção de arquivo
  // (`favicon.ico`, `icon.svg`, `apple-icon.png`): um `icons` aqui **substitui**
  // a lista que o Next monta a partir deles, e foi assim que o `icon.svg` ficou
  // de fora da página na primeira tentativa (02/10).
  appleWebApp: {
    capable: true,
    title: "Reps Club",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  // O app roda em tela cheia no celular; o menu de baixo respeita a
  // safe-area do iPhone.
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        {children}
        <RegistraServiceWorker />
      </body>
    </html>
  );
}
