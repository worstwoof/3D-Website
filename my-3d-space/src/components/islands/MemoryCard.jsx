import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

function MemoryCard({ memory, position, onClick }) {
  const groupRef = useRef(); // Ref for the whole group
  const meshRef = useRef(); // Ref for the Icosahedron (for floating animation)
  const lightRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);

  // Animation targets
  const targetScale = hovered ? 1.2 : 1;
  const targetZOffset = hovered ? 0.5 : 0; // Move forward a bit on hover

  // Floating animation and custom hover effect
  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating for the whole group (relative to its base position)
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.1;
      
      // Magnetic hover effect
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      
      // Move forward on Z-axis
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, position[2] + targetZOffset, 0.1);

      // Gentle rotation
      groupRef.current.rotation.y += 0.001;
      groupRef.current.rotation.x += 0.0005;
    }
    
    // Light intensity on hover
    if (lightRef.current) {
        lightRef.current.intensity = hovered ? 5.0 : 2.0;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation(); // Prevent event from bubbling up to the island or other elements
    onClick(memory);
    setActive(!active);
  };

  return (
    <group 
      ref={groupRef} // Attach ref to the group
      position={position}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }} // Stop propagation
      onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }} // Stop propagation
      onClick={handleClick}
    >
      <Icosahedron ref={meshRef} args={[1, 0]} castShadow>
        <meshStandardMaterial
          color={hovered ? "#ffffff" : "#ffdab9"}
          roughness={0.1}
          metalness={0.0}
        />
      </Icosahedron>
      
      {/* Light emanating from the crystal */}
      <pointLight 
        ref={lightRef}
        color="#ffdab9" // Peach color
        distance={10}
        intensity={2.0} 
      />

      {/* Show text on hover */}
      {hovered && (
        <>
          <Text
            position={[0, 1.5, 0]}
            fontSize={0.25}
            color="#333333"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.01}
            outlineColor="#ffffff"
          >
            {memory.title}
          </Text>
          <Text
            position={[0, -1.5, 0]}
            fontSize={0.15}
            color="#555555"
            anchorX="center"
            anchorY="middle"
          >
            {memory.date}
          </Text>
        </>
      )}
    </group>
  );
}

export default MemoryCard;
