import CTASection from "@/components/cta-section";
import FeatureSection from "@/components/features-section";
import Footer from "@/components/footer";
import { Header } from "@/components/Header";
import Hero from "@/components/Hero";
import { Testimonial } from "@/components/testimonial";

export default function Home() {
  return (
   
        <div id="home"  className="stripe-bg pt-10 w-full">
                <Header />
  

      <div className="p-3.5 mb-8  flex justify-between items-center">
      <div className="text-white fixed pt-8"><img className="w-40 h-40" alt="logo" src="./logo.png"/></div>
         
      </div>
      <div className="pt-12">
        <Hero/>
      </div>
      <FeatureSection/>
      <Testimonial/>
      <CTASection/>
    
        <Footer/>
    

    
          
    
    
    
     </div>



  );
}
