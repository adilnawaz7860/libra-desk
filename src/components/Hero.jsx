"use client"
import { Playfair_Display, Inter } from 'next/font/google';
import { ShimmerButton } from './magicui/shimmer-button';
import { ShinyButton } from './magicui/shiny-button';
import { TypingAnimation } from './magicui/typing-animation';
import { FlipText } from './magicui/flip-text';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { toast } from 'sonner';
import { useState } from 'react';
import { IconX, IconDoorEnter  } from "@tabler/icons-react";


const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-hero',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
});

export default function Hero() {
  const [open ,setOpen] = useState(false);
  return (
    <section className="flex pt-30  items-center justify-center bg-transparent p-6">
      <div className="max-w-3xl text-center">
        <FlipText className={`${playfair.variable} text-wrap text-md md:text-5xl font-bold text-white`}>
          Your Digital Library
        </FlipText>
        

        <TypingAnimation className={`${inter.variable} mt-4 text-lg text-gray-200`}>
          Manage books, track users, and bring your collection online — all in one place.
        </TypingAnimation>
        <div className="mt-6 flex justify-center gap-4">
        <Dialog open={open} onOpenChange={setOpen}>
         <DialogTrigger asChild>
          <ShinyButton>
            Get Unlimited Access       </ShinyButton>
         </DialogTrigger>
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
                  <Label htmlFor="username-1">Email</Label>
                  <Input id="username-1"  className="bg-transparent border border-[#8B5A2B] py-3 px-4  text-black" name="email" defaultValue="mukesh@gmail.com" />
                </div>
              </div>

              <DialogFooter className="mt-4">
                <DialogClose asChild>
                  <Button variant="outline" className="cursor-pointer" type="button">
                    Cancel <IconX size={24}/>
                  </Button>
                </DialogClose>
                <Button  className="hover:bg-[#5C4033] hover:border-transparent cursor-pointer text-white border bg-[#8B5A2B]" type="submit">Submit <IconDoorEnter size={24}/>
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
            </Dialog>
      
        </div>
      </div>
    </section>
  );
}
