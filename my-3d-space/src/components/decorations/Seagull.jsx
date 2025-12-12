import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Seagull = ({ position, rotationY }) => {
  const wing1Ref = useRef();
  const wing2Ref = useRef();

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    if (wing1Ref.current && wing2Ref.current) {
      wing1Ref.current.rotation.z = Math.sin(time * 10) * 0.5;
      wing2Ref.current.rotation.z = -Math.sin(time * 10) * 0.5;
    }
  });

  return (
    <group position={position} rotation-y={rotationY}>
      {/* Body */}
      <mesh>
        <boxGeometry args={[0.2, 0.2, 1]} />
        <meshStandardMaterial color="white" />
      </mesh>
      {/* Wing 1 */}
      <mesh ref={wing1Ref} position={[-0.5, 0, 0]}>
        <boxGeometry args={[1, 0.1, 0.2]} />
        <meshStandardMaterial color="white" />
      </mesh>
      {/* Wing 2 */}
      <mesh ref={wing2Ref} position={[0.5, 0, 0]}>
        <boxGeometry args={[1, 0.1, 0.2]} />
        <meshStandardMaterial color="white" />
      </mesh>
    </group>
  );
};

export default Seagull;