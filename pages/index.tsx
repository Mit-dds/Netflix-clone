import Image from "next/image";
// import { Geist, Geist_Mono } from "next/font/google";
import Input from "@/components/Input";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export default function Home() {
  return (
    <>
      <div className="relative h-screen w-full bg-[url('/images/hero.png')] bg-no-repeat bg-cover bg-center bg-fixed">
        <div className="absolute inset-0 bg-black/50">
          <nav className="px-12 py-6">
            <Image src="/images/logo.png" alt="Logo" width={100} height={100} />
          </nav>
          <div className="flex justify-center">
            <div className="bg-black/70 p-16 self-center mt-7 rounded-4xl">
              <h2 className="text-white text-4xl mb-8 font-semibold">
                Sign In
              </h2>
              <div className="flex flex-col gap-4">
                <Input />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
