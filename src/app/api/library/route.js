import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Signup from "@/models/Signup";

export async function POST(request) {
  try {
    await connectDB();
    const { libraryName, email } = await request.json();

    if (!libraryName || !email) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    // Save to DB
    const newSignup = await Signup.create({ libraryName, email });

    return NextResponse.json(
      { success: true, data: newSignup },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving signup:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
