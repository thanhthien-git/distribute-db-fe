"use client";
import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Student } from "@/types/student";
import { StudentAPI } from "@/lib/api";
import { ToastMessage } from "@/hooks/useToast";
import { v4 as uuidv4 } from "uuid";
import ToastContainer from "../toast/ToastContainer";

interface Props {
  student: Student;
  onClose: () => void;
  onUpdated: () => void;
  onDeleted: () => void;
}

export default function StudentInfoModal({ student, onClose, onUpdated, onDeleted }: Props) {
  const [data, setData] = useState<Student>({ ...student });
  const [showConfirm, setShowConfirm] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (message: string, type: "success" | "error") => {
    const id = uuidv4();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };


  const change = useCallback((k: keyof Student, v: any) => {
    setData(prev => ({ ...prev, [k]: v }));
  }, []);

  const submit = useCallback(async () => {
    try {
      await StudentAPI.updateInfo(data.mssv, data);
      addToast("Cập nhật thành công!", "success");
      onUpdated();
      onClose();
    } catch (error) {
      console.error(error);
      addToast("Cập nhật thất bại!", "error");
    }
  }, [data, onUpdated, onClose]);


  const handleDelete = useCallback(async () => {
    try {
      await StudentAPI.delete(data.mssv);
      addToast("Xóa sinh viên thành công!", "success");
      onDeleted();
      onClose();
    } catch (error) {
      console.error(error);
      addToast("Xóa thất bại!", "error");
    }
  }, [data.mssv, onDeleted, onClose]);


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
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-2xl font-bold text-gray-800">
              Thông tin sinh viên
            </h4>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">MSSV</label>
                <input
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  value={data.mssv}
                  disabled
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Họ và tên</label>
                <input
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  value={data.hoten}
                  onChange={e => change('hoten', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Giới tính</label>
                <select
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                  value={data.phai}
                  onChange={e => change('phai', e.target.value)}
                >
                  <option value="M">Nam</option>
                  <option value="F">Nữ</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ngày sinh</label>
                <input
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  type="date"
                  value={data.ngaysinh?.slice(0, 10) ?? ''}
                  onChange={e => change('ngaysinh', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Lớp</label>
                <select
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                  value={data.mslop}
                  onChange={e => change('mslop', e.target.value)}
                >
                  <option value="L1">Lớp 1</option>
                  <option value="L2">Lớp 2</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Học bổng</label>
                <input
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  type="number"
                  value={data.hocbong ?? 0}
                  onChange={e => change('hocbong', Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all"
              onClick={onClose}
            >
              Hủy
            </button>
            <button
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all shadow-md hover:shadow-lg"
              onClick={submit}
            >
              Lưu thay đổi
            </button>
            <button
              className="px-6 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-all shadow-md"
              onClick={() => setShowConfirm(true)}
            >
              Xóa
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Confirm delete */}
      {showConfirm && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="w-[400px] p-6 bg-white rounded-2xl shadow-2xl"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M4 7h16M5 7l4 4m-4-4l4-4" />
                </svg>
              </div>
              <div>
                <h5 className="text-lg font-semibold text-gray-800">Xác nhận xóa</h5>
                <p className="text-sm text-gray-600">Bạn có chắc chắn muốn xóa sinh viên này không? Hành động không thể hoàn tác.</p>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button className="px-5 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors" onClick={() => setShowConfirm(false)}>Hủy</button>
              <button className="px-5 py-2.5 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-colors" onClick={handleDelete}>Xác nhận</button>
            </div>
          </motion.div>
        </motion.div>
      )}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
}