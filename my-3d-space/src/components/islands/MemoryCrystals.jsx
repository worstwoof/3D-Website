import React from 'react';
import MemoryCard from './MemoryCard';

// Component to arrange memory crystals in a circle
function MemoryCrystals({ memories, onCardClick, scale = 1 }) {
  if (!memories || memories.length === 0) {
    return null;
  }
  
  const radius = 8 * scale; // Adjust base radius and multiply by scale
  const angleStep = (Math.PI * 2) / memories.length;

  return (
    <>
      {memories.map((memory, index) => {
        const angle = angleStep * index;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 2) * 2 + 3 * scale; // Adjust vertical position based on scale
        const position = [x, y, z];

        return (
          <MemoryCard
            key={memory.id}
            memory={memory}
            position={position}
            onClick={() => onCardClick(memory, position)}
          />
        );
      })}
    </>
  );
}

export default MemoryCrystals;
