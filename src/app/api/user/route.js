import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { nanoid } from "nanoid";
import bcrypt from 'bcryptjs';
import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";



export async function POST(req) {
  try {
    await connectDB();

    // 1️⃣ Auth check
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    let decoded;
    try {
      decoded = verifyToken(token); // verifies signature & expiration
    } catch {
      return NextResponse.json({ error: "Invalid or expired token" }, { status: 401 });
    }

    // Only librarians can create users
    if (decoded.role !== "LIB") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // 2️⃣ Body parsing
    const { name, email, password } = await req.json();
    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email, and password are required" }, { status: 400 });
    }

    // 3️⃣ Check if email already exists for this librarian
    const existingUser = await User.findOne({
      email,
      librarianId: decoded.id, // check only under this librarian
    });

    if (existingUser) {
      return NextResponse.json({ error: "Email already exists for this user" }, { status: 400 });
    }

    // 4️⃣ Generate unique userId
    let userId;
    let tries = 0;
    do {
      if (tries++ > 5) break;
      userId = `USR-${nanoid(6)}`;
    } while (await User.exists({ userId }));

    // 5️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6️⃣ Create user
    const newUser = new User({
      userId,
      name,
      email,
      password: hashedPassword,
      role: "USER",
      status: "Active",
      librarianId: decoded.id, // reference the librarian
    });

    await newUser.save();

    return NextResponse.json({ message: "User created successfully", data: newUser }, { status: 201 });

  } catch (error) {
    // Handle MongoDB unique index errors
    // if (error.code === 11000) {
    //   const field = Object.keys(error.keyValue)[0];
    //   return NextResponse.json({ error: `${field} already exists` }, { status: 400 });
    // }

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}





export async function GET(req) {
  try {
    await connectDB();

    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1]; // Expect "Bearer TOKEN"

    let decoded;
    try {
      decoded = verifyToken(token); // verifies signature & expiration
    } catch (err) {
      return NextResponse.json({ error: "Invalid or expired token" }, { status: 401 });
    }

    // Restrict roles
    if (!["ADMIN", "LIB"].includes(decoded.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { search = "", status, page = 1, limit = 10 } = Object.fromEntries(
      new URL(req.url).searchParams
    );

    const query = {};


    if (decoded.id && decoded.role === "LIB") {
      query.librarianId = decoded.id ;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    if (status && status !== "all") {
      query.status = status;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const totalCount = await User.countDocuments(query);

    const users = await User.find(query)
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      totalCount,
      totalPages: Math.ceil(totalCount / Number(limit)),
      currentPage: Number(page),
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}



