"use client";
import React, { useEffect, useState, useCallback } from "react";
import StudentTable from "@/components/student-components/StudentTable";
import LoginModal from "@/components/LoginModal";

export default function StudentsPage() {
  const [logged, setLogged] = useState<boolean>(() => Boolean(sessionStorage.getItem('qlsv_auth')));

  const onLogin = useCallback(()=> setLogged(true), []);

  useEffect(() => {
    if (!logged) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
  }, [logged]);

  return (
    <>
      {!logged && <LoginModal onSuccess={onLogin} />}
      {logged && <StudentTable />}
    </>
  );
}
