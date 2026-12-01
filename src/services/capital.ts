import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { COLLECTIONS } from '@/entities/constants';

export type CapitalProfileType = 'particulier' | 'entrepreneur' | 'entreprise' | 'diaspora';
export type CapitalApplicationStatus = 'new' | 'contacted' | 'qualified' | 'archived';

export interface CapitalApplication {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  desiredSharePercent: number;
  profileType: CapitalProfileType;
  motivation: string;
  status: CapitalApplicationStatus;
  createdAt?: Timestamp | null;
}

export type CreateCapitalApplicationInput = Omit<CapitalApplication, 'id' | 'status' | 'createdAt'>;

export async function submitCapitalApplication(
  data: CreateCapitalApplicationInput,
): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTIONS.CAPITAL_APPLICATIONS), {
    fullName: data.fullName.trim(),
    phone: data.phone.trim(),
    email: data.email.trim(),
    desiredSharePercent: Number(data.desiredSharePercent) || 1,
    profileType: data.profileType,
    motivation: data.motivation.trim(),
    status: 'new' as CapitalApplicationStatus,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function getCapitalApplications(): Promise<CapitalApplication[]> {
  const q = query(
    collection(db, COLLECTIONS.CAPITAL_APPLICATIONS),
    orderBy('createdAt', 'desc'),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<CapitalApplication, 'id'>),
  }));
}

export async function updateCapitalApplicationStatus(
  id: string,
  status: CapitalApplicationStatus,
): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.CAPITAL_APPLICATIONS, id), { status });
}

export async function deleteCapitalApplication(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTIONS.CAPITAL_APPLICATIONS, id));
}
