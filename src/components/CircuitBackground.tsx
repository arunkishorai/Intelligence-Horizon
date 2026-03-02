import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CircuitBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Circuit Geometry
    const linesGroup = new THREE.Group();
    const nodesGroup = new THREE.Group();
    const pulsesGroup = new THREE.Group();
    scene.add(linesGroup, nodesGroup, pulsesGroup);

    const lineMaterial = new THREE.LineBasicMaterial({ 
      color: 0x00ff9d, 
      transparent: true, 
      opacity: 0.4 
    });
    
    const nodeGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff9d, transparent: true, opacity: 0.6 });

    const pulseGeometry = new THREE.SphereGeometry(0.08, 8, 8);
    const pulseMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1.0 });

    // Create a 3D grid of circuits
    const gridSize = 20;
    const step = 2;
    const points: THREE.Vector3[] = [];

    for (let x = -gridSize; x <= gridSize; x += step) {
      for (let y = -gridSize; y <= gridSize; y += step) {
        const z = (Math.random() - 0.5) * 10;
        const point = new THREE.Vector3(x, y, z);
        points.push(point);

        // Add node
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        node.position.copy(point);
        nodesGroup.add(node);

        // Connect to neighbors with some probability
        if (Math.random() > 0.6) {
          const neighbor = new THREE.Vector3(x + step, y, z + (Math.random() - 0.5) * 2);
          const geometry = new THREE.BufferGeometry().setFromPoints([point, neighbor]);
          const line = new THREE.Line(geometry, lineMaterial);
          linesGroup.add(line);

          // Add pulse
          if (Math.random() > 0.95) {
            const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial);
            pulse.userData = {
              start: point.clone(),
              end: neighbor.clone(),
              progress: Math.random()
            };
            pulsesGroup.add(pulse);
          }
        }

        if (Math.random() > 0.6) {
          const neighbor = new THREE.Vector3(x, y + step, z + (Math.random() - 0.5) * 2);
          const geometry = new THREE.BufferGeometry().setFromPoints([point, neighbor]);
          const line = new THREE.Line(geometry, lineMaterial);
          linesGroup.add(line);
        }
      }
    }

    camera.position.z = 15;

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);

      // Parallax
      scene.rotation.y += (mouseX * 0.1 - scene.rotation.y) * 0.05;
      scene.rotation.x += (-mouseY * 0.1 - scene.rotation.x) * 0.05;

      // Pulse movement
      pulsesGroup.children.forEach((pulse: any) => {
        pulse.userData.progress += 0.005;
        if (pulse.userData.progress > 1) pulse.userData.progress = 0;
        
        pulse.position.lerpVectors(
          pulse.userData.start,
          pulse.userData.end,
          pulse.userData.progress
        );
        
        // Pulse glow effect
        pulse.scale.setScalar(1 + Math.sin(Date.now() * 0.01) * 0.5);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
    />
  );
};

export default CircuitBackground;
