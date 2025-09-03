import mongoose from "mongoose";

const signupSchema = new mongoose.Schema(
  {
    libraryName: { type: String, required: true },
    email: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Signup || mongoose.model("Signup", signupSchema);
