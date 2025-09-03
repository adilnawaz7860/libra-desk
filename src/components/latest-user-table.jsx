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
import { createUser, deleteUser, getAllUsers, updateUserStatus } from "@/services/userService";
import { useCurrentUser } from "@/hooks/useCurrentUser";


const validationSchema = Yup.object({
  name: Yup.string().required("User Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

export default function LatestUserTable() {
    const {user} = useCurrentUser();

    console.log(user , "userresu")
    const {setActiveStatus}  = useStatusStore()

 const [users, setLibraries] = useState([]);
 const [role ,setRole] = useState("")
  const [loading, setLoading] = useState(true);
  const [limit , setLimit] = useState(10);
  const [currentPage , setCurrentPage] = useState(1);
   const [totalPages , setTotalPages] = useState(1);
  const [status , setStatus] = useState('all');
  const [search , setSearch] = useState('');
   const [open ,setOpen] = useState(false);

   useEffect(() => {
  if (user?.role) {
    setRole(user.role);
  }
}, [user]); // <-- Add dependency


  useEffect(() => {
    
    const fetchUsers = async () => {
      try {
        const res = await getAllUsers(currentPage , limit , status ,search);
        console.log(res , "response")
        setTotalPages(res.totalPages)
    
        setLibraries(res.data); // because your API returns { success, data }
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [limit , currentPage ,search , status]);

   const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));


const toggleStatus = async (id, currentStatus) => {
  try {
    const newStatus = currentStatus === "Active" ? "Inactive" : "Active";

    await updateUserStatus(id, { status: newStatus });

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
    await deleteUser(id); // Call your delete API

    toast.success("user deleted successfully");
    setActiveStatus(); // toggle global state if needed

    // Fetch updated users
    const updated = await getAllUsers(currentPage, limit, status, search);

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
   <h2 className="text-md md:text-lg  font-bold">New Users</h2>


 
 
</div>

    <Table className="w-full border border-gray-200 rounded-lg overflow-hidden">
  <TableHeader className="bg-primary sticky text-white">
    <TableRow>
      <TableHead className="px-4 py-3 text-white font-semibold">
        User ID
      </TableHead>
      <TableHead className="px-4 py-3 text-white font-semibold">
        User Name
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
      users.map((item) => (
        <TableRow key={item._id} className="hover:bg-gray-50 transition">
          <TableCell className="px-4 py-2 font-medium">{item.userId}</TableCell>
          <TableCell className="px-4 py-2 font-medium">{item.name}</TableCell>
          <TableCell className="px-4 py-2 font-medium">{item.role}</TableCell>
          <TableCell className="px-4 py-2">{item.email}</TableCell>
          <TableCell className="px-4 py-2">
            <Switch
              onCheckedChange={() => toggleStatus(item._id, item.status)}
              checked={item.status === "Active"}
            />
          </TableCell>
          <TableCell className="px-4 py-2 text-right flex gap-2 justify-end">
            <Link href={`/dashboard/user-profile/${item._id}`} className="p-1 px-2 border cursor-pointer border-gray-200 rounded-sm text-green-500 hover:scale-110 transition">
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


    </div>
  );
}
