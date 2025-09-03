  import mongoose from "mongoose";

  const libraryShopSchema = new mongoose.Schema(
    {
      librarianId: { type: String, required: true }, // Unique ID
      libraryName: { type: String, required: true },
      email: { type: String, required: true },
      role: { type: String, required: true },
      password: { type: String, required: true },
      status: { type: String, enum: ["Active", "Inactive"], default: "Active" }, // Default status
    },
    { timestamps: true }
  );

  export default mongoose.models.LibraryShop || mongoose.model("LibraryShop", libraryShopSchema);
