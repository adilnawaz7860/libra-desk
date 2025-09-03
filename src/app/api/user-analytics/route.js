import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export async function GET(req) {
  try {
    await connectDB();

    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    let decoded;
    try {
      decoded = verifyToken(token);
    } catch {
      return NextResponse.json({ error: "Invalid or expired token" }, { status: 401 });
    }

     let query = {};

    if (decoded.role === "LIB") {
      // Librarian sees only their users
      query.librarianId = decoded.id;
    } else if (decoded.role === "ADMIN") {
      // Admin sees all users
      query = {}; // remove librarian filter
    } else {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const countActive = await User.countDocuments({ ...query, status: "Active" });
    const countTotal = await User.countDocuments(query);

    return NextResponse.json(
      { success: true, countActive, countTotal },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { success: false, message: "Failed to get users" },
      { status: 500 }
    );
  }
}
