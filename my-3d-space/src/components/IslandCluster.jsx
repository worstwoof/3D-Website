import React from 'react';
import FloatingIsland from './islands/FloatingIsland';
import MemoryCrystals from './islands/MemoryCrystals';

function IslandCluster({ memories, onMemoryClick, onIslandClick, position, type = 'grass', scale = 1, shapeParams }) {
    return (
        <group position={position} scale={scale}>
            <FloatingIsland type={type} onIslandClick={() => onIslandClick(position)} shapeParams={shapeParams} />
            <MemoryCrystals memories={memories} scale={scale} onCardClick={(memory, crystalPosition) => {
                // We need to transform the crystal position from local cluster space to world space before passing it up.
                const worldCrystalPosition = [
                    position[0] + crystalPosition[0] * scale,
                    position[1] + crystalPosition[1] * scale,
                    position[2] + crystalPosition[2] * scale
                ];
                onMemoryClick(memory, worldCrystalPosition, position);
            }} />
        </group>
    );
}

export default IslandCluster;
