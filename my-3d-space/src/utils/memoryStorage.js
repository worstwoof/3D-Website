import { memoriesData } from '../data';

const STORAGE_KEY = 'cyberpunk_memories';

// 初始化：从 data.js 迁移到 LocalStorage（仅首次）
export const initializeMemories = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memoriesData));
      return memoriesData;
    }
    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to initialize memories:', error);
    return memoriesData;
  }
};

// 获取所有记忆
export const getMemories = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : memoriesData;
  } catch (error) {
    console.error('Failed to get memories:', error);
    return memoriesData;
  }
};

// 添加新记忆
export const addMemory = (memory) => {
  try {
    const memories = getMemories();
    const newId = Math.max(...memories.map(m => m.id), 0) + 1;
    const newMemory = {
      ...memory,
      id: newId,
      date: memory.date || new Date().toISOString().split('T')[0]
    };
    const updatedMemories = [...memories, newMemory];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMemories));
    return { success: true, memory: newMemory };
  } catch (error) {
    if (error.name === 'QuotaExceededError') {
      return { success: false, error: 'Storage quota exceeded. Please delete some memories.' };
    }
    console.error('Failed to add memory:', error);
    return { success: false, error: 'Failed to add memory' };
  }
};

// 更新记忆
export const updateMemory = (id, updates) => {
  try {
    const memories = getMemories();
    const index = memories.findIndex(m => m.id === id);
    if (index === -1) {
      return { success: false, error: 'Memory not found' };
    }
    memories[index] = { ...memories[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
    return { success: true, memory: memories[index] };
  } catch (error) {
    console.error('Failed to update memory:', error);
    return { success: false, error: 'Failed to update memory' };
  }
};

// 删除记忆
export const deleteMemory = (id) => {
  try {
    const memories = getMemories();
    const filteredMemories = memories.filter(m => m.id !== id);
    if (filteredMemories.length === memories.length) {
      return { success: false, error: 'Memory not found' };
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredMemories));
    return { success: true };
  } catch (error) {
    console.error('Failed to delete memory:', error);
    return { success: false, error: 'Failed to delete memory' };
  }
};

// 清空所有记忆（恢复默认）
export const resetMemories = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memoriesData));
    return { success: true };
  } catch (error) {
    console.error('Failed to reset memories:', error);
    return { success: false, error: 'Failed to reset memories' };
  }
};
