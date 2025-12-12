import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three/src/loaders/TextureLoader';
import { Mesh, CylinderGeometry, MeshStandardMaterial } from 'three';

const Lighthouse = () => {
    const rockShape = useMemo(() => {
        const shape = new THREE.Shape();
        shape.moveTo(-15, -10);
        shape.bezierCurveTo(-15, -10, -12, -15, -5, -12);
        shape.bezierCurveTo(-5, -12, 5, -20, 10, -8);
        shape.bezierCurveTo(10, -8, 15, -10, 12, -5);
        shape.bezierCurveTo(12, -5, 10, 0, 5, 0);
        shape.bezierCurveTo(5, 0, 0, 5, -5, 0);
        shape.bezierCurveTo(-5, 0, -15, -5, -15, -10);
        return shape;
    }, []);

    const extrudeSettings = {
        steps: 2,
        depth: 4,
        bevelEnabled: true,
        bevelThickness: 1,
        bevelSize: 1,
        bevelSegments: 2,
    };

    const windowShape = useMemo(() => {
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.absarc(0, 0.5, 0.5, 0, Math.PI, false);
        shape.lineTo( -0.5, 0);
        return shape;
    }, []);

    const gridTexture = useLoader(TextureLoader, 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBmaWxsPSJub25lIi8+PHBhdGggc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSIyIiBkPSJNMCAxMEwyMCAxME0xMCAwTDEwIDIwIi8+PC9zdmc+');
    gridTexture.wrapS = gridTexture.wrapT = THREE.RepeatWrapping;
    gridTexture.repeat.set(4, 4);

    return (
        <group position={[-40, 0, -40]}>
            {/* Rocky Base */}
            <mesh position={[0, -14, 0]} rotation-x={-Math.PI * 0.5}>
                <extrudeGeometry args={[rockShape, extrudeSettings]} />
                <meshStandardMaterial color="#222" roughness={0.8} />
            </mesh>
            
            {/* Beach */}
            <mesh position={[5, -13.5, 5]}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={6}
                        array={new Float32Array([
                            -5, 0, -5,
                            5, 0, -5,
                            5, -1, 5,
                            -5, -1, 5,
                            -5, 0, 0,
                            0, -1, 5,
                        ])}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="index"
                        count={12}
                        array={new Uint16Array([
                            0, 1, 2,
                            0, 2, 3,
                            0, 4, 5,
                            0, 5, 3,
                        ])}
                    />
                </bufferGeometry>
                <meshStandardMaterial color="#f0e68c" roughness={0.9} flatShading />
            </mesh>

            {/* Reflection */}
            <mesh position={[0, -14.5, 0]} rotation-x={-Math.PI * 0.5} scale={[1.1, 1.1, 1.1]}>
                <planeGeometry args={[30, 15]} />
                <meshStandardMaterial color="black" transparent opacity={0.4} roughness={0.2} />
            </mesh>

            {/* Lighthouse Structure */}
            <group position-y={-12}>
                {/* Red Base */}
                <mesh>
                    <cylinderGeometry args={[4, 4.2, 4, 16]} />
                    <meshStandardMaterial color="red" />
                </mesh>
                {/* White Stripe 1 */}
                <mesh position-y={4}>
                    <cylinderGeometry args={[3.8, 4, 4, 16]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                {/* Red Stripe */}
                <mesh position-y={8}>
                    <cylinderGeometry args={[3.6, 3.8, 4, 16]} />
                    <meshStandardMaterial color="red" />
                </mesh>
                {/* White Stripe 2 */}
                <mesh position-y={12}>
                    <cylinderGeometry args={[3.4, 3.6, 4, 16]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                {/* Red Stripe 3 */}
                <mesh position-y={16}>
                    <cylinderGeometry args={[3.2, 3.4, 4, 16]} />
                    <meshStandardMaterial color="red" />
                </mesh>
                {/* White Stripe 4 */}
                <mesh position-y={20}>
                    <cylinderGeometry args={[3.0, 3.2, 4, 16]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                {/* Top Support */}
                <mesh position-y={23}>
                    <cylinderGeometry args={[3.2, 3.0, 2, 16]} />
                    <meshStandardMaterial color="red" />
                </mesh>
            </group>

            {/* Lantern Room & Roof */}
            <group position-y={12}>
                {/* Balcony Floor */}
                <mesh position-y={0.5}>
                    <cylinderGeometry args={[3.4, 3.4, 1, 16]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
                {/* Balcony Railing */}
                {[...Array(16)].map((_, i) => (
                    <mesh key={i} position={[Math.sin(i * Math.PI / 8) * 3.2, 1.5, Math.cos(i * Math.PI / 8) * 3.2]}>
                        <boxGeometry args={[0.1, 1, 0.1]} />
                        <meshStandardMaterial color="black" />
                    </mesh>
                ))}
                <mesh position-y={2}>
                    <cylinderGeometry args={[3.3, 3.3, 0.1, 16]} />
                    <meshStandardMaterial color="black" />
                </mesh>
                
                {/* Lantern Room */}
                <mesh position-y={1.5}>
                    <cylinderGeometry args={[2.8, 2.8, 3, 16]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                <mesh position-y={1.5}>
                    <cylinderGeometry args={[2.6, 2.6, 2.8, 16]} />
                    <meshStandardMaterial map={gridTexture} transparent />
                </mesh>
                <pointLight color="white" intensity={100} distance={50} />

                {/* Roof */}
                <mesh position-y={3.5}>
                    <coneGeometry args={[3, 4, 16]} />
                    <meshStandardMaterial color="black" />
                </mesh>
                <mesh position-y={6}>
                    <cylinderGeometry args={[0.1, 0.1, 1, 8]} />
                    <meshStandardMaterial color="black" />
                </mesh>
            </group>
        </group>
    );
};

export default Lighthouse;