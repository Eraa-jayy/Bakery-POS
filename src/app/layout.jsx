import { Roboto } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/auth-provider";

const roboto = Roboto({
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata = {
  title: "Hela POS - Modern Point of Sale",
  description: "A professional point of sale system for optimized food, retail, and bakery operations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${roboto.variable} antialiased h-full`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
