import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  Timestamp,
  where,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { User } from 'firebase/auth';

// ─── Types ───────────────────────────────────────────────

export type Role = 'admin' | 'officer' | 'cadet' | 'alumni';

export interface UserData {
  uid: string;
  email: string;
  displayName: string;
  role: Role;
  photoURL?: string;
  createdAt: Timestamp;
}

export interface CadetRegistration {
  id?: string;
  name: string;
  regno: string;
  dept: string;
  year: string;
  email: string;
  mobile: string;
  gender: string;
  wing: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Timestamp;
}

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  message: string;
  createdAt: Timestamp;
}

export interface AlumniRegistration {
  id?: string;
  name: string;
  batch: string;
  dept: string;
  email: string;
  phone: string;
  linkedin?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Timestamp;
}

// ─── Users ───────────────────────────────────────────────

const USERS = 'users';

export async function createUser(user: User, role: Role = 'cadet') {
  const userRef = doc(db, USERS, user.uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || user.email?.split('@')[0] || 'User',
      role,
      photoURL: user.photoURL || null,
      createdAt: Timestamp.now(),
    });
    return role;
  }
  return snap.data().role as Role;
}

export async function getUserRole(uid: string): Promise<Role | null> {
  const snap = await getDoc(doc(db, USERS, uid));
  if (!snap.exists()) return null;
  return snap.data().role as Role;
}

export async function getUserData(uid: string): Promise<UserData | null> {
  const snap = await getDoc(doc(db, USERS, uid));
  if (!snap.exists()) return null;
  return snap.data() as UserData;
}

export async function updateUserRole(uid: string, role: Role) {
  await updateDoc(doc(db, USERS, uid), { role });
}

// ─── Cadets (Join NCC form) ─────────────────────────────

const CADETS = 'cadets';

export async function submitCadetRegistration(data: Omit<CadetRegistration, 'id' | 'createdAt' | 'status'>) {
  return await addDoc(collection(db, CADETS), {
    ...data,
    status: 'pending',
    createdAt: Timestamp.now(),
  });
}

export async function getCadetRegistrations(): Promise<CadetRegistration[]> {
  const q = query(collection(db, CADETS), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as CadetRegistration));
}

// ─── Contacts ────────────────────────────────────────────

const CONTACTS = 'contacts';

export async function submitContactForm(data: Omit<ContactSubmission, 'id' | 'createdAt'>) {
  return await addDoc(collection(db, CONTACTS), {
    ...data,
    createdAt: Timestamp.now(),
  });
}

export async function getContactSubmissions(): Promise<ContactSubmission[]> {
  const q = query(collection(db, CONTACTS), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as ContactSubmission));
}

// ─── Alumni Registrations ────────────────────────────────

const ALUMNI_REGS = 'alumni_registrations';

export async function submitAlumniRegistration(data: Omit<AlumniRegistration, 'id' | 'createdAt' | 'status'>) {
  return await addDoc(collection(db, ALUMNI_REGS), {
    ...data,
    status: 'pending',
    createdAt: Timestamp.now(),
  });
}

export async function getAlumniRegistrations(): Promise<AlumniRegistration[]> {
  const q = query(collection(db, ALUMNI_REGS), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as AlumniRegistration));
}

// ─── Generic CRUD Helpers ────────────────────────────────

export async function updateDocument(collectionName: string, docId: string, data: Record<string, string | boolean | Timestamp | null>) {
  await updateDoc(doc(db, collectionName, docId), data);
}

export async function deleteDocument(collectionName: string, docId: string) {
  await deleteDoc(doc(db, collectionName, docId));
}

export async function getCollection(collectionName: string) {
  const snap = await getDocs(collection(db, collectionName));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getDocumentsWhere(collectionName: string, field: string, value: unknown) {
  const q = query(collection(db, collectionName), where(field, '==', value));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
