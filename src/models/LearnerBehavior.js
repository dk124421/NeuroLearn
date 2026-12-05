import mongoose from "mongoose";

const LearnerBehaviorSchema = new mongoose.Schema(
  {
    learnerId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      default: "default-learner",
    },
    searches: { type: Array, default: [] },
    categoryVisits: { type: mongoose.Schema.Types.Mixed, default: {} },
    courseViews: { type: mongoose.Schema.Types.Mixed, default: {} },
    coursePreviews: { type: mongoose.Schema.Types.Mixed, default: {} },
    instructorViews: { type: mongoose.Schema.Types.Mixed, default: {} },
    wishlist: { type: [String], default: [] },
    checkoutVisits: { type: [String], default: [] },
    enrolledCourses: { type: [String], default: [] },
    completedLessons: { type: mongoose.Schema.Types.Mixed, default: {} },
    bookmarks: { type: mongoose.Schema.Types.Mixed, default: {} },
    quizResults: { type: mongoose.Schema.Types.Mixed, default: {} },
    eventLog: { type: Array, default: [] },
  },
  { timestamps: true, minimize: false }
);

export default mongoose.models.LearnerBehavior ||
  mongoose.model("LearnerBehavior", LearnerBehaviorSchema);
