import mongoose from "mongoose";

const InstructorSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    headline: String,
    bio: String,
    avatar: String,
    rating: Number,
    totalStudents: Number,
    totalCourses: Number,
    expertise: [String],
  },
  { timestamps: true }
);

export default mongoose.models.Instructor ||
  mongoose.model("Instructor", InstructorSchema);
