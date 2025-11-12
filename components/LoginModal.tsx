"use client";
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/useToast";
import ToastContainer from "./toast/ToastContainer";

export default function LoginModal({ onSuccess }: { onSuccess: () => void }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const envUser = process.env.NEXT_PUBLIC_LOGIN_USER || 'sa';
  const envPass = process.env.NEXT_PUBLIC_LOGIN_PASS || 'sa';
  const { toasts, showToast, removeToast } = useToast();

  const login = useCallback(() => {
    if (user === envUser && pass === envPass) {
      sessionStorage.setItem('qlsv_auth', '1');
      showToast('Đăng nhập thành công!', 'success');
      setTimeout(onSuccess, 500);
    } else {
      showToast('Tên đăng nhập hoặc mật khẩu không đúng!', 'error');
    }
  }, [user, pass, onSuccess, envUser, envPass, showToast]);
  return (
    <>
      <ToastContainer toasts={toasts} onClose={removeToast} />
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="w-[420px] p-8 bg-white rounded-3xl shadow-2xl border border-green-100"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-4 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Đăng nhập</h3>
            <p className="text-sm text-gray-500">Vui lòng nhập thông tin đăng nhập</p>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tên đăng nhập</label>
              <input
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                value={user}
                onChange={e => setUser(e.target.value)}
                placeholder="Nhập tên đăng nhập"
                onKeyPress={(e) => e.key === 'Enter' && login()}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mật khẩu</label>
              <input
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                type="password"
                value={pass}
                onChange={e => setPass(e.target.value)}
                placeholder="Nhập mật khẩu"
                onKeyPress={(e) => e.key === 'Enter' && login()}
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              onClick={login}
            >
              Đăng nhập
            </button>
            <button
              className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all"
              onClick={() => { setUser(envUser); setPass(envPass); }}
              title="Tự động điền thông tin"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}