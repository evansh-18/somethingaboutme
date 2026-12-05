import type { Metadata } from "next";
import { Michroma, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

const michroma = Michroma({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Devansh Indoriya — The Maverick of the Unwritten",
  description: "Some roads are planned. His was carried.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.className} ${michroma.variable} ${outfit.variable} antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        {children}
      </body>
    </html>
  );
}
