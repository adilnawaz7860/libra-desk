import { connectDB } from "@/lib/db";
import Librarian from "@/models/LibraryShop";

export async function PATCH(req, { params }) {
  console.log(params , "params")
  try {
    await connectDB();
    const { status } = await req.json();
    const librarian = await Librarian.findByIdAndUpdate(
      params.id,
      { status },
      { new: true }
    );
    return Response.json({ success: true, data: librarian });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 400 });
  }
}
