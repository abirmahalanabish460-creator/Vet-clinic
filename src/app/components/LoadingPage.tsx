import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function LoadingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
      <div className="text-center">
        {/* Animated paw prints */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <motion.div
            className="absolute inset-0"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full text-blue-500"
              fill="currentColor"
            >
              {/* Main paw pad */}
              <ellipse cx="50" cy="60" rx="18" ry="22" />
              {/* Toe pads */}
              <ellipse cx="30" cy="35" rx="10" ry="14" />
              <ellipse cx="45" cy="28" rx="10" ry="14" />
              <ellipse cx="60" cy="28" rx="10" ry="14" />
              <ellipse cx="75" cy="35" rx="10" ry="14" />
            </svg>
          </motion.div>
        </div>

        {/* Animated hearts */}
        <div className="flex justify-center gap-2 mb-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0],
                y: [0, -20, -40],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
            </motion.div>
          ))}
        </div>

        {/* Loading text */}
        <motion.h2
          className="text-2xl text-gray-700 mb-4"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Loading...
        </motion.h2>

        {/* Progress bar */}
        <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mx-auto">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-400 to-green-400"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </div>

        <p className="mt-6 text-gray-500 text-sm">
          Caring for your furry friends...
        </p>
      </div>
    </div>
  );
}
