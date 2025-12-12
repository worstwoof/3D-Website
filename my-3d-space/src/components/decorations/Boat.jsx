import React, { useMemo } from 'react';
import * as THREE from 'three';

function Boat({ position, rotationY, scale = 1 }) {
  const hullShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.5, -1);
    shape.bezierCurveTo(-2.5, -1, -1.5, -1.5, 0, -1.5);
    shape.bezierCurveTo(0, -1.5, 1.5, -1.5, 2.5, -1);
    shape.lineTo(2.5, 1);
    shape.lineTo(-2.5, 1);
    shape.lineTo(-2.5, -1);
    return shape;
  }, []);

  const extrudeSettings = {
    steps: 1,
    depth: 3, // Increased depth for a longer boat
    bevelEnabled: false,
  };

  const sailShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0, 4);
    shape.lineTo(3, 2);
    shape.lineTo(0, 0);
    return shape;
  }, []);

  return (
    <group position={position} rotation-y={rotationY} scale={scale}>
      {/* Hull */}
      <mesh castShadow receiveShadow>
        <extrudeGeometry args={[hullShape, extrudeSettings]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {/* Mast */}
      <mesh position={[0, 2, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 5, 6]} />
        <meshStandardMaterial color="#696969" />
      </mesh>
      {/* Sail */}
      <mesh position={[0.2, 1.5, 0]} castShadow>
        <shapeGeometry args={[sailShape]} />
        <meshStandardMaterial color="#F5F5DC" side={THREE.DoubleSide} />
      </mesh>
      {/* Cabin */}
      <mesh position={[-0.75, 1.5, 0]} castShadow>
        <boxGeometry args={[2, 1.5, 2]} />
        <meshStandardMaterial color="#A0522D" />
      </mesh>
      {/* Rudder */}
      <mesh position={[2.6, 0, 0]} castShadow>
        <boxGeometry args={[0.2, 1, 0.2]} />
        <meshStandardMaterial color="#696969" />
      </mesh>
    </group>
  );
}

export default Boat;