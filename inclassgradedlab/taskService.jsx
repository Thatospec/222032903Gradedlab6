import { db } from "../firebase/config";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";

const taskCollection = collection(db, "tasks");

export const addTask = async (task) => {
  await addDoc(taskCollection, { name: task });
};

export const getTasks = async () => {
  const snapshot = await getDocs(taskCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const deleteTask = async (id) => {
  await deleteDoc(doc(db, "tasks", id));
};
