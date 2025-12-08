import ModuleModel from "./model.js";

export default function ModulesDao() {
  const findModulesForCourse = (courseId) =>
    ModuleModel.find({ course: courseId });

  const createModule = (module) =>
    ModuleModel.create(module);

  const deleteModule = (moduleId) =>
    ModuleModel.deleteOne({ _id: moduleId });

  const updateModule = (moduleId, updates) =>
    ModuleModel.updateOne({ _id: moduleId }, updates);

  return {
    findModulesForCourse,
    createModule,
    deleteModule,
    updateModule,
  };
}
