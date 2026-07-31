import Header from "@/modules/shared/components/Header";
import Footer from "@/modules/shared/components/Footer";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface">
        <Header />
        <div className="p-lg">{children}</div>

        <Footer />
      </body>
    </html>
  );
}
