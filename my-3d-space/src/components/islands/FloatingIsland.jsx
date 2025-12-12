import React, { useMemo } from 'react';
import * as THREE from 'three';

function Rock({ position, scale, rotation }) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={scale} />
      <meshStandardMaterial color="#8a8a8a" roughness={0.8} metalness={0.1} />
    </mesh>
  );
}

// A simple tree
function Tree({ position }) {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh castShadow>
        <cylinderGeometry args={[0.05, 0.1, 0.5, 8]} />
        <meshStandardMaterial color="#5c3a21" />
      </mesh>
      {/* Crown */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <icosahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color="#55a630" flatShading />
      </mesh>
    </group>
  );
}

// A simple crystal
function Crystal({ position, scale = [1, 1, 1] }) {
    const finalScale = Array.isArray(scale) ? scale : [scale, scale, scale];
    return (
      <mesh position={position} castShadow>
        <coneGeometry args={[0.2 * finalScale[0], 0.8 * finalScale[1], 6]} />
        <meshStandardMaterial
          color="#a450e1"
          roughness={0.1}
          metalness={0.2}
          emissive="#621e8a"
          emissiveIntensity={0.5}
        />
      </mesh>
    );
  }

// A simple flower
function Flower({ position, color = '#ff4d6d' }) {
    return (
      <group position={position}>
        {/* Stem */}
        <mesh>
          <cylinderGeometry args={[0.02, 0.02, 0.2, 4]} />
          <meshStandardMaterial color="#3a6b2a" />
        </mesh>
        {/* Petals */}
        <mesh position={[0, 0.1, 0]}>
          <sphereGeometry args={[0.08, 16, 8]} />
          <meshStandardMaterial color={color} flatShading />
        </mesh>
      </group>
    );
  }

// A simple ruin piece
function Ruin({ position, rotation, scale = [1, 1, 1] }) {
    return (
        <mesh position={position} rotation={rotation} castShadow receiveShadow>
            <boxGeometry args={scale} />
            <meshStandardMaterial color="#a0a0a0" roughness={0.7} metalness={0.1} />
        </mesh>
    );
}


function FloatingIsland({ type = 'grass', onIslandClick = () => {}, shapeParams = { radiusX: 4, radiusY: 2 } }) {
  // Use useMemo to create the island shape only once
  const islandShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.absellipse(0, 0, shapeParams.radiusX, shapeParams.radiusY, 0, Math.PI * 2, false);
    return shape;
  }, [shapeParams]);

  const extrudeSettings = {
    steps: 2,
    depth: 2, // Increased depth for thicker islands
    bevelEnabled: true,
    bevelThickness: 0.5,
    bevelSize: 0.5,
    bevelOffset: 0,
    bevelSegments: 8,
  };
  
  const islandColor = type === 'grass' ? '#ad8b6b' : type === 'rocky' ? '#a9a9a9' : '#d2b48c';

  const handleClick = (e) => {
    e.stopPropagation();
    onIslandClick();
  }

  const topLayerRadius = Math.max(shapeParams.radiusX, shapeParams.radiusY) * 0.95;

  return (
    <group position={[0, -2, 0]} onClick={handleClick}>
      {/* Main island base */}
      <mesh castShadow receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <extrudeGeometry args={[islandShape, extrudeSettings]} />
        <meshStandardMaterial color={islandColor} roughness={0.9} metalness={0.1} />
      </mesh>
      
      {type === 'grass' && (
        <>
          {/* Top grass layer */}
          <mesh position={[0, 1.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[topLayerRadius, 32]} />
            <meshStandardMaterial color="#7ca95d" roughness={1} metalness={0} />
          </mesh>

          {/* Add some trees and rocks */}
          <Tree position={[-1.5, 1.2, 1]} />
          <Tree position={[1, 1.2, -1.5]} />
          <Tree position={[1.8, 1.2, 0.5]} />
          <Tree position={[-2.5, 1.2, -0.8]} />
          <Tree position={[0.5, 1.2, 2.2]} />
          
          <Rock position={[2.5, 0.8, -1]} scale={[1, 1, 1.5]} rotation={[0.2, 0.5, 0]}/>
          <Rock position={[-2, 0.8, -1.5]} scale={[1.2, 0.8, 1.2]} rotation={[-0.1, -0.6, 0]}/>
          <Rock position={[-3, 0.8, 0.5]} scale={[0.8, 1.5, 1]} rotation={[0.4, -0.2, 0.3]}/>
          <Rock position={[0, 0.8, -3]} scale={[1.1, 1.1, 0.9]} rotation={[-0.3, 0.7, -0.1]}/>

          {/* Add some flowers */}
          <Flower position={[-0.5, 1.1, 1.8]} color="#ff4d6d" />
          <Flower position={[-0.8, 1.1, 1.5]} color="#ff8fa3" />
          <Flower position={[2.2, 1.1, -0.5]} color="#fca311" />
          <Flower position={[2, 1.1, -0.8]} color="#e85d04" />
          <Flower position={[0, 1.1, -2]} color="#ade8f4" />
          <Flower position={[-1.8, 1.1, 2.5]} color="#90f1ef" />
          <Flower position={[3, 1.1, 0.2]} color="#cfbaf0" />
        </>
      )}

      {type === 'rocky' && (
        <>
          <Rock position={[2, 0.9, -0.5]} scale={[1.5, 1.5, 2]} rotation={[0.3, 0.8, 0.1]}/>
          <Rock position={[-1.5, 0.8, -1]} scale={[1.8, 1, 1.4]} rotation={[-0.2, -0.7, -0.2]}/>
          <Rock position={[-0.5, 1, 2.5]} scale={[1, 2, 1]} rotation={[0.1, 0.3, -0.1]}/>
          <Rock position={[3, 1.2, 1.5]} scale={[2, 1.2, 1.8]} rotation={[-0.4, 0.2, 0.5]}/>
          <Ruin position={[-0.5, 1.5, 1.5]} scale={[0.4, 2, 0.4]} rotation={[0.1, 0, -0.2]} />
          <Ruin position={[2.8, 1.8, -2]} scale={[0.5, 2.5, 0.5]} rotation={[0.2, 0.8, 0.1]} />
          <Ruin position={[-2, 1.2, -2.5]} scale={[0.3, 1.5, 0.3]} rotation={[-0.1, -0.5, 0.3]} />
        </>
      )}

      {type === 'desert' && (
        <>
          {/* Top sand layer */}
          <mesh position={[0, 1.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[3.8, 32]} />
            <meshStandardMaterial color="#e6cba1" roughness={1} metalness={0} />
          </mesh>

          {/* Add some crystals */}
          <Crystal position={[-1.2, 1.5, 0.8]} scale={[1, 1.5, 1]} />
          <Crystal position={[1.5, 1.2, -1]} scale={[0.8, 1, 0.8]} />
          <Crystal position={[0.5, 1, 1.5]} scale={[1.2, 0.8, 1.2]}/>
          <Crystal position={[-2, 1.8, -0.5]} scale={[1.5, 2, 1.5]}/>
          <Crystal position={[2.8, 1, 2]} scale={[1, 1, 1]}/>
          <Ruin position={[1.8, 1, 0]} scale={[0.3, 1, 0.3]} rotation={[0, 0.5, 0.3]} />
          <Ruin position={[-1, 1.2, -2]} scale={[0.4, 1.2, 0.4]} rotation={[0.1, -0.3, -0.2]} />
        </>
      )}
    </group>
  );
}

export default FloatingIsland;