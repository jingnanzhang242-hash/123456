/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl font-sans font-medium tracking-tight text-zinc-900 mb-8">
          欢迎来到我的页面
        </h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-zinc-900 text-white rounded-xl font-medium shadow-md hover:bg-zinc-800 transition-colors cursor-pointer"
          onClick={() => alert("按钮被点击了！")}
        >
          点击我
        </motion.button>
      </motion.div>
    </div>
  );
}
