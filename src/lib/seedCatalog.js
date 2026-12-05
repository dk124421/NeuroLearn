import { connectDB } from "@/lib/mongodb";
import Course from "@/models/Course";
import Instructor from "@/models/Instructor";
import { courses, instructors } from "@/data/mockData";

export async function seedCatalogToMongo() {
  await connectDB();

  const courseOps = courses.map((course) => ({
    updateOne: {
      filter: { id: course.id },
      update: { $set: course },
      upsert: true,
    },
  }));

  const instructorOps = instructors.map((inst) => ({
    updateOne: {
      filter: { id: inst.id },
      update: { $set: inst },
      upsert: true,
    },
  }));

  await Promise.all([
    Course.bulkWrite(courseOps),
    Instructor.bulkWrite(instructorOps),
  ]);

  return {
    coursesSeeded: courses.length,
    instructorsSeeded: instructors.length,
  };
}
