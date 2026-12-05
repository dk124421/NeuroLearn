import mongoose from "mongoose";

const LessonSchema = new mongoose.Schema(
  {
    id: String,
    title: String,
    duration: String,
    videoUrl: String,
  },
  { _id: false }
);

const ModuleSchema = new mongoose.Schema(
  {
    id: String,
    title: String,
    lessons: [LessonSchema],
  },
  { _id: false }
);

const ReviewSchema = new mongoose.Schema(
  {
    id: String,
    userName: String,
    rating: Number,
    date: String,
    comment: String,
  },
  { _id: false }
);

const QuizQuestionSchema = new mongoose.Schema(
  {
    id: String,
    question: String,
    options: [String],
    correctIndex: Number,
  },
  { _id: false }
);

const CourseSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    subtitle: String,
    category: { type: String, index: true },
    instructorId: { type: String, index: true },
    level: String,
    price: Number,
    originalPrice: Number,
    durationHours: Number,
    rating: Number,
    reviewsCount: Number,
    studentsCount: Number,
    updatedAt: String,
    language: String,
    isBestseller: Boolean,
    isFeatured: Boolean,
    thumbnail: String,
    previewVideoUrl: String,
    tags: [String],
    outcomes: [String],
    requirements: [String],
    curriculum: [ModuleSchema],
    reviews: [ReviewSchema],
    quiz: [QuizQuestionSchema],
  },
  { timestamps: true }
);

export default mongoose.models.Course || mongoose.model("Course", CourseSchema);
