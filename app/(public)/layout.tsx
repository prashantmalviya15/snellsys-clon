
import "../globals.css";
import LayoutProvider from "@/components/layouts/layoutProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <LayoutProvider>{children}</LayoutProvider>
    </>
  );
}
