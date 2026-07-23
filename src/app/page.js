import Hero from "@/components/sections/Hero";
import Result from "@/components/sections/Result";
import Letter from "@/components/sections/Letter";
import FirstLine from "@/components/sections/FirstLine";
import Roadmap from "@/components/sections/Roadmap";
import Gallery from "@/components/sections/Gallery";
import Footer from "@/components/sections/Footer";
import SideNav from "@/components/ui/SideNav";
import ScrollSkew from "@/components/ui/ScrollSkew";
import Intro from "@/components/ui/Intro";

export default function Home() {
  return (
    <>
      <Intro />
      <ScrollSkew />
      {/* SideNav خارج الغلاف المائل: transform يكسر position:fixed */}
      <SideNav />
      <main>
        {/* الميلان مقسوم لغلافين حول Roadmap: القسم الأفقي يحتاج sticky،
            و sticky ينكسر تحت أي transform (الميلان). كلا الغلافين
            يقرآن نفس --skew فيميلان متزامن بلا فاصل مرئي. */}
        <div className="skew-scroll">
          <Hero />
          <Result />
          <Letter />
          <FirstLine />
        </div>

        <Roadmap />

        <div className="skew-scroll">
          <Gallery />
        </div>
      </main>
      <Footer />
    </>
  );
}
