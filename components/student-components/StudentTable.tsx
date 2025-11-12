"use client";
import React, { useCallback, useMemo, useState } from "react";
import { useStudents } from "@/hooks/useStudents";
import Loader from "../Loader";
import { useToast } from "@/hooks/useToast";
import { motion, AnimatePresence } from "framer-motion";
import ToastContainer from "../toast/ToastContainer";
import { Student } from "@/types/student";
import { StudentAPI } from "@/lib/api";
import StudentInfoModal from "./StudentInfoModal";
import StudentModal from "./StudentModal";

// Confirm Dialog Component
function ConfirmDialog({ title, message, onConfirm, onCancel }: { title: string; message: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onCancel}
    >
      <motion.div
        className="w-[420px] p-6 bg-white rounded-2xl shadow-2xl"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4 mb-6">
          <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="flex-1">
            <h5 className="text-lg font-semibold text-gray-800 mb-1">{title}</h5>
            <p className="text-sm text-gray-600">{message}</p>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button
            className="px-5 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
            onClick={onCancel}
          >
            Hủy
          </button>
          <button
            className="px-5 py-2.5 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 transition-colors shadow-md"
            onClick={onConfirm}
          >
            Xác nhận
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Prompt Dialog Component
function PromptDialog({ title, message, placeholder, onConfirm, onCancel }: { title: string; message: string; placeholder: string; onConfirm: (value: string) => void; onCancel: () => void }) {
  const [value, setValue] = useState('');

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onCancel}
    >
      <motion.div
        className="w-[420px] p-6 bg-white rounded-2xl shadow-2xl"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6">
          <h5 className="text-lg font-semibold text-gray-800 mb-2">{title}</h5>
          <p className="text-sm text-gray-600 mb-4">{message}</p>
          <input
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            placeholder={placeholder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && value.trim() && onConfirm(value)}
            autoFocus
          />
        </div>
        <div className="flex justify-end gap-3">
          <button
            className="px-5 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
            onClick={onCancel}
          >
            Hủy
          </button>
          <button
            className="px-5 py-2.5 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => value.trim() && onConfirm(value)}
            disabled={!value.trim()}
          >
            Xác nhận
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function StudentTable() {
  const [classSel, setClassSel] = useState<string>('L1');
  const { students, loading, addStudent, deleteStudent, updateStudentClass, reload } = useStudents(classSel);

  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState(students);
  const [editModal, setEditModal] = useState<Student | null>(null);

  const { toasts, showToast, removeToast } = useToast();

  const [confirmDialog, setConfirmDialog] = useState<{ title: string; message: string; onConfirm: () => void } | null>(null);
  const [promptDialog, setPromptDialog] = useState<{ title: string; message: string; placeholder: string; onConfirm: (value: string) => void } | null>(null);

  React.useEffect(() => { setFiltered(students); }, [students]);

  const handleAdd = useCallback(async (s: any) => {
    try {
      await addStudent(s);
      showToast('Thêm sinh viên thành công!', 'success');
    } catch (error) {
      showToast('Lỗi khi thêm sinh viên', 'error');
    }
  }, [addStudent, showToast]);

  const handleDelete = useCallback(async (mssv: string) => {
    setConfirmDialog({
      title: 'Xác nhận xóa',
      message: 'Bạn có chắc chắn muốn xóa sinh viên này không? Hành động này không thể hoàn tác.',
      onConfirm: async () => {
        setConfirmDialog(null);
        try {
          await deleteStudent(mssv);
          showToast('Xóa sinh viên thành công!', 'success');
        } catch (error) {
          showToast('Lỗi khi xóa sinh viên', 'error');
        }
      }
    });
  }, [deleteStudent, showToast]);


  const handleEditSubmit = useCallback(async (s: Student) => {
    try {
      await StudentAPI.updateInfo(s.mssv, s); // gọi API update info
      showToast('Cập nhật sinh viên thành công!', 'success');
      reload(); // reload danh sách sau khi cập nhật
    } catch (error) {
      showToast('Lỗi khi cập nhật sinh viên', 'error');
    } finally {
      setEditModal(null);
    }
  }, [showToast, reload]);



  const handleUpdateClass = useCallback(async (mssv: string) => {
    setPromptDialog({
      title: 'Chuyển lớp',
      message: 'Nhập mã lớp mới (L1 hoặc L2):',
      placeholder: 'Ví dụ: L1, L2',
      onConfirm: async (newClass: string) => {
        setPromptDialog(null);
        if (!['L1', 'L2'].includes(newClass.toUpperCase())) {
          showToast('Mã lớp không hợp lệ! Chỉ chấp nhận L1 hoặc L2', 'error');
          return;
        }
        try {
          await updateStudentClass(mssv, newClass.toUpperCase());
          showToast('Chuyển lớp thành công!', 'success');
        } catch (error) {
          showToast('Lỗi khi chuyển lớp', 'error');
        }
      }
    });
  }, [updateStudentClass, showToast]);

  const handleSearch = useCallback(async () => {
    const key = search.trim();
    if (!key) {
      setFiltered(students);
      showToast('Đã xóa bộ lọc tìm kiếm', 'info');
      return;
    }
    try {
      const res = await StudentAPI.search(encodeURIComponent(key))
      if (!res) throw new Error('Search failed');
      setFiltered(res);
      showToast(`Tìm thấy ${res.length} kết quả`, 'info');
    } catch (error) {
      showToast('Lỗi khi tìm kiếm', 'error');
    }
  }, [search, students, showToast]);

  const rows = useMemo(() => filtered.map((sv, index) => (
    <motion.tr
      key={sv.mssv}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="hover:bg-green-50 border-b border-gray-100 transition-colors"
    >
      <td className="px-4 py-4">
        <span className="font-medium text-gray-900">{sv.mssv}</span>
      </td>
      <td className="px-4 py-4">
        <span className="text-gray-700">{sv.hoten}</span>
      </td>
      <td className="px-4 py-4">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${sv.phai === 'M' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'
          }`}>
          {sv.phai === 'M' ? 'Nam' : 'Nữ'}
        </span>
      </td>
      <td className="px-4 py-4">
        <span className="text-gray-600 text-sm">{sv.ngaysinh?.slice(0, 10)}</span>
      </td>
      <td className="px-4 py-4">
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-semibold">
          {sv.mslop}
        </span>
      </td>
      <td className="px-4 py-4">
        <span className="text-gray-900 font-medium">{sv.hocbong?.toLocaleString()} đ</span>
      </td>
      <td className="px-4 py-4">
        <div className="flex items-center gap-2">
          <button
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors text-sm font-medium"
            onClick={() => handleUpdateClass(sv.mssv)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            Chuyển
          </button>
          <button
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium"
            onClick={() => setEditModal(sv)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5h6m-6 4h6m-6 4h6m-6 4h6M5 5h.01M5 9h.01M5 13h.01M5 17h.01" />
            </svg>
            Thông tin
          </button>

          <button
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors text-sm font-medium"
            onClick={() => handleDelete(sv.mssv)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Xóa
          </button>
        </div>
      </td>
    </motion.tr>
  )), [filtered, handleDelete, handleUpdateClass]);

  return (
    <>
      {/* Toast Container */}
      <ToastContainer toasts={toasts} onClose={removeToast} />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div className="flex gap-4 items-center">
            <h2 className="text-3xl font-bold text-gray-800">Danh sách sinh viên</h2>
            <div className="flex items-center gap-2 bg-white rounded-xl shadow-sm border border-gray-200 px-1 py-1">
              <select
                className="px-4 py-2 bg-transparent border-none focus:outline-none cursor-pointer font-medium text-gray-700 appearance-none pr-8"
                value={classSel}
                onChange={e => setClassSel(e.target.value)}
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 0.5rem center", backgroundSize: "1rem" }}
              >
                <option value="L1">Lớp 1</option>
                <option value="L2">Lớp 2</option>
              </select>
            </div>
            <button
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-medium rounded-xl transition-colors shadow-sm"
              onClick={() => reload()}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Làm mới
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                className="w-72 pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm"
                placeholder="Tìm theo MSSV hoặc tên..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <button
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-700 hover:bg-gray-800 text-white font-medium rounded-xl transition-colors shadow-sm"
              onClick={handleSearch}
            >
              Tìm kiếm
            </button>
            <button
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg"
              onClick={() => setShowAdd(true)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Thêm sinh viên
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="py-20">
              <Loader />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                    <th className="px-4 py-4 text-left text-sm font-semibold">MSSV</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Họ và tên</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Giới tính</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Ngày sinh</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Lớp</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Học bổng</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length > 0 ? rows : (
                    <tr>
                      <td colSpan={7} className="px-4 py-12 text-center text-gray-500">
                        <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                        <p className="text-lg font-medium">Không có dữ liệu</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showAdd && <StudentModal onClose={() => setShowAdd(false)} onSubmit={handleAdd} />}
        {confirmDialog && (
          <ConfirmDialog
            title={confirmDialog.title}
            message={confirmDialog.message}
            onConfirm={confirmDialog.onConfirm}
            onCancel={() => setConfirmDialog(null)}
          />
        )}
        {promptDialog && (
          <PromptDialog
            title={promptDialog.title}
            message={promptDialog.message}
            placeholder={promptDialog.placeholder}
            onConfirm={promptDialog.onConfirm}
            onCancel={() => setPromptDialog(null)}
          />
        )}

        {editModal && <StudentInfoModal
          student={editModal}
          onClose={() => setEditModal(null)}
          onUpdated={reload}
          onDeleted={reload}
        />}

      </AnimatePresence>
    </>
  );
}