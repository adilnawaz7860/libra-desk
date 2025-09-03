import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function PATCH(req, { params }) {
  try {
    await connectDB();
    const body = await req.json();

     // Find the existing librarian
        const existingUser = await User.findById(params.id);
        if (!existingUser) {
          return Response.json(
            { success: false, message: "User not found" },
            { status: 404 }
          );
        }
    
        // Keep the old password if no new one is provided
        if (!body.password || body.password.trim() === "") {
          body.password = existingUser.password;
        }

    const user = await User.findByIdAndUpdate(params.id, body, { new: true });
    return Response.json({ success: true, data: user });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB();
    await User.findByIdAndDelete(params.id);
    return Response.json({ success: true, message: "User deleted" });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 400 });
  }
}

// get
export async function GET(req, { params }) {
  try {
    await connectDB();
    const user = await User.findById(params.id);

    if (!user) {
      return new Response(JSON.stringify({ success: false, message: "Not found" }), { status: 404 });
    }

    return new Response(JSON.stringify({ success: true, data: user }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}

