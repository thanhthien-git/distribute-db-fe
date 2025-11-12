"use client";
import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { DangKy } from "@/types/dangky";
import { v4 as uuidv4 } from "uuid";
import { ToastMessage } from "@/hooks/useToast";
import ToastContainer from "../toast/ToastContainer";

interface Props {
  reg?: DangKy;
  onClose: () => void;
  onSubmit: (reg: DangKy) => void;
}

export default function DangKyModal({ reg, onClose, onSubmit }: Props) {
  const [data, setData] = useState<DangKy>(reg ? { ...reg } : { mssv: "", msmon: "", diem1: 0, diem2: 0, diem3: 0 });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (message: string, type: "success" | "error") => {
    const id = uuidv4();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const change = useCallback((k: keyof DangKy, v: any) => {
    setData(prev => ({ ...prev, [k]: v }));
  }, []);

  const submit = useCallback(() => {
    if (!data.mssv || !data.msmon) {
      addToast("MSSV và mã môn không được để trống", "error");
      return;
    }
    onSubmit(data);
    onClose();
  }, [data, onSubmit, onClose]);

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-[560px] p-8 bg-white rounded-3xl shadow-2xl"
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.4 }}
          onClick={(e) => e.stopPropagation()}
        >
          <h4 className="text-2xl font-bold mb-6">{reg ? "Cập nhật đăng ký" : "Thêm đăng ký"}</h4>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">MSSV</label>
              <input
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                value={data.mssv}
                onChange={e => change("mssv", e.target.value)}
                disabled={!!reg}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mã môn</label>
              <input
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                value={data.msmon}
                onChange={e => change("msmon", e.target.value)}
                disabled={!!reg}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Điểm 1</label>
                <input type="number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl" value={data.diem1 ?? 0} onChange={e => change("diem1", Number(e.target.value))} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Điểm 2</label>
                <input type="number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl" value={data.diem2 ?? 0} onChange={e => change("diem2", Number(e.target.value))} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Điểm 3</label>
                <input type="number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl" value={data.diem3 ?? 0} onChange={e => change("diem3", Number(e.target.value))} />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all" onClick={onClose}>Hủy</button>
            <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all shadow-md" onClick={submit}>
              {reg ? "Cập nhật" : "Thêm"}
            </button>
          </div>
        </motion.div>
      </motion.div>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
}
