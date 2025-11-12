"use client";
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="flex justify-center py-10">
      <motion.div
        className="h-10 w-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
    </div>
  );
}