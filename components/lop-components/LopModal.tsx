"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lop } from "@/types/lop";

interface LopModalProps {
  lop?: Lop; // Nếu có thì là edit, không có là add
  onClose: () => void;
  onSubmit: (lop: Lop) => void;
}

export default function LopModal({ lop, onClose, onSubmit }: LopModalProps) {
  const [mslop, setMslop] = useState(lop?.mslop || "");
  const [tenlop, setTenlop] = useState(lop?.tenlop || "");
  const [khoa, setKhoa] = useState(lop?.khoa || "");

  useEffect(() => {
    if (lop) {
      setMslop(lop.mslop);
      setTenlop(lop.tenlop);
      setKhoa(lop.khoa || "");
    }
  }, [lop]);

  const handleSubmit = () => {
    if (!mslop || !tenlop) return alert("Mã lớp và tên lớp là bắt buộc!");
    onSubmit({ mslop, tenlop, khoa });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
        className="bg-white rounded-xl p-6 w-[400px] shadow-lg"
      >
        <h3 className="text-xl font-bold mb-4">{lop ? "Sửa lớp" : "Thêm lớp"}</h3>
        <div className="space-y-3">
          <div>
            <label className="block mb-1 font-medium">Mã lớp</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded-lg"
              value={mslop} onChange={e => setMslop(e.target.value)}
              disabled={!!lop} // không sửa mã lớp khi edit
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Tên lớp</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded-lg"
              value={tenlop} onChange={e => setTenlop(e.target.value)}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Khoa</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded-lg"
              value={khoa} onChange={e => setKhoa(e.target.value)}
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button className="px-4 py-2 bg-gray-200 rounded-xl" onClick={onClose}>Hủy</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-xl" onClick={handleSubmit}>Lưu</button>
        </div>
      </motion.div>
    </motion.div>
  );
}
