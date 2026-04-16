import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, PerspectiveCamera, Environment, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { RRDCH_DATA } from '../data/data';
import { Calendar, MapPin, Camera, BookOpen, User, Activity, GraduationCap, Stethoscope } from 'lucide-react';

const HelixNode = ({ position, icon: Icon, label, color }) => {
  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh>
          <sphereGeometry args={[0.5, 32, 32]} />
          <MeshDistortMaterial color={color} speed={2} distort={0.4} factor={0.6} />
        </mesh>
        <Html position={[0, 0, 0]} center distanceFactor={15}>
          <div className="flex flex-col items-center pointer-events-auto group">
            <div className="p-4 bg-white/30 backdrop-blur-xl rounded-full border border-white/50 shadow-2xl cursor-pointer hover:bg-white/50 transition-all duration-500 scale-100 group-hover:scale-125">
              <Icon className="w-8 h-8 text-indigo-900" />
            </div>
            <span className="mt-3 text-[12px] font-black text-indigo-950 uppercase tracking-[0.2em] bg-white/60 px-4 py-1 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-sm border border-white/40 backdrop-blur-md">
              {label}
            </span>
          </div>
        </Html>
      </Float>
    </group>
  );
};

const HelixGeometry = ({ scrollProgress }) => {
  const groupRef = useRef();
  
  const nodes = useMemo(() => {
    const items = [
      { icon: Calendar, label: "Booking", color: "#818cf8" },
      { icon: Camera, label: "Tour", color: "#c084fc" },
      { icon: MapPin, label: "Map", color: "#fb7185" },
      { icon: BookOpen, label: "Library", color: "#34d399" },
      { icon: GraduationCap, label: "Student", color: "#fbbf24" },
      { icon: Stethoscope, label: "Specialist", color: "#22d3ee" },
    ];
    
    return items.map((item, i) => {
      const angle = (i / items.length) * Math.PI * 4; 
      const height = (i - items.length / 2) * 5;
      return { ...item, angle, height };
    });
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      const radius = 6 + scrollProgress * 15;
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1 + scrollProgress * Math.PI * 2;
      
      groupRef.current.children.forEach((child, i) => {
        if (child.isGroup) {
          const node = nodes[i];
          if (node) {
            const h = node.height * (1 + scrollProgress * 2);
            const a = node.angle + state.clock.getElapsedTime() * 0.05;
            child.position.set(
              Math.cos(a) * radius,
              h,
              Math.sin(a) * radius
            );
          }
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <HelixNode key={i} {...node} />
      ))}
    </group>
  );
};

const HelixNavigation = ({ scrollProgress }) => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-transparent">
      <Canvas shadows dpr={[1, 2]} gl={{ alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 22]} fov={50} />
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={3} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={2} color="#818cf8" />
        <spotLight position={[0, 20, 0]} intensity={3} angle={0.5} penumbra={1} castShadow />
        
        <HelixGeometry scrollProgress={scrollProgress} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default HelixNavigation;
