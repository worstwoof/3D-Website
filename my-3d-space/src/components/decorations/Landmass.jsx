import React, { useMemo } from 'react';
import * as THREE from 'three';
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';

const Landmass = ({ position }) => {
    // Define the points that will form the convex hull of our sandbar mound.
    const sandbarPoints = useMemo(() => {
        const scale = 2.0; // Scale factor to make the sandbar larger
        const points = [
            // Top surface (highest points)
            new THREE.Vector3(0, 2, 0),
            new THREE.Vector3(5, 1.5, 2),
            new THREE.Vector3(-4, 1.8, -3),
            
            // Mid-level slope points
            new THREE.Vector3(10, 0, 0),
            new THREE.Vector3(8, -0.5, 8),
            new THREE.Vector3(-9, 0.2, 5),
            new THREE.Vector3(-12, -1, -5),
            new THREE.Vector3(2, -0.8, -10),
            
            // Bottom points (to give it volume below the surface)
            new THREE.Vector3(0, -2.5, 0),
            new THREE.Vector3(5, -2, 5),
            new THREE.Vector3(-5, -2.2, -5),
            new THREE.Vector3(-8, -2, 2),
            new THREE.Vector3(3, -2.5, -6),
        ];
        // Apply the scale to the X and Z coordinates of each point
        return points.map(p => new THREE.Vector3(p.x * scale, p.y, p.z * scale));
    }, []);

    // Create the geometry from the points using ConvexGeometry
    const sandbarGeometry = useMemo(() => new ConvexGeometry(sandbarPoints), [sandbarPoints]);

    return (
        // The group is positioned by the Scene component.
        // We set the y-position here to make it sit correctly at the water level.
        <group position={[position[0], -10.5, position[2]]}>
            <mesh geometry={sandbarGeometry}>
                <meshStandardMaterial color="#f5f5dc" flatShading roughness={0.9} />
            </mesh>
        </group>
    );
};

export default Landmass;
