import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    userId: { type: String, unique: true, required: true }, // Unique globally
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, required: true },

    librarianId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LibraryShop", // references the librarian
      required: true,
    },

    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

// Optional: make email unique per librarian only
userSchema.index({ email: 1, librarianId: 1 }, { unique: true });

export default mongoose.models.User || mongoose.model("User", userSchema);
