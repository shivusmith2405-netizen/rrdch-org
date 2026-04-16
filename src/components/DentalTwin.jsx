import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial, Float, Text, ContactShadows, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const HolographicTooth = () => {
  const mesh = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.5;
      mesh.current.position.y = Math.sin(t) * 0.2;
    }
  });

  return (
    <group ref={mesh} scale={4}>
      {/* Visual core */}
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial 
          color="#0ea5e9" 
          emissive="#22d3ee" 
          emissiveIntensity={4} 
          metalness={1} 
          roughness={0} 
          transparent 
          opacity={0.9}
        />
      </mesh>
      <pointLight intensity={50} color="#22d3ee" />
    </group>
  );
};

const DataScreen = ({ position, rotation, label, color = "#22d3ee" }) => {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.position.y += Math.sin(t + position[0]) * 0.001;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position} rotation={rotation} ref={ref}>
        {/* Screen Base */}
        <mesh>
          <planeGeometry args={[1.5, 1]} />
          <meshBasicMaterial 
            color="#ffffff" 
            transparent 
            opacity={0.05} 
            side={THREE.DoubleSide} 
          />
        </mesh>
        {/* Screen Border */}
        <mesh scale={1.02}>
          <planeGeometry args={[1.5, 1]} />
          <meshBasicMaterial 
            color={color} 
            wireframe 
            transparent 
            opacity={0.2} 
            side={THREE.DoubleSide} 
          />
        </mesh>
        {/* Text on Screen */}
        <Text
          position={[0, 0.3, 0.01]}
          fontSize={0.06}
          color={color}
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
        <Text
          position={[0, 0, 0.01]}
          fontSize={0.04}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.2}
          textAlign="center"
        >
          DATA SYNC: ACTIVE\nRELIABILITY: 0.998\nNODE: RRDCH_01
        </Text>
      </group>
    </Float>
  );
};

const DentalTwin = () => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 10], fov: 35 }}>
        <color attach="background" args={['#f8fafc']} />
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={50} color="#22d3ee" />
        <pointLight position={[-10, -10, -10]} intensity={30} color="#2dd4bf" />
        
        <Suspense fallback={null}>
          <HolographicTooth />
          <Environment preset="night" />
          
          {/* Floating Data Screens surrounding the tooth */}
          <DataScreen position={[-4, 2, 1]} rotation={[0.2, 0.5, 0]} label="DIAGNOSTIC ARCHIVE" />
          <DataScreen position={[4, -1, 2]} rotation={[-0.2, -0.4, 0]} label="BIO-METRIC FEED" color="#2dd4bf" />
          <DataScreen position={[-3, -2, 0]} rotation={[0, 0.3, 0]} label="SYNCHRONIZATION" />
          <DataScreen position={[3, 2, -1]} rotation={[-0.1, -0.2, 0]} label="SECURITY NODE" color="#2dd4bf" />
        </Suspense>

        <ContactShadows position={[0, -4, 0]} opacity={0.3} scale={20} blur={3} far={4} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default DentalTwin;
