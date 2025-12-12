import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function AddMemoryModal({ isOpen, onClose, onAddMemory }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      // Basic validation
      alert('Title and content cannot be empty.');
      return;
    }
    onAddMemory({ title, content });
    // Reset form
    setTitle('');
    setContent('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full p-8 rounded-lg shadow-2xl"
            style={{ background: 'var(--card-background)' }}
          >
            <form onSubmit={handleSubmit}>
              <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: 'var(--text-primary)' }}>
                Create a New Memory
              </h2>
              
              <div className="mb-4">
                <label htmlFor="title" className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-accent-color focus:border-transparent"
                  style={{ background: '#fff' }}
                />
              </div>

              <div className="mb-6">
                <label htmlFor="content" className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                  Content
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows="4"
                  className="w-full px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-accent-color focus:border-transparent"
                  style={{ background: '#fff' }}
                />
              </div>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2 rounded-md text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-md text-sm font-medium"
                  style={{ background: 'var(--accent-color)', color: 'var(--text-primary)'}}
                >
                  Create
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AddMemoryModal;
