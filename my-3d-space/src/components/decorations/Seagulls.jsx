import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Seagull from './Seagull';

const Seagulls = () => {
  const seagullsRef = useRef([]);

  const seagullsData = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({
      id: i,
      // Reduced speed for slower flight
      speed: Math.random() * 0.05 + 0.02,
      offset: Math.random() * Math.PI * 2,
    }));
  }, []);

  // Define two curves: an inner and an outer orbit
  const [innerCurve, outerCurve] = useMemo(() => {
    const inner = new THREE.EllipseCurve(
      0, 0,
      50, 50, // Inner radius
      0, 2 * Math.PI,
      false,
      0
    );
    const outer = new THREE.EllipseCurve(
      0, 0,
      80, 80, // Outer radius
      0, 2 * Math.PI,
      false,
      0
    );
    return [inner, outer];
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    seagullsRef.current.forEach((seagull, i) => {
      if (seagull) {
        // Assign curve based on the seagull's index (even/odd)
        const curve = i % 2 === 0 ? innerCurve : outerCurve;
        
        const { speed, offset } = seagullsData[i];
        const t = (time * speed + offset) % 1;
        const point = curve.getPoint(t);
        seagull.position.set(point.x, 20, point.y);

        const nextT = (t + 0.01) % 1;
        const nextPoint = curve.getPoint(nextT);
        seagull.lookAt(new THREE.Vector3(nextPoint.x, 20, nextPoint.y));
      }
    });
  });

  return (
    <group>
      {seagullsData.map((seagullData, i) => (
        <group key={seagullData.id} ref={el => seagullsRef.current[i] = el}>
            <Seagull />
        </group>
      ))}
    </group>
  );
};

export default Seagulls;