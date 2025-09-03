import { Accessibility, Book, BookAIcon, User2 } from "lucide-react";
import { MagicCard } from "./magicui/magic-card";
import { CardDemo } from "./ui/CardDemo";
import { CardHoverEffectDemo } from "./ui/CardHoverEffectDemo";
import { HoverEffect } from "./ui/card-hover-effect";
import { IconAccessPoint } from "@tabler/icons-react";
import { FeaturesSectionDemo } from "./ui/features-section-demo";
import { Playfair_Display, Inter } from "next/font/google";


const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-hero",
});

export default function FeatureSection() {
 const features = [
    {
    desc: "Sort and categorize books effortlessly with smart tagging and filters.",
       title: "Organize Your Collection",
      icon: <Book className="h-10 w-10" />,
    },
    {
         desc: "Control access with custom roles and keep track of every user.",

      title: "Manage Users & Roles",
      icon: <User2 className="h-10 w-10" />,
    },
    {
           desc: "Use LibraDesk from any device — your library, always in your pocket.",

      title: "Access Anywhere",
      icon: (
        <IconAccessPoint className="h-10 w-10" />
      ),
    },
  ];

    

  return (
    <section id="features"  className="">
      
      <div className="px-8 min-h-[400px] pt-30 flex justify-center items-center flex-col">
      <div className="flex justify-center items-center">
       <h2 className={`text-white hover:border-r-1 border border-r-6 px-4 p-2 border-white rounded-full text-center text-2xl mb-12 ${playfair.variable}  w-full font-semibold`}>Features</h2>


   </div>
     
      
             <FeaturesSectionDemo items={features}/>
      </div>
    </section>
  );
}
