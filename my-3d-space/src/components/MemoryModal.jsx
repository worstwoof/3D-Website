import { motion, AnimatePresence } from 'framer-motion';

function MemoryModal({ memory, isOpen, onClose }) {
  if (!memory) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{
              background: 'rgba(50, 50, 50, 0.5)',
              backdropFilter: 'blur(10px)'
            }}
          >
            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl"
              style={{
                background: 'var(--card-background)',
              }}
            >
              {/* Image Container */}
              <div className="relative h-80 overflow-hidden rounded-t-lg">
                <img
                  src={memory.image}
                  alt={memory.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 60%, rgba(0, 0, 0, 0.5) 100%)',
                  }}
                />
              </div>

              {/* Content Area */}
              <div className="p-8">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full transition-all bg-white/50 hover:bg-white/80"
                >
                  <span className="text-2xl font-light text-gray-700">&times;</span>
                </button>

                {/* Date */}
                <p className="text-sm text-gray-500 mb-2">
                  {memory.date}
                </p>

                {/* Title */}
                <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                  {memory.title}
                </h2>

                {/* Content */}
                <p className="text-gray-700 leading-relaxed text-base mb-6" style={{ color: 'var(--text-secondary)' }}>
                  {memory.content}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {memory.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-xs rounded-full"
                      style={{
                        background: 'var(--accent-color)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default MemoryModal;
