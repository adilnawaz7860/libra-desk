// app/api/auth/me/route.ts
import { NextResponse } from "next/server";
import Library from "@/models/LibraryShop";
import User from "@/models/User";
import {connectDB} from "@/lib/db";
import { verifyToken } from "@/lib/jwt";

export async function GET(req) {
  await connectDB();

  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token); // throws if invalid

    if (!decoded) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let userData = null;

  if (["LIB", "ADMIN"].includes(decoded.role)) {
  userData = await Library.findById(decoded.id).select("-password");
} else if (decoded.role === "USR") {
  userData = await User.findById(decoded.id).select("-password");
}

    if (!userData) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

   return NextResponse.json({
  user: {
    id: userData._id,
    email: userData.email,
    role: decoded.role,
    ...(decoded.role === "LIB" || decoded.role === "ADMIN"
      ? { libraryName: userData.libraryName } // for LIB or ADMIN
      : { name: userData.name } // for other roles
    ),
  },
});

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
}
