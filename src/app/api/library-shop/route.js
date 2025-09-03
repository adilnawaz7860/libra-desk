import { connectDB } from "@/lib/db";
import LibraryShop from "@/models/LibraryShop";
import { nanoid } from "nanoid";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";




export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

     const existingLibrarian = await LibraryShop.findOne({ email: body.email });
    if (existingLibrarian) {
      return new Response(
        JSON.stringify({ error: "Email already exists" }),
        { status: 400 }
      );
    }

     const hashedPassword = await bcrypt.hash(body.password, 10);

    const newLibrarian = new LibraryShop({
      librarianId: `LIB-${nanoid(6)}`, // Generate unique ID
      libraryName: body.libraryName,
      email: body.email,
      role: `LIB`,
      password: hashedPassword, // You should hash this
      status: "Active", // Default
    });

    await newLibrarian.save();

    return new Response(JSON.stringify({ message: "Librarian created", data: newLibrarian }), {
      status: 201,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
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

    // 2️⃣ Optional: restrict roles (e.g., only ADMIN or LIB)
    if (!["ADMIN" || "LIB"].includes(decoded.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }


    const { search = "", status, page = 1, limit = 10 } = Object.fromEntries(
      new URL(req.url).searchParams
    );

    const query = {};

    if (search) {
      query.$or = [
        { libraryName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    if (status && status !== "all") {
      query.status = status;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const totalCount = await LibraryShop.countDocuments(query);

    const libraries = await LibraryShop.find(query)
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      totalCount,
      totalPages: Math.ceil(totalCount / Number(limit)),
      currentPage: Number(page),
      data: libraries,
    });
  } catch (error) {
    console.error("Error fetching libraries:", error);
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}


