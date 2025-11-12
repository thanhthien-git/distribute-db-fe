import { DangKy } from '@/types/dangky';
import { Lop } from '@/types/lop';
import { Student } from '@/types/student';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

async function request<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init);
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || res.statusText);
  }
  return res.json() as Promise<T>;
}

export const StudentAPI = {
  getByClass: (mslop: string) => request<Student[]>(`${API}/students/by-class/${mslop}`),
  search: (keyword: string) => request<Student[]>(`${API}/students/search/${encodeURIComponent(keyword)}`),
  add: (payload: Student) => fetch(`${API}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => { if (!r.ok) throw new Error('Add failed') }),
  delete: (mssv: string) => fetch(`${API}/students/${mssv}`, { method: 'DELETE' }).then(r => { if (!r.ok) throw new Error('Delete failed') }),
  updateClass: (mssv: string, mslop: string) => fetch(`${API}/students/${mssv}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mslop })
  }).then(r => { if (!r.ok) throw new Error('Update failed') }),
  updateInfo: (mssv: string, payload: Partial<Student>) => fetch(`${API}/students/update-info/${mssv}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => { if (!r.ok) throw new Error('Update info failed') }),
};

export const ClassAPI = {
  list: () => request<Lop[]>(`${API}/lop`),
  search: (keyword: string) => request<Lop[]>(`${API}/lop/search/${encodeURIComponent(keyword)}`),
  add: (payload: Lop) => fetch(`${API}/lop`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => { if (!r.ok) throw new Error('Add class failed') }),
  update: (mslop: string, payload: Partial<Lop>) => fetch(`${API}/lop/${mslop}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => { if (!r.ok) throw new Error('Update class failed') }),
  delete: (mslop: string) => fetch(`${API}/lop/${mslop}`, { method: 'DELETE' }).then(r => { if (!r.ok) throw new Error('Delete class failed') }),
};

// ------------------ DangKy (Registration) API ------------------
export const DangKyAPI = {
  getAll: () => request<DangKy[]>(`${API}/dangky`),
  getByClass: (classCode: 'L1' | 'L2') => request<DangKy[]>(`${API}/dangky/class/${classCode}`),
  listByStudent: (mssv: string) => request<DangKy[]>(`${API}/dangky/student/${mssv}`),
  add: (payload: DangKy) =>
    fetch(`${API}/dangky/${payload.mssv}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then((r) => { if (!r.ok) throw new Error("Add registration failed") }),
  update: (mssv: string, msmon: string, payload: Partial<DangKy>) =>
    fetch(`${API}/dangky/${mssv}/${msmon}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then((r) => { if (!r.ok) throw new Error("Update registration failed") }),
  delete: (mssv: string, msmon: string) =>
    fetch(`${API}/dangky/${mssv}/${msmon}`, { method: "DELETE" })
      .then((r) => { if (!r.ok) throw new Error("Delete registration failed") }),
};