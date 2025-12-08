import EnrollmentModel from "./model.js";

export default function EnrollmentsDao() {
  const enrollUserInCourse = async (userId, courseId) => {
    const newEnrollment = { user: userId, course: courseId };
    return await EnrollmentModel.create(newEnrollment);
  };

  const unenrollUserFromCourse = async (enrollmentId) => {
    return await EnrollmentModel.deleteOne({ _id: enrollmentId });
  };

  const findEnrollmentsForUser = async (userId) => {
    return await EnrollmentModel.find({ user: userId });
  };

  const deleteEnrollmentsByCourse = async (courseId) => {
    return await EnrollmentModel.deleteMany({ course: courseId });
  };

  return {
    enrollUserInCourse,
    unenrollUserFromCourse,
    findEnrollmentsForUser,
    deleteEnrollmentsByCourse,
  };
}
