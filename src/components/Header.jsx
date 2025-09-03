"use client";
import { IconHome, IconMessage, IconUser } from "@tabler/icons-react";
import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ErrorMessage, Field, Formik, Form } from "formik";
import * as Yup from "yup";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
import { IconX, IconDoorEnter  } from "@tabler/icons-react";
import { adminLogin } from "@/services/authService";
import { routerServerGlobal } from "next/dist/server/lib/router-utils/router-server-context";
import { useRouter } from "next/navigation";

 const navItems = [
    {
      name: "Home",
      link: "#",
      icon: <IconHome className="h-4 w-4 text-white" />,
      onClick: (e) => {
        e.preventDefault();
        document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      name: "Features",
      link: "#",
      icon: <IconUser className="h-4 w-4 text-white" />,
      onClick: (e) => {
        e.preventDefault();
        const el = document.getElementById("features");
        if (el) {
          window.scrollTo({
            top: el.offsetTop - 100, // adjust offset for fixed nav if needed
            behavior: "smooth",
          });
        }
      },
    },
    {
      name: "Contact",
      link: "#",
      icon: <IconMessage className="h-4 w-4 text-white" />,
      onClick: (e) => {
        e.preventDefault();
        const el = document.getElementById("footer"); // FIXED here
        if (el) {
          window.scrollTo({
            top: el.offsetTop - 20,
            behavior: "smooth",
          });
        }
      },
    },
  ];

export function Header() {
  const router = useRouter();
    const [open, setOpen] = useState(false);
    const [loading ,setLoading] = useState(false);
      const [showPassword, setShowPassword] = useState(false);

    // Handle keyboard accessibility: Enter and Space to trigger click
    const handleKeyDown = (e, onClick) => {
      if (onClick && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        onClick(e);
      }
    };

  const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

  
 

  return (
     <motion.div
  initial={{ opacity: 0, y: -50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
  className={cn(
    "flex max-w-xl fixed bottom-10 md:bottom-auto md:top-10 inset-x-0 mx-auto border border-transparent dark:border-white/[0.2] rounded-full bg-white/30 dark:bg-black/30 backdrop-blur-md shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.2),0px_1px_0px_0px_rgba(25,28,33,0.1),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] pr-2 pl-8 py-2 items-center justify-center space-x-4",
   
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
         <Button  className="border cursor-pointer  bg-transparent pointer whitespace-nowrap text-sm font-medium relative border-neutral-200 dark:border-white/[0.2] text-white px-4 py-2 rounded-full">
        Sign In
      </Button>
      </DialogTrigger>
     <DialogContent className="sm:max-w-[425px]">
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={async(values, { resetForm }) => {
           try{
            setLoading(true);
            const res = await adminLogin(values)
            if(res.token){
              sessionStorage.setItem("adminToken", res.token);
               sessionStorage.setItem("role", res.user.role);
               setOpen(false);
               resetForm();
               router.push("/dashboard")
            }

           }catch(err){
            console.log(err)
           }finally{
            setLoading(false);
           }
        }}
      >
        {({ handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            <DialogHeader className="mb-4">
              <DialogTitle>Login to LibraDesk</DialogTitle>
              <DialogDescription>Enter your credentials to continue.</DialogDescription>
            </DialogHeader>

            <div className="grid gap-4">
              {/* Email */}
              <div className="grid gap-1">
                <Label htmlFor="email">Email</Label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  as={Input}
                  className="bg-transparent placeholder:text-black border border-[#8B5A2B] py-3 px-4 text-black"
                />
                 <div className="min-h-[1.25rem]">
                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-red-500 text-sm"
                />
                </div>
              </div>

              {/* Password */}
              <div className="grid gap-1 relative">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Field
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="********"
                    as={Input}
                    className="bg-transparent placeholder:text-black   border border-[#8B5A2B] py-3 px-4 pr-10 text-black"
                  />
                  {/* Eye icon */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <IconEyeOff size={18} /> : <IconEye size={18} />}
                  </button>
                </div>
                 <div className="min-h-[1.25rem]">
    <ErrorMessage
      name="password"
      component="p"
      className="text-red-500 text-sm"
    />
  </div>
              </div>
            </div>

            <DialogFooter className="mt-4 w-full">
              {/* <DialogClose asChild>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </DialogClose> */}
              <Button
              disabled={loading}
                type="submit"
                className="hover:bg-[#5C4033] cursor-pointer hover:border-transparent text-white flex justify-center items-center w-full border bg-[#8B5A2B]"
              >
            
                {loading ? "Logging In" :"Login"}   <IconDoorEnter  size={30} />
              </Button>
            </DialogFooter>
          </Form>
        )}
      </Formik>
    </DialogContent>
              </Dialog>
    </motion.div>
  )
}
