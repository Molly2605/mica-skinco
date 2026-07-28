import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { Benefits } from "@/components/sections/benefits";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Results } from "@/components/sections/results";
import { Services } from "@/components/sections/services";
import { Skincare } from "@/components/sections/skincare";
import { Testimonials } from "@/components/sections/testimonials";

const localBusiness = {
  "@context": "https://schema.org", "@type": "HealthAndBeautyBusiness", name: "Micaela Skinco", description: "Cosmetología profesional y skincare personalizado.", areaServed: "Buenos Aires, Argentina", priceRange: "$$", url: "https://micaelaskinco.com", sameAs: ["https://instagram.com/"], contactPoint: { "@type": "ContactPoint", contactType: "appointments", availableLanguage: "Spanish" },
};

export default function Home() {
  return <><Navbar /><main><Hero /><About /><Services /><Process /><Benefits /><Skincare /><Results /><Testimonials /><Faq /><Cta /></main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} /></>;
}
