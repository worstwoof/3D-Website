import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initializeMemories, getMemories, addMemory as addMemoryStorage, updateMemory as updateMemoryStorage, deleteMemory as deleteMemoryStorage } from '../utils/memoryStorage';

const MemoryContext = createContext();

export const useMemory = () => {
  const context = useContext(MemoryContext);
  if (!context) {
    throw new Error('useMemory must be used within MemoryProvider');
  }
  return context;
};

export const MemoryProvider = ({ children }) => {
  // 记忆数据状态
  const [memories, setMemories] = useState([]);

  // 当前活跃的记忆索引（用于时间线高亮）
  const [activeMemoryIndex, setActiveMemoryIndex] = useState(0);

  // 目标记忆索引（用于跳转）
  const [targetMemoryIndex, setTargetMemoryIndex] = useState(null);

  // 音乐播放器状态
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);

  // 时间线展开状态
  const [timelineOpen, setTimelineOpen] = useState(true);

  // 表单模态框状态
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMemory, setEditingMemory] = useState(null);

  // 初始化记忆数据
  useEffect(() => {
    const initialMemories = initializeMemories();
    setMemories(initialMemories);
  }, []);

  // 添加记忆
  const addMemory = useCallback((memory) => {
    const result = addMemoryStorage(memory);
    if (result.success) {
      setMemories(getMemories());
    }
    return result;
  }, []);

  // 更新记忆
  const updateMemory = useCallback((id, updates) => {
    const result = updateMemoryStorage(id, updates);
    if (result.success) {
      setMemories(getMemories());
    }
    return result;
  }, []);

  // 删除记忆
  const deleteMemory = useCallback((id) => {
    const result = deleteMemoryStorage(id);
    if (result.success) {
      setMemories(getMemories());
    }
    return result;
  }, []);

  // 跳转到指定记忆
  const jumpToMemory = useCallback((index) => {
    if (index >= 0 && index < memories.length) {
      setTargetMemoryIndex(index);
    }
  }, [memories.length]);

  // 打开添加表单
  const openAddForm = useCallback(() => {
    setEditingMemory(null);
    setIsFormOpen(true);
  }, []);

  // 打开编辑表单
  const openEditForm = useCallback((memory) => {
    setEditingMemory(memory);
    setIsFormOpen(true);
  }, []);

  // 关闭表单
  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingMemory(null);
  }, []);

  const value = {
    // 数据
    memories,

    // 导航状态
    activeMemoryIndex,
    setActiveMemoryIndex,
    targetMemoryIndex,
    setTargetMemoryIndex,
    jumpToMemory,

    // 音乐播放器
    isPlaying,
    setIsPlaying,
    volume,
    setVolume,
    isMuted,
    setIsMuted,

    // 时间线
    timelineOpen,
    setTimelineOpen,

    // 表单
    isFormOpen,
    editingMemory,
    openAddForm,
    openEditForm,
    closeForm,

    // CRUD 操作
    addMemory,
    updateMemory,
    deleteMemory,
  };

  return (
    <MemoryContext.Provider value={value}>
      {children}
    </MemoryContext.Provider>
  );
};
