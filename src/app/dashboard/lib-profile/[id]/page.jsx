"use client";
import { useParams } from "next/navigation";
import { getInitials } from "@/lib/initials";
import Image from "next/image";
import { CameraIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Field, Form, Formik } from "formik";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { getLibraryById, updateLibrary } from "@/services/libraryService";
import { Input } from "@/components/ui/input";
import { IconX } from "@tabler/icons-react";
import { toast } from "sonner";
import {motion} from 'framer-motion'

export default function Page() {
  const [library , setLibrary] = useState({});
  const [loading ,setLoading] = useState(false);
  const [open ,setOpen] = useState(false);
  const params = useParams(); // returns { id: '123' } if route is /librarians/123
  const [id ,setId] = useState(params.id);

  useEffect(() => {
    getById()
  },[])

  const getById = async () => {
    try {
      setLoading(true)
        const res = await getLibraryById(id);
    setLibrary(res.data)
    
  } catch (error) {
    console.log(error)
    
  }finally{
    setLoading(false)
  }
  
  }

   if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-l from-amber-700 via-amber-900 to-amber-700">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          {/* Animated Loader */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="w-16 h-16 border-t-4 border-b-4 border-white rounded-full"
          ></motion.div>

          {/* Text Animation */}
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
            className="text-lg text-white font-semibold tracking-wide"
          >
            Checking Admin Access...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
     <div className="">
      

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card">
        <div className="relative w-full  z-20 h-35 md:h-65">
          <Image
            src='/cover.jpg'
            alt="profile cover"
            className="h-full w-full rounded-tl-[10px] rounded-tr-[10px] object-cover object-center"
            width={1300}
            height={1200}
            // style={{
            //   width: "auto",
            //   height: "auto",
            // }}
          />
           <Dialog open={open} onOpenChange={setOpen}>
      {/* Button to open dialog */}
      <DialogTrigger asChild>
         <div className="absolute  bottom-1 right-1 z-10 xsm:bottom-4 xsm:right-4">
            <label
              htmlFor="cover"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-lg  px-[15px] py-[5px] text-body-sm font-medium text-white hover:bg-opacity-90"
            >
             

              <CameraIcon />

              <span>Edit</span>
            </label>
          </div>
      </DialogTrigger>

      {/* Dialog content with Formik */}
      <DialogContent className="sm:max-w-[425px]">
        <Formik
          initialValues={{ libraryName: library.libraryName, email: library.email, password: "" }}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              const res = await updateLibrary(id,values);
              
              console.log(res  , "dataa")

           
              if (res?.success) {
                setLibrary(res?.data);
                toast.success("Library edited successfully");
                  setOpen(false);
               
              
               
              } else {
                toast.error(res.error || "Failed to save changes.");
              }
            } catch (err) {
              toast.error(err?.response?.data?.message);
              console.error(err);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form>
              <DialogHeader className="mb-4">
                <DialogTitle>Edit Profile</DialogTitle>
             
              </DialogHeader>

              <div className="grid gap-4">
                {/* Library Name */}
                <div className="grid gap-3">
                  <Label htmlFor="libraryName">Library Name</Label>
                  <Field
                    as={Input}
                    id="libraryName"
                    name="libraryName"
                    className="bg-transparent border border-[#8B5A2B] py-3 px-4 text-black"
                    placeholder="Enter library name"
                  />
               
                
                </div>

                {/* Email */}
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Field
                    as={Input}
                    id="email"
                    name="email"
                    type="email"
                    className="bg-transparent border border-[#8B5A2B] py-3 px-4 text-black"
                    placeholder="Enter email"
                  />
                 
                </div>

                {/* Password */}
                <div className="grid gap-3">
                  <Label htmlFor="password">Password</Label>
                  <Field
                    as={Input}
                    id="password"
                    name="password"
                   
                    className="bg-transparent border border-[#8B5A2B] py-3 px-4 text-black"
                    placeholder="Enter password"
                  />
              
                </div>
              </div>

              <DialogFooter className="mt-4">
                <DialogClose asChild>
                  <Button variant="outline" className="cursor-pointer" type="button">
                    Cancel <IconX size={30} />
                  </Button>
                </DialogClose>
                <Button
                  className="hover:bg-[#5C4033] hover:border-transparent cursor-pointer text-white border bg-[#8B5A2B]"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </DialogFooter>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
        
        </div>
      <div className="px-4 pb-6 text-center lg:pb-8 xl:pb-11.5">
      <div className="relative z-30 mx-auto -mt-22 h-30 w-full max-w-30 rounded-full bg-white/20 p-1 backdrop-blur sm:h-44 sm:max-w-[176px] sm:p-3">
        <div className="relative drop-shadow-2 flex items-center justify-center overflow-hidden rounded-full bg-primary text-white text-4xl font-bold h-full w-full">{getInitials(library?.libraryName)}</div>
      </div>

      <div className="mt-8">
        <h3 className="mb-1 text-heading-6 capitalize font-bold text-primary">
          {library?.name || library?.libraryName}
        </h3>
        <p className="font-medium  text-body-sm text-muted-foreground">
         {library?.email}
        </p>
          <p className="font-medium  text-body-sm text-muted-foreground">
         {library?.role}
        </p>

     {/* <SocialAccounts /> */}
      </div>
    </div>
      </div>
    
    </div>
  )
}
