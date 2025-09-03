"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { RiDeleteBin3Line } from "react-icons/ri";
import { TbEdit } from "react-icons/tb";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { useEffect, useState } from "react";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { IconX, IconDoorEnter  } from "@tabler/icons-react";
import { toast } from "sonner";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { getAllLibraries, updateStatus , deleteLibrary } from "@/services/libraryService";
import TableSkeleton from "./TableSkeleton";
import Link from "next/link";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import useStatusStore from "@/store/statusStore";


const validationSchema = Yup.object({
  libraryName: Yup.string().required("Library Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

export default function LibraryTable() {
    const {setActiveStatus}  = useStatusStore()

 const [libraries, setLibraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [limit , setLimit] = useState(10);
  const [currentPage , setCurrentPage] = useState(1);
   const [totalPages , setTotalPages] = useState(1);
  const [status , setStatus] = useState('all');
  const [search , setSearch] = useState('');
   const [open ,setOpen] = useState(false);

  useEffect(() => {
    
    const fetchLibraries = async () => {
      try {
        const res = await getAllLibraries(currentPage , limit , status ,search);
        console.log(res , "response")
        setTotalPages(res.totalPages)
    
        setLibraries(res.data); // because your API returns { success, data }
      } catch (error) {
        console.error("Error fetching libraries:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLibraries();
  }, [limit , currentPage ,search , status]);

   const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));


const toggleStatus = async (id, currentStatus) => {
  try {
    const newStatus = currentStatus === "Active" ? "Inactive" : "Active";

    await updateStatus(id, { status: newStatus });

    setLibraries((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, status: newStatus } : item
      )
    );

    toast.success(`Status updated to ${newStatus}`);
    setActiveStatus()
  } catch (error) {
    console.error("Error updating status:", error);
    toast.error("Failed to update status");
  }
};

// currentPage = active page
// totalPages = total number of pages
const getCenterPages = (currentPage, totalPages) => {
  const pages = [];
  const maxCenter = 3; // number of center pages to show
  let start = Math.max(2, currentPage - 1); // start from 2 because 1 is shown separately
  let end = Math.min(totalPages - 1, currentPage + 1); // leave last page for totalPages

  // Adjust if near start
  if (currentPage === 1) end = Math.min(totalPages - 1, 3);
  // Adjust if near end
  if (currentPage === totalPages) start = Math.max(2, totalPages - 2);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
};


const handleDelete = async (id) => {
  try {
    await deleteLibrary(id); // Call your delete API

    toast.success("Librarian deleted successfully");
    setActiveStatus(); // toggle global state if needed

    // Fetch updated libraries
    const updated = await getAllLibraries(currentPage, limit, status, search);

    setLibraries(updated.data);
    setTotalPages(updated.totalPages);

    // If current page is now beyond totalPages, adjust it
    if (currentPage > updated.totalPages) {
      setCurrentPage(updated.totalPages || 1); // fallback to page 1 if no data
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to delete");
  }
};



  return (
    <div className="rounded-md border bg-white ">
   <div className="flex justify-between items-center p-4 border-amber-900 rounded-t-md">
  {/* Search Bar */}
<div className="flex flex-wrap items-center gap-3">
  {/* Search Box */}
  <div className="flex items-center gap-2 bg-white rounded-md px-3 py-1 shadow-sm w-64">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="w-5 h-5 text-gray-500"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
      />
    </svg>
    <input
      type="text"
      placeholder="Search by name or email..."
      className="flex-1 p-2 outline-none bg-transparent text-sm"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>

  {/* Status Filter */}
  <select
    value={status}
    onChange={(e) => setStatus(e.target.value)}
    className="bg-white rounded-md px-3 py-2.5 text-sm shadow-sm border border-gray-300 outline-none"
  >
    <option value="all">All Status</option>
    <option value="Active">Active</option>
    <option value="Inactive">Inactive</option>
  
  </select>
</div>



  {/* Add Button */}
  <Dialog open={open} onOpenChange={setOpen}>
      {/* Button to open dialog */}
      <DialogTrigger asChild>
        <Button
          type="button"
          className="bg-primary hover:border-transparent cursor-pointer border px-6 py-3 text-white font-semibold hover:bg-blue-200 transition"
        >
          Add Library 
        </Button>
      </DialogTrigger>

      {/* Dialog content with Formik */}
      <DialogContent className="sm:max-w-[425px]">
        <Formik
          initialValues={{ libraryName: "", email: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              const res = await fetch("/api/library-shop", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
              });

              const data = await res.json();
              if (res.ok) {
                toast.success("Library Shop added successfully");
                resetForm();
                 const updated = await getAllLibraries();
  setLibraries(updated.data); 
    setTotalPages(updated.totalPages);
  // ✅ update UI
                setOpen(false);
               
              } else {
                toast.error(data.error || "Failed to save changes.");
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
                <DialogTitle>Welcome to LibraDesk</DialogTitle>
                <DialogDescription>
                  Enter your details to get access.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4">
                {/* Library Name */}
                <div className="grid gap-3">
                  <Label htmlFor="libraryName">Library Name</Label>
                  <Field
                    as={Input}
                    id="libraryName"
                    name="libraryName"
                    className="bg-transparent placeholder:text-black border border-[#8B5A2B] py-3 px-4 text-black"
                    placeholder="Enter library name"
                  />
                  <div className="min-h-4">
                      <ErrorMessage name="libraryName" component="div" className="text-red-500 text-sm" />
                  </div>
                
                </div>

                {/* Email */}
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Field
                    as={Input}
                    id="email"
                    name="email"
                    type="email"
                    className="bg-transparent placeholder:text-black  border border-[#8B5A2B] py-3 px-4 text-black"
                    placeholder="Enter email"
                  />
                   <div className="min-h-4">
                      <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                  </div>
                </div>

                {/* Password */}
                <div className="grid gap-3">
                  <Label htmlFor="password">Password</Label>
                  <Field
                    as={Input}
                    id="password"
                    name="password"
                    type="name"
                    className="bg-transparent placeholder:text-black border border-[#8B5A2B] py-3 px-4 text-black"
                    placeholder="Enter password"
                  />
                 <div className="min-h-4">
                      <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />
                  </div>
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

    <Table className="w-full border border-gray-200 rounded-lg overflow-hidden">
  <TableHeader className="bg-primary sticky text-white">
    <TableRow>
      <TableHead className="px-4 py-3 text-white font-semibold">
        Library ID
      </TableHead>
      <TableHead className="px-4 py-3 text-white font-semibold">
        Library Name
      </TableHead>
         <TableHead className="px-4 py-3 text-white font-semibold">
        Role
      </TableHead>
      <TableHead className="px-4 py-3 text-white font-semibold">
        Email
      </TableHead>
      <TableHead className="px-4 py-3 text-white font-semibold">
        Status
      </TableHead>
      <TableHead className="px-4 py-3 text-white text-right font-semibold">
        Action
      </TableHead>
    </TableRow>
  </TableHeader>

    <TableBody>
    {loading ? (
      <TableSkeleton />
    ) : (
      libraries.map((item) => (
        <TableRow key={item._id} className="hover:bg-gray-50 transition">
          <TableCell className="px-4 py-2 font-medium">{item.librarianId}</TableCell>
          <TableCell className="px-4 py-2 font-medium">{item.libraryName}</TableCell>
          <TableCell className="px-4 py-2 font-medium">{item.role}</TableCell>
          <TableCell className="px-4 py-2">{item.email}</TableCell>
          <TableCell className="px-4 py-2">
            <Switch
              onCheckedChange={() => toggleStatus(item._id, item.status)}
              checked={item.status === "Active"}
            />
          </TableCell>
          <TableCell className="px-4 py-2 text-right flex gap-2 justify-end">
            <Link href={`/dashboard/lib-profile/${item._id}`} className="p-1 px-2 border cursor-pointer border-gray-200 rounded-sm text-green-500 hover:scale-110 transition">
              <TbEdit className="text-lg" />
            </Link>
          
            <AlertDialog>
  <AlertDialogTrigger className="p-1 px-2 border cursor-pointer border-gray-200 rounded-sm text-red-500 hover:scale-110 transition">
              <RiDeleteBin3Line className="text-lg" />
            </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction onClick={() => handleDelete(item._id)} >Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
          </TableCell>
        </TableRow>
      ))
    )}
  </TableBody>
</Table>
{
  totalPages > 1 && (
      <Pagination className="flex mt-4 justify-end px-4 py-2">
  <PaginationContent className="space-x-2.5">
    <PaginationItem>
      <PaginationPrevious onClick={handlePrev} href="#" />
    </PaginationItem>
   {getCenterPages(currentPage, totalPages).map((page) => (
  <PaginationItem key={page}>
    <PaginationLink
      href="#"
      onClick={() => onPageChange(page)}
      className={page === currentPage ? "font-bold" : ""}
    >
      {page}
    </PaginationLink>
  </PaginationItem>
))}
  {
    totalPages > 4 && (
        <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    ) 
  }
    <PaginationItem>
      <PaginationNext href="#" onClick={handleNext}/>
    </PaginationItem>
  </PaginationContent>
      </Pagination>
  
   
  )
  
}

    </div>
  );
}
