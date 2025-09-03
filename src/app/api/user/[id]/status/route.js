import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function PATCH(req, { params }) {
  try {
    await connectDB();
    const { status } = await req.json();
    const user = await User.findByIdAndUpdate(params.id, { status }, { new: true });
    return Response.json({ success: true, data: user });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 400 });
  }
}
