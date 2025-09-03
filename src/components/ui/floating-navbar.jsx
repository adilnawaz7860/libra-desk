"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";
import { Label } from "./label";
import { Input } from "./input";
import { toast } from "sonner";

export const FloatingNav = ({ navItems, className }) => {
    const [open, setOpen] = useState(false);
  // Handle keyboard accessibility: Enter and Space to trigger click
  const handleKeyDown = (e, onClick) => {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
  <motion.div
  initial={{ opacity: 0, y: -50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
  className={cn(
    "flex max-w-xl fixed bottom-10 md:bottom-auto md:top-10 inset-x-0 mx-auto border border-transparent dark:border-white/[0.2] rounded-full bg-white/30 dark:bg-black/30 backdrop-blur-md shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.2),0px_1px_0px_0px_rgba(25,28,33,0.1),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] pr-2 pl-8 py-2 items-center justify-center space-x-4",
    className
  )}
>
  {/* content */}


      {navItems.map((navItem, idx) => (
        <div
          key={`link-${idx}`}
          role="button"
          tabIndex={0}
          onClick={navItem.onClick}
          onKeyDown={(e) => handleKeyDown(e, navItem.onClick)}
          className="relative w-full cursor-pointer dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500"
        >
          {/* If you want to show icons, uncomment below */}
          {/* <span className="block sm:hidden text-white">{navItem.icon}</span> */}
          <span className="text-white text-sm">{navItem.name}</span>
        </div>
      ))}
      <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
         <Button className="border bg-transparent cursor-pointer whitespace-nowrap text-sm font-medium relative border-neutral-200 dark:border-white/[0.2] text-white px-4 py-2 rounded-full">
        Get Access
      </Button>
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
       name="libraryName" defaultValue="Pedro Duarte" />
                      </div>
                      <div className="grid gap-3">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email"  className="bg-transparent border border-[#8B5A2B] py-3 px-4  text-black" name="email" defaultValue="@peduarte" />
                      </div>
                    </div>
      
                    <DialogFooter className="mt-4">
                      <DialogClose asChild>
                        <Button variant="outline" className="" type="button">
                          Cancel
                        </Button>
                      </DialogClose>
                      <Button  className="hover:bg-[#5C4033] hover:border-transparent cursor-pointer text-white border bg-[#8B5A2B]" type="submit">Save changes</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
    </motion.div>
  );
};
