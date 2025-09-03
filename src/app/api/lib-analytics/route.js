import { connectDB } from "@/lib/db";
import LibraryShop from "@/models/LibraryShop";

export async function GET() {
  try {
    await connectDB();

    const countActive = await LibraryShop.countDocuments({ status: "Active" });
    const countTotal = await LibraryShop.countDocuments();

    return Response.json(
      { 
        success: true, 
        countActive, 
        countTotal, 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching libraries:", error);

    return Response.json(
      { success: false, message: "Failed to get libraries" },
      { status: 500 }
    );
  }
}
