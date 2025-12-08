import UserModel from "./model.js";
import { v4 as uuidv4 } from "uuid";

export default function UsersDao() {

  // CREATE
  const createUser = async (user) => {
    const newUser = { ...user, _id: uuidv4() };
    return UserModel.create(newUser);
  };

  // READ
  const findAllUsers = async () => UserModel.find();
  const findUserById = async (userId) => UserModel.findById(userId);
  const findUserByUsername = async (username) =>
    UserModel.findOne({ username });
  const findUserByCredentials = async (username, password) =>
    UserModel.findOne({ username, password });

  // UPDATE
  const updateUser = async (userId, updates) =>
    UserModel.updateOne({ _id: userId }, { $set: updates });

  // DELETE
  const deleteUser = async (userId) =>
    UserModel.deleteOne({ _id: userId });

  return {
    createUser,
    findAllUsers,
    findUserById,
    findUserByUsername,
    findUserByCredentials,
    updateUser,
    deleteUser,
  };
}
