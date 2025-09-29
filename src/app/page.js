import Faq from "@/Component/faq";
import Footer from "@/Component/footer";
import GetInTouchSection from "@/Component/gettouch";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Faq />
      <GetInTouchSection />
      <Footer />
    </div>
  );
}
