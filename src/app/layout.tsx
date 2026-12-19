import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GhostPayback — AI Bill-Split & IOU Memory Agent powered by Hindsight",
  description:
    "Developer-grade demo of an AI bill-split, subscription, and IOU memory agent powered by Hindsight retain(), recall(), and reflect() memory primitives.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full bg-[#09090b] text-zinc-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col">
        {children}
      </body>
    </html>
  );
}
