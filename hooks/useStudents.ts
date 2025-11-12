"use client";
import { useCallback, useEffect, useState } from "react";
import { Student } from "@/types/student";
import { StudentAPI } from "@/lib/api";

export function useStudents(mslop: string) {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await StudentAPI.getByClass(mslop);
      setStudents(data);
    } catch (err: any) {
      setError(err.message || 'Load failed');
    } finally {
      setLoading(false);
    }
  }, [mslop]);

  const addStudent = useCallback(async (s: Student) => {
    await StudentAPI.add(s);
    await load();
  }, [load]);

  const deleteStudent = useCallback(async (mssv: string) => {
    await StudentAPI.delete(mssv);
    await load();
  }, [load]);

  const updateStudentClass = useCallback(async (mssv: string, newClass: string) => {
    await StudentAPI.updateClass(mssv, newClass);
    await load();
  }, [load]);

  useEffect(() => { load(); }, [load]);

  return { students, loading, error, addStudent, deleteStudent, updateStudentClass, reload: load };
}
