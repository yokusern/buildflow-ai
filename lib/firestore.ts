import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  getDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export type ProjectStatus = "draft" | "in_progress" | "completed" | "archived";

export type Project = {
  id: string;
  userId: string;
  name: string;
  description: string;
  status: ProjectStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type Vendor = {
  id: string;
  userId: string;
  name: string;
  email: string;
  contactPerson: string;
  phone: string;
  createdAt: Date;
};

// Projects
export async function getProjects(userId: string): Promise<Project[]> {
  const q = query(
    collection(db, "bf_projects"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: d.data().createdAt?.toDate() ?? new Date(),
    updatedAt: d.data().updatedAt?.toDate() ?? new Date(),
  })) as Project[];
}

export async function getProject(id: string): Promise<Project | null> {
  const snap = await getDoc(doc(db, "bf_projects", id));
  if (!snap.exists()) return null;
  return {
    id: snap.id,
    ...snap.data(),
    createdAt: snap.data().createdAt?.toDate() ?? new Date(),
    updatedAt: snap.data().updatedAt?.toDate() ?? new Date(),
  } as Project;
}

export async function createProject(
  userId: string,
  data: { name: string; description: string }
) {
  const ref = await addDoc(collection(db, "bf_projects"), {
    userId,
    name: data.name,
    description: data.description,
    status: "draft",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateProject(
  id: string,
  data: Partial<{ name: string; description: string; status: ProjectStatus }>
) {
  await updateDoc(doc(db, "bf_projects", id), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteProject(id: string) {
  await deleteDoc(doc(db, "bf_projects", id));
}

// Vendors
export async function getVendors(userId: string): Promise<Vendor[]> {
  const q = query(
    collection(db, "bf_vendors"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: d.data().createdAt?.toDate() ?? new Date(),
  })) as Vendor[];
}

export async function createVendor(
  userId: string,
  data: { name: string; email: string; contactPerson: string; phone: string }
) {
  await addDoc(collection(db, "bf_vendors"), {
    userId,
    ...data,
    createdAt: serverTimestamp(),
  });
}

export async function deleteVendor(id: string) {
  await deleteDoc(doc(db, "bf_vendors", id));
}
