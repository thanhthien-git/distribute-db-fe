"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Lop } from "@/types/lop";
import { useToast } from "@/hooks/useToast";
import { motion, AnimatePresence } from "framer-motion";
import { ClassAPI } from "@/lib/api";
import ToastContainer from "@/components/toast/ToastContainer";
import Loader from "@/components/Loader";
import LopModal from "@/components/lop-components/LopModal";

export default function LopTable() {
  const [lops, setLops] = useState<Lop[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editLop, setEditLop] = useState<Lop | null>(null);
  const { toasts, showToast, removeToast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await ClassAPI.list();
      setLops(data);
    } catch (error) {
      showToast("Lỗi tải dữ liệu lớp", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { load(); }, [load]);

  const handleAdd = useCallback(async (lop: Lop) => {
    try {
      await ClassAPI.add(lop);
      showToast("Thêm lớp thành công!", "success");
      load();
    } catch (error) {
      showToast("Lỗi thêm lớp", "error");
    }
  }, [load, showToast]);

  const handleUpdate = useCallback(async (mslop: string, lop: Lop) => {
    try {
      await ClassAPI.update(mslop, lop);
      showToast("Cập nhật lớp thành công!", "success");
      load();
    } catch (error) {
      showToast("Lỗi cập nhật lớp", "error");
    }
  }, [load, showToast]);

  const handleDelete = useCallback(async (mslop: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa lớp này không?")) return;
    try {
      await ClassAPI.delete(mslop);
      showToast("Xóa lớp thành công!", "success");
      load();
    } catch (error) {
      showToast("Lỗi xóa lớp", "error");
    }
  }, [load, showToast]);

  const rows = useMemo(() => lops.map(lop => (
    <motion.tr key={lop.mslop} className="hover:bg-gray-50 border-b border-gray-100">
      <td className="px-4 py-4">{lop.mslop}</td>
      <td className="px-4 py-4">{lop.tenlop}</td>
      <td className="px-4 py-4">{lop.khoa ?? "-"}</td>
      <td className="px-4 py-4 flex gap-2">
        <button className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg" onClick={() => setEditLop(lop)}>Sửa</button>
        <button className="px-3 py-1 bg-red-50 text-red-600 rounded-lg" onClick={() => handleDelete(lop.mslop)}>Xóa</button>
      </td>
    </motion.tr>
  )), [lops, handleDelete]);

  return (
    <>
      <ToastContainer toasts={toasts} onClose={removeToast} />
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Danh sách lớp</h2>
          <button className="px-4 py-2 bg-green-500 text-white rounded-xl" onClick={() => setShowAdd(true)}>Thêm lớp</button>
        </div>
        {loading ? <Loader /> : (
          <table className="min-w-full table-fixed bg-white rounded-xl shadow-sm overflow-hidden">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-3 text-left">Mã lớp</th>
                <th className="px-4 py-3 text-left">Tên lớp</th>
                <th className="px-4 py-3 text-left">Khoa</th>
                <th className="px-4 py-3 text-left">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? rows : (
                <tr>
                  <td colSpan={4} className="text-center py-6">Không có dữ liệu</td>
                </tr>
              )}
            </tbody>
          </table>

        )}
      </div>
      <AnimatePresence>
        {showAdd && <LopModal onClose={() => setShowAdd(false)} onSubmit={handleAdd} />}
        {editLop && <LopModal lop={editLop} onClose={() => setEditLop(null)} onSubmit={(data) => handleUpdate(editLop.mslop, data)} />}
      </AnimatePresence>
    </>
  );
}
