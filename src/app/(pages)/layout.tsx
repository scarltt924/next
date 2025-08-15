import { Header } from "@/components";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="flex">
        <Header/>
        <main>
          {children}
        </main>
      </div>
    </>
  );
}
