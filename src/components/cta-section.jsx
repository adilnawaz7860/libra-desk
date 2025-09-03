"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Playfair_Display, Inter } from "next/font/google";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { useState } from "react";
import { IconX, IconDoorEnter  } from "@tabler/icons-react";
import { toast } from "sonner";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-hero",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
});

export default function CTASection() {
  const [open ,setOpen] = useState(false);

  return (
    <section className="bg-[#8B5A2B] min-h-[400px] flex flex-col justify-center items-center px-6 text-center overflow-hidden">
      <motion.h2
        className={`text-3xl ${playfair.variable} sm:text-4xl font-bold text-white mb-4`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Join LibraDesk Today
      </motion.h2>

      <motion.p
        className={`${inter.variable} text-gray-100 mb-8`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        viewport={{ once: true }}
      >
        Manage your library smarter — sign up now and get instant access.
      </motion.p>

      <motion.div className="pb-0.5" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
        <Dialog open={open} onOpenChange={setOpen}>
          {/* Button to open dialog */}
          <DialogTrigger asChild>
            <Button
              type="button"
              className="bg-transparent hover:border-transparent cursor-pointer border px-6 py-3 text-white font-semibold hover:bg-[#5C4033] transition"
            >
              Get Access Now <ArrowRight />
            </Button>
          </DialogTrigger>

          {/* Dialog content with form */}
          <DialogContent className="sm:max-w-[425px]">
            <form
                 onSubmit={async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = {
      libraryName: formData.get("libraryName"),
      email: formData.get("email"),
    };

    try {
      const res = await fetch("/api/library", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Your Request for access have been sent");
          setOpen(false);
      } else {
        toast.error("Failed to save changes.");
          setOpen(false);
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message);
        setOpen(false);
    }
  }}
            >
              <DialogHeader className="mb-4">
                <DialogTitle>Welcome to LibraDesk</DialogTitle>
                <DialogDescription>
                  Enter your details to get access.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="libraryName">Library Name</Label>
                  <Input id="libraryName"             className="bg-transparent border border-[#8B5A2B] py-3 px-4  text-black"
 name="libraryName" defaultValue="Mukesh Kumar" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email"  className="bg-transparent border border-[#8B5A2B] py-3 px-4  text-black" name="email" defaultValue="mukesh@gmail.com" />
                </div>
              </div>

              <DialogFooter className="mt-4">
                <DialogClose asChild>
                  <Button variant="outline" className="cursor-pointer" type="button">
                    Cancel <IconX size={30}/>
                  </Button>
                </DialogClose>
                <Button  className="hover:bg-[#5C4033] hover:border-transparent cursor-pointer text-white border bg-[#8B5A2B]" type="submit">Submit <IconDoorEnter size={30}/></Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </motion.div>
    </section>
  );
}
