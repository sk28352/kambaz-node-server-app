import AssignmentModel from "./model.js";
import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao() {

  const findAssignmentsForCourse = (courseId) => {
    return AssignmentModel.find({ course: courseId });
  };

  const createAssignment = (assignment) => {
    const newAssignment = { ...assignment, _id: uuidv4() };
    return AssignmentModel.create(newAssignment);
  };

  const deleteAssignment = (assignmentId) => {
    return AssignmentModel.deleteOne({ _id: assignmentId });
  };

  const updateAssignment = (assignmentId, assignmentUpdates) => {
    return AssignmentModel.updateOne(
      { _id: assignmentId },
      { $set: assignmentUpdates }
    );
  };

  return {
    findAssignmentsForCourse,
    createAssignment,
    deleteAssignment,
    updateAssignment,
  };
}
