import { connectDB } from "@/lib/db";
import Librarian from "@/models/LibraryShop";

export async function PATCH(req, { params }) {
  try {
    await connectDB();
    const body = await req.json();

    // Find the existing librarian
    const existingLibrarian = await Librarian.findById(params.id);
    if (!existingLibrarian) {
      return Response.json(
        { success: false, message: "Librarian not found" },
        { status: 404 }
      );
    }

    // Keep the old password if no new one is provided
    if (!body.password || body.password.trim() === "") {
      body.password = existingLibrarian.password;
    }

    // Update the document
    const updatedLibrarian = await Librarian.findByIdAndUpdate(
      params.id,
      body,
      { new: true }
    );

    return Response.json(
      { success: true, data: updatedLibrarian },
      { status: 200 }
    );
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}


// Delete Librarian
export async function DELETE(req, { params }) {
  try {
    await connectDB();
    const deletedLibrarian = await Librarian.findByIdAndDelete(params.id);

    if (!deletedLibrarian) {
      return Response.json({ success: false, message: "Librarian not found" }, { status: 404 });
    }

    return Response.json({ success: true, message: "Librarian deleted" }, { status: 200 });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 400 });
  }
}

// get
export async function GET(req, { params }) {
  try {
    await connectDB();
    const librarian = await Librarian.findById(params.id);

    if (!librarian) {
      return new Response(JSON.stringify({ success: false, message: "Not found" }), { status: 404 });
    }

    return new Response(JSON.stringify({ success: true, data: librarian }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
