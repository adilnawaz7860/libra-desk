// app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import Library from "@/models/LibraryShop";
import bcrypt from "bcryptjs";
import { signToken } from "@/lib/jwt";
import {connectDB} from "@/lib/db"; // your MongoDB connection util

export async function POST(req) {
  await connectDB();

  const { email, password } = await req.json();

  const user = await Library.findOne({ email });
  if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const token = signToken({ id: user._id, role: user.role, email: user.email });

  return NextResponse.json({
    token,
    user: { email: user.email, role: user.role },
  });
}
