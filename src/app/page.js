import Hero from "@/components/sections/Hero";
import Result from "@/components/sections/Result";
import Letter from "@/components/sections/Letter";
import FirstLine from "@/components/sections/FirstLine";
import Gallery from "@/components/sections/Gallery";
import Footer from "@/components/sections/Footer";
import SideNav from "@/components/ui/SideNav";
import ScrollSkew from "@/components/ui/ScrollSkew";

export default function Home() {
  return (
    <>
      <ScrollSkew />
      {/* SideNav خارج الغلاف المائل: transform يكسر position:fixed */}
      <SideNav />
      <main className="skew-scroll">
        <Hero />
        <Result />
        <Letter />
        <FirstLine />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
