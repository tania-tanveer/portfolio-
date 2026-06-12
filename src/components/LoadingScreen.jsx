import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-[#09070f]"
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
    >
      <div className="text-center">
        <motion.div
          className="mx-auto mb-5 h-16 w-16 rounded-full border-4 border-violet-400/20 border-t-fuchsia-300"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <motion.p
          className="text-sm font-bold uppercase tracking-[0.35em] text-purple-200"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Loading Portfolio
        </motion.p>
      </div>
    </motion.div>
  );
}
