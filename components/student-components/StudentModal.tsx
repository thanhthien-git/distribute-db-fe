"use client";
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Student } from "@/types/student";

export default function StudentModal({ initial, onClose, onSubmit }: { initial?: Partial<Student>; onClose: () => void; onSubmit: (s: Student) => Promise<void> }) {
  const [data, setData] = useState<Student>({
    mssv: initial?.mssv ?? '',
    hoten: initial?.hoten ?? '',
    phai: initial?.phai ?? 'M',
    ngaysinh: initial?.ngaysinh ?? '',
    mslop: initial?.mslop ?? 'L1',
    hocbong: initial?.hocbong ?? 0,
  });

  const [showConfirm, setShowConfirm] = useState(false);

  const change = useCallback((k: keyof Student, v: any) => {
    setData(prev => ({ ...prev, [k]: v }));
  }, []);

  const submit = useCallback(async () => {
    if (!data.mssv || !data.hoten) {
      setShowConfirm(true);
      return;
    }
    await onSubmit(data);
    onClose();
  }, [data, onSubmit, onClose]);

  return (
    <>
      <motion.div 
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
        initial={{opacity:0}} 
        animate={{opacity:1}}
        onClick={onClose}
      >
        <motion.div 
          className="w-full max-w-[560px] p-8 bg-white rounded-3xl shadow-2xl"
          initial={{scale:0.95, y: 20}} 
          animate={{scale:1, y: 0}}
          transition={{type: "spring", duration: 0.4}}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-2xl font-bold text-gray-800">
              {initial ? 'Chỉnh sửa sinh viên' : 'Thêm sinh viên mới'}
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
                  placeholder="Mã số sinh viên" 
                  value={data.mssv} 
                  onChange={e=>change('mssv', e.target.value)}
                  disabled={!!initial}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Họ và tên</label>
                <input 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all" 
                  placeholder="Nguyễn Văn A" 
                  value={data.hoten} 
                  onChange={e=>change('hoten', e.target.value)} 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Giới tính</label>
                <select 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none cursor-pointer" 
                  value={data.phai} 
                  onChange={e=>change('phai', e.target.value)}
                  style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 0.75rem center", backgroundSize: "1.25rem"}}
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
                  value={data.ngaysinh ?? ''} 
                  onChange={e=>change('ngaysinh', e.target.value)} 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Lớp</label>
                <select 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none cursor-pointer" 
                  value={data.mslop} 
                  onChange={e=>change('mslop', e.target.value)}
                  style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 0.75rem center", backgroundSize: "1.25rem"}}
                >
                  <option value="L1">Lớp 1</option>
                  <option value="L2">Lớp 2</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Học bổng</label>
                <input 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all" 
                  placeholder="0" 
                  type="number" 
                  value={String(data.hocbong ?? 0)} 
                  onChange={e=>change('hocbong', Number(e.target.value))} 
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button 
              className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all" 
              onClick={onClose}
            >
              Hủy
            </button>
            <button 
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all shadow-md hover:shadow-lg" 
              onClick={submit}
            >
              {initial ? 'Lưu thay đổi' : 'Thêm sinh viên'}
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Custom Confirm Dialog */}
      {showConfirm && (
        <motion.div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          initial={{opacity:0}} 
          animate={{opacity:1}}
        >
          <motion.div 
            className="w-[400px] p-6 bg-white rounded-2xl shadow-2xl"
            initial={{scale:0.9}} 
            animate={{scale:1}}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h5 className="text-lg font-semibold text-gray-800">Thông tin chưa đầy đủ</h5>
                <p className="text-sm text-gray-600">MSSV và họ tên là bắt buộc</p>
              </div>
            </div>
            <div className="flex justify-end">
              <button 
                className="px-5 py-2.5 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition-colors" 
                onClick={() => setShowConfirm(false)}
              >
                Đã hiểu
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}