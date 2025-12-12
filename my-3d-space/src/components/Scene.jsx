import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, extend, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  PerspectiveCamera,
  OrbitControls,
  Sparkles,
  Cloud,
  Sky,
} from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Suspense } from 'react';
import { Water as WaterImpl } from 'three/examples/jsm/objects/Water.js';
import IslandCluster from './IslandCluster';
import Lighthouse from './decorations/Lighthouse';
import Boat from './decorations/Boat';
import Seagulls from './decorations/Seagulls';
import Landmass from './decorations/Landmass';

// Make WaterImpl available as a JSX element <water />
extend({ Water: WaterImpl });

// Data for procedural cloud generation
const cloudData = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  seed: Math.random() * 10,
  position: [
    (Math.random() - 0.5) * 150,
    Math.random() * 15 + 5, // Adjusted to be lower
    (Math.random() - 0.5) * 150,
  ],
  width: Math.random() * 25 + 15,
  depth: Math.random() * 15 + 8,
  segments: Math.floor(Math.random() * 10) + 10,
  opacity: Math.random() * 0.4 + 0.3,
  speed: Math.random() * 0.1 + 0.1,
  scale: Math.random() * 0.6 + 1.2,
  color: ["#ffffff", "#e0e0e0", "#d0d0d0"][Math.floor(Math.random() * 3)],
}));

// Animated cloud component
function FloatingCloud({ scale, seed, ...props }) {
  const cloudRef = useRef();
  const initialPosition = props.position || [0, 0, 0];
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (cloudRef.current) {
      const x = initialPosition[0] + Math.sin(time * 0.1 * props.speed + seed) * 15;
      const y = initialPosition[1] + Math.cos(time * 0.15 * props.speed + seed) * 5;
      const z = initialPosition[2] + Math.sin(time * 0.08 * props.speed + seed) * 10;
      cloudRef.current.position.set(x, y, z);
    }
  });
  return (
    <group ref={cloudRef} scale={scale}>
      <Cloud {...props} />
    </group>
  );
}

// Ocean component using the official three.js Water object
function Ocean() {
  const ref = useRef();
  const waterNormals = useLoader(THREE.TextureLoader, '/waternormals.jpg');
  waterNormals.wrapS = waterNormals.wrapT = THREE.RepeatWrapping;

  const geom = useMemo(() => new THREE.PlaneGeometry(8000, 8000), []); // Increased ocean size
  const config = useMemo(
    () => ({
      textureWidth: 512,
      textureHeight: 512,
      waterNormals,
      sunDirection: new THREE.Vector3(),
      sunColor: 0xffffff,
      waterColor: 0x001e0f,
      distortionScale: 3.7,
      fog: false,
    }),
    [waterNormals]
  );

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (ref.current) {
      ref.current.material.uniforms.time.value = time;
    }
  });

  return <water ref={ref} args={[geom, config]} rotation-x={-Math.PI / 2} position-y={-10} />;
}

// Camera Rig component to handle camera movement

function CameraRig({ focusTarget, cameraCenter, isManualMove, setIsManualMove, lookAtCenter }) {



    const camera = useThree(state => state.camera);

    const controlsRef = useRef();







    const targetPoint = useMemo(() => new THREE.Vector3(), []);

    const islandCenterPoint = useMemo(() => new THREE.Vector3(), []);

    const centralIslandPoint = useMemo(() => new THREE.Vector3(0,0,0), []);





        useFrame(() => {





            if (!controlsRef.current) return;





    





            if (isManualMove) {





                // User is in control, so we do nothing to the camera position.





                // Let the user's input be the source of truth.





                controlsRef.current.update();





                return;





            }





    





            // If not in manual move, we are allowed to animate.





            // Determine our animation destination.





            targetPoint.set(...focusTarget);





            islandCenterPoint.set(...cameraCenter);





    





            // The point in space we want to look at.





            const lookAt = lookAtCenter ? centralIslandPoint : targetPoint;





    





            // The position from which we want to look at the target.





            let cameraDest;





                                                            if (targetPoint.equals(islandCenterPoint)) {





                                                                // We are looking at the center of an island, adopt the "home" position for that island.





                                                                cameraDest = new THREE.Vector3(targetPoint.x, targetPoint.y + 5, targetPoint.z + 20);





                                                            } else {





                                                                // We are looking at a specific crystal, get closer for a better view.





                                                                cameraDest = new THREE.Vector3(targetPoint.x, targetPoint.y + 2, targetPoint.z + 8);





            }





    





                        // Check if we have arrived at the destination.





    





                        const isAtDestination = camera.position.distanceTo(cameraDest) < 0.5 && controlsRef.current.target.distanceTo(lookAt) < 0.5;





    





                        





    





                        if (isAtDestination) {





    





                            // We've arrived, so enable auto-rotation.





    





                            controlsRef.current.autoRotate = true; 





    





                        } else {





    





                            // We are moving, so stop auto-rotating and lerp towards the destination.





    





                            controlsRef.current.autoRotate = false;





    





                            camera.position.lerp(cameraDest, 0.1);





    





                            controlsRef.current.target.lerp(lookAt, 0.1);





    





                        }





            





                                                                        





            





                                                                        controlsRef.current.update();





            





                                                                    });





            





                                                                





            





                                                                    return (





            





                                                                        <>





            





                                                                        <PerspectiveCamera makeDefault position={[0, 10, 40]} fov={60} />





            





                                                                        <OrbitControls





            





                                                                            ref={controlsRef}





            





                                                                            autoRotateSpeed={0.1} // Slower rotation speed





            





                                                                            enableZoom={true}





            





                                                                            zoomSpeed={0.5}





            





                                                                            minDistance={1} // Reduced minDistance





            





                                                                            maxDistance={4000} // Increased maxDistance for much larger islands





            





                                                                            minPolarAngle={Math.PI / 4}





            





                                                                            maxPolarAngle={Math.PI / 1.8}





            





                                                                            onStart={() => setIsManualMove(true)}





            





                                                                        />





            





                                                                    </>





            





                                                                );





            





                                                            }



function Boats() {



    const boatsRef = useRef([]);







    const boatData = useMemo(() => {



        return Array.from({ length: 20 }, (_, i) => { // Increased boat count



            const angle = Math.random() * 2 * Math.PI;



            const speed = (Math.random() * 0.02) + 0.005; // Ensure non-zero speed



            const velocity = new THREE.Vector3(Math.cos(angle) * speed, 0, Math.sin(angle) * speed);







            return {



                id: i,



                position: new THREE.Vector3(



                    (Math.random() - 0.5) * 500, // Increased range



                    -10.5,



                    (Math.random() - 0.5) * 500 // Increased range



                ),



                rotationY: Math.random() * Math.PI * 2,



                scale: Math.random() * 0.5 + 0.5,



                velocity: velocity,



            };



        });



    }, []);







    useFrame(() => {



        boatsRef.current.forEach((boat, i) => {



            if (boat) {



                boat.position.add(boatData[i].velocity);







                // Increased world bounds



                if (boat.position.x > 250) boat.position.x = -250;



                if (boat.position.x < -250) boat.position.x = 250;



                if (boat.position.z > 250) boat.position.z = -250;



                if (boat.position.z < -250) boat.position.z = 250;



            }



        });



    });







    return (



        <Suspense fallback={null}>



            {boatData.map((boat, i) => (



                <group key={boat.id} ref={el => boatsRef.current[i] = el} position={boat.position}>



                    <Boat rotationY={boat.rotationY} scale={boat.scale} />



                </group>



            ))}



        </Suspense>



    );



}







function Scene({ memories, onCardClick, onIslandClick, focusTarget, cameraCenter, isManualMove, setIsManualMove, lookAtCenter }) {







    const sunPosition = [8, 15, 10];















    const islandClustersData = [







        { position: [0, 0, 0], scale: 45.0, type: 'grass', memories: memories.slice(0, 7), shapeParams: { radiusX: 8, radiusY: 6 } },







        { position: [40, 20, -25], scale: 42.0, type: 'desert', memories: memories.slice(7, 12), shapeParams: { radiusX: 3, radiusY: 5 } },







        { position: [-50, 15, 30], scale: 40.0, type: 'rocky', memories: memories.slice(12, 16), shapeParams: { radiusX: 5, radiusY: 2.5 } },







        { position: [15, 5, 60], scale: 38.0, type: 'grass', memories: memories.slice(16, 18), shapeParams: { radiusX: 3.5, radiusY: 3.5 } },







        { position: [-30, 8, -40], scale: 37.0, type: 'desert', memories: memories.slice(18, 20), shapeParams: { radiusX: 4.5, radiusY: 2 } },







    ];















    return (







                <Canvas







                    shadows







                    gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}







                    onCreated={({ gl }) => {







                        gl.setClearColor('#a0c1d1');







                    }}







                >







                    <color attach="background" args={['#a0c1d1']} />







            {/* Camera and Controls */}







            <CameraRig 







                focusTarget={focusTarget} 







                cameraCenter={cameraCenter}







                isManualMove={isManualMove}







                setIsManualMove={setIsManualMove}







                lookAtCenter={lookAtCenter}







            />















            {/* Lighting */}







            <ambientLight intensity={1.0} color="#ffffff" />







            <directionalLight







                position={sunPosition}







                intensity={2.5} // Reverted intensity







                color="#ffdab9"







                castShadow







                shadow-mapSize-width={2048}







                shadow-mapSize-height={2048}







                shadow-camera-far={200} // Increased shadow camera far plane







                shadow-camera-left={-100}







                shadow-camera-right={100}







                shadow-camera-top={100}







                shadow-camera-bottom={-100}







            />















            {/* Environment */}







            <Sky sunPosition={sunPosition} />







            <fog attach="fog" args={['#a0c1d1', 50, 250]} />







            <Suspense fallback={null}>







                <Ocean />







            </Suspense>















            {/* Dynamic Clouds */}







            {cloudData.map(({ id, ...cloudProps }) => (







                <FloatingCloud key={id} {...cloudProps} />







            ))}















            {/* Particles */}







            <Sparkles count={200} scale={[150, 150, 150]} size={2} speed={0.3} color="#ffdab9" />















            {/* Content */}







            <Suspense fallback={null}>







                {islandClustersData.map((cluster, index) => (







                    <IslandCluster







                        key={index}







                        position={cluster.position}







                        memories={cluster.memories}







                        onMemoryClick={onCardClick}







                        onIslandClick={onIslandClick}







                    />







                                ))}







                                <Lighthouse />







                                <Boats />







                                                                                                                                <Seagulls />







                                                                                                                                <Landmass position={[-30, 0, -30]} />







                                                                                                                            </Suspense>















            {/* Post-processing */}







            <EffectComposer>







                <Bloom intensity={0.7} luminanceThreshold={0.6} luminanceSmoothing={0.8} mipmapBlur />







                <Vignette offset={0.2} darkness={0.4} eskil={false} blendFunction={BlendFunction.NORMAL} />







            </EffectComposer>







        </Canvas>







    );







}

export default Scene;
