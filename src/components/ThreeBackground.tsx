import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeBackgroundProps {
  className?: string;
}

export const ThreeBackground = ({ className = '' }: ThreeBackgroundProps) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    const updateSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    
    updateSize();
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Enhanced animated geometry with multiple shapes
    const torusGeometry = new THREE.TorusGeometry(2, 0.1, 16, 100);
    const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const ringGeometry = new THREE.RingGeometry(3, 3.2, 64);
    
    // Enhanced glowing material with shader
    const torusMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color(0x00ff88) }, // Neon green
        color2: { value: new THREE.Color(0x0088ff) }, // Neon blue
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        uniform float time;
        
        void main() {
          vUv = uv;
          vPosition = position;
          
          vec3 newPosition = position;
          newPosition.x += sin(time + position.y * 2.0) * 0.1;
          newPosition.y += cos(time + position.x * 2.0) * 0.1;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color1;
        uniform vec3 color2;
        varying vec2 vUv;
        varying vec3 vPosition;
        
        void main() {
          float mixer = sin(time + vPosition.x + vPosition.y) * 0.5 + 0.5;
          vec3 color = mix(color1, color2, mixer);
          
          float intensity = 1.0 - length(vUv - 0.5) * 2.0;
          intensity = pow(intensity, 2.0);
          
          gl_FragColor = vec4(color, intensity * 0.8);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
    });

    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    scene.add(torus);

    // Add floating sphere
    const sphereMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x00ff88, 
      transparent: true, 
      opacity: 0.3 
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(4, 2, 0);
    scene.add(sphere);

    // Add outer ring
    const ringMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x0088ff, 
      transparent: true, 
      opacity: 0.2,
      side: THREE.DoubleSide 
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    scene.add(ring);

    // Enhanced particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 500; // Increased particle count
    const particlesPositions = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      particlesPositions[i] = (Math.random() - 0.5) * 20; // Larger spread
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlesPositions, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0x00ff88,
      size: 0.05, // Larger particles
      transparent: true,
      opacity: 0.8,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Add window resize listener
    const handleResize = () => updateSize();
    window.addEventListener('resize', handleResize);

    camera.position.z = 5;

    sceneRef.current = scene;
    rendererRef.current = renderer;

    // Animation loop
    const animate = () => {
      if (!sceneRef.current || !rendererRef.current) return;

      const time = Date.now() * 0.001;
      
      // Update shader uniforms
      if (torusMaterial.uniforms) {
        torusMaterial.uniforms.time.value = time;
      }

      // Rotate the torus
      torus.rotation.x = time * 0.3;
      torus.rotation.y = time * 0.2;

      // Animate sphere
      sphere.position.x = Math.sin(time * 0.5) * 4;
      sphere.position.y = Math.cos(time * 0.3) * 2;

      // Rotate ring
      ring.rotation.z = time * 0.1;

      // Animate particles
      particles.rotation.y = time * 0.05;
      particles.rotation.x = time * 0.03;

      rendererRef.current.render(sceneRef.current, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      torusGeometry.dispose();
      sphereGeometry.dispose();
      ringGeometry.dispose();
      torusMaterial.dispose();
      sphereMaterial.dispose();
      ringMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className={`absolute inset-0 flex items-center justify-center ${className}`}
      style={{ filter: 'blur(0.5px)' }}
    />
  );
};