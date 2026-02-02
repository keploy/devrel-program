import { HomePage } from "@/components/ui/HomePage";
import { About } from "@/components/ui/About";
import { Devrel } from "@/components/ui/Devrel";
import { Community } from "@/components/ui/Community";
import { ApiCommunity } from "@/components/ui/ApiCommunity";
import { Footer } from "../components/ui/Footer"
export default function Home() {
  return (
    <main className="w-full min-h-screen bg-linear-to-br from-[#e6c8b6] via-white to-[#FF914D] flex flex-col items-center p-2">
      <div className="flex flex-col gap-12 py-20">
        <HomePage/>
        <About/>
        <Devrel/>
        <Community/>
        <ApiCommunity/>
        <Footer/>
      </div>
    </main>
  );
}