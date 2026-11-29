import { motion } from 'motion/react';

export function LoadingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090e12] px-6 text-center"
    >
      <div className="max-w-md space-y-5">
        <p className="text-xs font-medium tracking-[0.24em] text-[#c8a25a] uppercase">
          A Trilateral Youth Cultural Story Lab
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[0.14em] text-[#f3efe6]">
          CULTURAL ROOTS, YOUTH VOICES
        </h1>
        <div className="mx-auto h-px w-48 overflow-hidden bg-white/10">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
            className="h-full w-1/2 bg-[#d4af6e]"
          />
        </div>
        <p className="text-xs tracking-[0.12em] text-[#9b9384]">
          Preparing the 3D Cultural Courtyard
        </p>
      </div>
    </motion.div>
  );
}
