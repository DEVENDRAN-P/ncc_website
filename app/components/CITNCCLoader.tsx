import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface LoaderProps {
  onComplete?: () => void;
}

export default function CITNCCLoader({ onComplete }: LoaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] overflow-hidden bg-white flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50 to-red-50" />

          <motion.div
            className="absolute w-[900px] h-[900px] rounded-full border border-blue-200"
            animate={{ rotate: 360 }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="absolute top-1/2 left-1/2 h-[450px] w-[2px] -translate-x-1/2 -translate-y-full bg-gradient-to-b from-blue-500 to-transparent" />
          </motion.div>

          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-2 w-2 rounded-full bg-blue-300"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-20, 20, -20],
                  opacity: [0.2, 1, 0.2],
                }}
                transition={{
                  duration: 3 + Math.random() * 3,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>

          <div className="relative flex flex-col items-center">
            <div className="flex items-center gap-16">
              <motion.img
                src="/cit-logo.png"
                alt="CIT Logo"
                className="w-40 h-40 object-contain drop-shadow-2xl"
                initial={{ x: -300, rotateY: -45, opacity: 0 }}
                animate={{
                  x: 0,
                  rotateY: 0,
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                }}
              />

              <motion.img
                src="/ncc-logo-.png"
                alt="NCC Logo"
                className="w-40 h-40 object-contain drop-shadow-2xl"
                initial={{ x: 300, rotateY: 45, opacity: 0 }}
                animate={{
                  x: 0,
                  rotateY: 0,
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                }}
              />
            </div>

            <motion.div
              className="absolute w-[420px] h-[420px] rounded-full border-2 border-red-500/30"
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />

            <motion.div
              className="absolute w-[520px] h-[520px] rounded-full border border-blue-400/30"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />

            <motion.div
              className="flex items-center gap-4 mt-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <img src="/cit-logo.png" alt="CIT" className="w-10 h-10 object-contain" />
              <img src="/ncc-logo-.png" alt="NCC" className="w-10 h-10 object-contain" />
            </motion.div>

            <motion.h1
              className="text-6xl font-black tracking-wider"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <span style={{ color: "#D32F2F" }}>CIT </span>
              <span style={{ color: "#0B2E59" }}>N</span>
              <span style={{ color: "#D32F2F" }}>C</span>
              <span style={{ color: "#4FC3F7" }}>C</span>
            </motion.h1>

            <motion.p
              className="mt-4 text-lg tracking-[0.3em] text-slate-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              UNITY AND DISCIPLINE
            </motion.p>

            <motion.div
              className="mt-10 h-1 w-72 overflow-hidden rounded-full bg-slate-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-red-600 via-blue-700 to-sky-400"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 4 }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
