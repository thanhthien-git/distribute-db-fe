"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { DangKy } from "@/types/dangky";
import ToastContainer from "@/components/toast/ToastContainer";
import Loader from "@/components/Loader";
import { useToast } from "@/hooks/useToast";
import { motion, AnimatePresence } from "framer-motion";
import { DangKyAPI } from "@/lib/api";
import DangKyModal from "@/components/dangky-components/DangKyModal";

export default function DangKyTable() {
  const [regs, setRegs] = useState<DangKy[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editReg, setEditReg] = useState<DangKy | null>(null);
  const [classSel, setClassSel] = useState<'ALL' | 'L1' | 'L2'>('ALL');

  const { toasts, showToast, removeToast } = useToast();

  // Load đăng ký theo lớp
  const load = useCallback(async (cls: 'ALL' | 'L1' | 'L2') => {
    setLoading(true);
    try {
      let data: DangKy[] = [];
      if (cls === 'ALL') {
        // Load cả 2 repo
        const dataL1 = await DangKyAPI.getByClass('L1');
        const dataL2 = await DangKyAPI.getByClass('L2');
        data = [...dataL1, ...dataL2];
      } else {
        data = await DangKyAPI.getByClass(cls);
      }
      setRegs(data);
    } catch (error) {
      showToast("Lỗi tải đăng ký", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { load(classSel); }, [classSel, load]);

  // Thêm đăng ký
  const handleAdd = useCallback(async (reg: DangKy) => {
    try {
      await DangKyAPI.add(reg);
      showToast("Thêm đăng ký thành công!", "success");
      load(classSel);
    } catch (error) {
      showToast("Lỗi thêm đăng ký", "error");
    }
  }, [load, showToast, classSel]);

  // Cập nhật đăng ký
  const handleUpdate = useCallback(async (reg: DangKy) => {
    try {
      await DangKyAPI.update(reg.mssv, reg.msmon, reg);
      showToast("Cập nhật đăng ký thành công!", "success");
      load(classSel);
    } catch (error) {
      showToast("Lỗi cập nhật đăng ký", "error");
    }
  }, [load, showToast, classSel]);

  // Xóa đăng ký
  const handleDelete = useCallback(async (reg: DangKy) => {
    if (!confirm("Bạn có chắc chắn muốn xóa đăng ký này không?")) return;
    try {
      await DangKyAPI.delete(reg.mssv, reg.msmon);
      showToast("Xóa đăng ký thành công!", "success");
      load(classSel);
    } catch (error) {
      showToast("Lỗi xóa đăng ký", "error");
    }
  }, [load, showToast, classSel]);

  // Rows của table
  const rows = useMemo(() => regs.map(reg => (
    <motion.tr key={reg.mssv + reg.msmon} className="hover:bg-gray-50 border-b border-gray-100">
      <td className="px-4 py-4">{reg.mssv}</td>
      <td className="px-4 py-4">{reg.msmon}</td>
      <td className="px-4 py-4">{reg.diem1 ?? 0}</td>
      <td className="px-4 py-4">{reg.diem2 ?? 0}</td>
      <td className="px-4 py-4">{reg.diem3 ?? 0}</td>
      <td className="px-4 py-4 flex gap-2">
        <button className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg" onClick={() => setEditReg(reg)}>Sửa</button>
        <button className="px-3 py-1 bg-red-50 text-red-600 rounded-lg" onClick={() => handleDelete(reg)}>Xóa</button>
      </td>
    </motion.tr>
  )), [regs, handleDelete]);

  return (
    <>
      <ToastContainer toasts={toasts} onClose={removeToast} />

      <div className="space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <h2 className="text-2xl font-bold">Danh sách đăng ký</h2>
          <div className="flex gap-2 items-center">
            <select
              className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              value={classSel}
              onChange={e => setClassSel(e.target.value as 'ALL' | 'L1' | 'L2')}
            >
              <option value="ALL">Tất cả</option>
              <option value="L1">Lớp 1</option>
              <option value="L2">Lớp 2</option>
            </select>
            <button className="px-4 py-2 bg-green-500 text-white rounded-xl" onClick={() => setShowAdd(true)}>Thêm đăng ký</button>
          </div>
        </div>

        {loading ? <Loader /> : (
          <table className="min-w-full table-fixed bg-white rounded-xl shadow-sm overflow-hidden">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-3 text-left">MSSV</th>
                <th className="px-4 py-3 text-left">Mã môn</th>
                <th className="px-4 py-3 text-left">Điểm 1</th>
                <th className="px-4 py-3 text-left">Điểm 2</th>
                <th className="px-4 py-3 text-left">Điểm 3</th>
                <th className="px-4 py-3 text-left">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? rows : (
                <tr>
                  <td colSpan={6} className="text-center py-6">Không có dữ liệu</td>
                </tr>
              )}
            </tbody>
          </table>

        )}
      </div>

      <AnimatePresence>
        {showAdd && <DangKyModal onClose={() => setShowAdd(false)} onSubmit={handleAdd} />}
        {editReg && <DangKyModal reg={editReg} onClose={() => setEditReg(null)} onSubmit={handleUpdate} />}
      </AnimatePresence>
    </>
  );
}
