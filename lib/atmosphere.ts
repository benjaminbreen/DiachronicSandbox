/**
 * Atmospheric Effects System for The Diachronic Sandbox
 * Provides realistic environmental effects including dust, heat shimmer,
 * time-of-day lighting, and atmospheric fog
 */

import * as THREE from 'three';

/**
 * Time of day configurations for dynamic lighting
 */
export const TimeOfDayPresets = {
  dawn: {
    name: 'Dawn',
    sunPosition: [100, 30, 50],
    sunIntensity: 0.8,
    sunColor: '#ff9966',
    ambientIntensity: 0.3,
    ambientColor: '#8899cc',
    fogColor: '#e6ccb3',
    fogDensity: 0.003,
    shadowOpacity: 0.3,
  },
  morning: {
    name: 'Morning',
    sunPosition: [70, 60, 40],
    sunIntensity: 1.2,
    sunColor: '#fff4e6',
    ambientIntensity: 0.5,
    ambientColor: '#c8d4e6',
    fogColor: '#f0e6d2',
    fogDensity: 0.002,
    shadowOpacity: 0.5,
  },
  noon: {
    name: 'Noon',
    sunPosition: [0, 100, 10],
    sunIntensity: 1.5,
    sunColor: '#ffffff',
    ambientIntensity: 0.6,
    ambientColor: '#d0d8e8',
    fogColor: '#f5f0e6',
    fogDensity: 0.001,
    shadowOpacity: 0.7,
  },
  afternoon: {
    name: 'Afternoon',
    sunPosition: [-70, 60, 40],
    sunIntensity: 1.3,
    sunColor: '#fff8dc',
    ambientIntensity: 0.5,
    ambientColor: '#d8c8b8',
    fogColor: '#f0e0d0',
    fogDensity: 0.0015,
    shadowOpacity: 0.6,
  },
  sunset: {
    name: 'Sunset',
    sunPosition: [-100, 30, 50],
    sunIntensity: 1.0,
    sunColor: '#ff6633',
    ambientIntensity: 0.4,
    ambientColor: '#cc8866',
    fogColor: '#e6b399',
    fogDensity: 0.0025,
    shadowOpacity: 0.4,
  },
  night: {
    name: 'Night',
    sunPosition: [0, -50, 0],
    sunIntensity: 0.0,
    sunColor: '#000033',
    ambientIntensity: 0.2,
    ambientColor: '#334466',
    fogColor: '#1a2633',
    fogDensity: 0.004,
    shadowOpacity: 0.1,
  },
};

/**
 * Dust particle system for atmospheric effects
 */
export class DustParticleSystem {
  private geometry: THREE.BufferGeometry;
  private material: THREE.PointsMaterial;
  private particles: THREE.Points;
  private particleCount: number;
  private velocities: Float32Array;
  
  constructor(scene: THREE.Scene, particleCount: number = 1000) {
    console.log(`Initializing dust particle system with ${particleCount} particles`);
    
    this.particleCount = particleCount;
    this.geometry = new THREE.BufferGeometry();
    
    // Create particle positions
    const positions = new Float32Array(particleCount * 3);
    this.velocities = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Spread particles across the scene
      positions[i3] = (Math.random() - 0.5) * 200;
      positions[i3 + 1] = Math.random() * 50;
      positions[i3 + 2] = (Math.random() - 0.5) * 200;
      
      // Random velocities for natural movement
      this.velocities[i3] = (Math.random() - 0.5) * 0.02;
      this.velocities[i3 + 1] = (Math.random() - 0.5) * 0.01;
      this.velocities[i3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    
    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    // Create particle material
    this.material = new THREE.PointsMaterial({
      color: '#d4a574',
      size: 0.5,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    
    this.particles = new THREE.Points(this.geometry, this.material);
    scene.add(this.particles);
    
    console.log('Dust particle system initialized');
  }
  
  update(deltaTime: number) {
    const positions = this.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < this.particleCount; i++) {
      const i3 = i * 3;
      
      // Update positions based on velocities
      positions[i3] += this.velocities[i3] * deltaTime * 60;
      positions[i3 + 1] += this.velocities[i3 + 1] * deltaTime * 60;
      positions[i3 + 2] += this.velocities[i3 + 2] * deltaTime * 60;
      
      // Wrap particles around scene boundaries
      if (positions[i3] > 100) positions[i3] = -100;
      if (positions[i3] < -100) positions[i3] = 100;
      if (positions[i3 + 1] > 50) positions[i3 + 1] = 0;
      if (positions[i3 + 1] < 0) positions[i3 + 1] = 50;
      if (positions[i3 + 2] > 100) positions[i3 + 2] = -100;
      if (positions[i3 + 2] < -100) positions[i3 + 2] = 100;
    }
    
    this.geometry.attributes.position.needsUpdate = true;
  }
  
  setIntensity(intensity: number) {
    this.material.opacity = intensity * 0.3;
  }
  
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}

/**
 * Heat shimmer effect using shader distortion
 */
export class HeatShimmerEffect {
  private plane: THREE.Mesh;
  private material: THREE.ShaderMaterial;
  private time: number = 0;
  
  constructor(scene: THREE.Scene) {
    console.log('Creating heat shimmer effect');
    
    // Custom shader for heat distortion
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;
    
    const fragmentShader = `
      uniform float time;
      uniform float intensity;
      varying vec2 vUv;
      
      void main() {
        vec2 distortion = vec2(
          sin(vUv.y * 10.0 + time) * 0.01,
          cos(vUv.x * 10.0 + time) * 0.01
        ) * intensity;
        
        gl_FragColor = vec4(1.0, 0.95, 0.9, 0.1);
      }
    `;
    
    this.material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        time: { value: 0 },
        intensity: { value: 0.5 },
      },
      transparent: true,
      depthWrite: false,
    });
    
    const geometry = new THREE.PlaneGeometry(200, 100);
    this.plane = new THREE.Mesh(geometry, this.material);
    this.plane.position.set(0, 5, 0);
    this.plane.rotation.x = -Math.PI / 2;
    scene.add(this.plane);
    
    console.log('Heat shimmer effect created');
  }
  
  update(deltaTime: number) {
    this.time += deltaTime;
    this.material.uniforms.time.value = this.time;
  }
  
  setIntensity(intensity: number) {
    this.material.uniforms.intensity.value = intensity;
  }
  
  dispose() {
    this.plane.geometry.dispose();
    this.material.dispose();
  }
}

/**
 * Atmospheric lighting controller
 */
export class AtmosphericLighting {
  private sunLight: THREE.DirectionalLight;
  private ambientLight: THREE.AmbientLight;
  private scene: THREE.Scene;
  private currentTimeOfDay: string = 'noon';
  
  constructor(scene: THREE.Scene) {
    console.log('Initializing atmospheric lighting system');
    this.scene = scene;
    
    // Create sun light (directional)
    this.sunLight = new THREE.DirectionalLight('#ffffff', 1.5);
    this.sunLight.position.set(50, 80, 50);
    this.sunLight.castShadow = true;
    
    // Configure shadow settings for better quality
    this.sunLight.shadow.mapSize.width = 4096;
    this.sunLight.shadow.mapSize.height = 4096;
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 500;
    this.sunLight.shadow.camera.left = -100;
    this.sunLight.shadow.camera.right = 100;
    this.sunLight.shadow.camera.top = 100;
    this.sunLight.shadow.camera.bottom = -100;
    this.sunLight.shadow.bias = -0.0005;
    
    scene.add(this.sunLight);
    
    // Create ambient light
    this.ambientLight = new THREE.AmbientLight('#ffffff', 0.6);
    scene.add(this.ambientLight);
    
    // Add hemisphere light for sky/ground color variation
    const hemiLight = new THREE.HemisphereLight('#87ceeb', '#d4a574', 0.3);
    scene.add(hemiLight);
    
    console.log('Atmospheric lighting initialized');
  }
  
  setTimeOfDay(timeOfDay: keyof typeof TimeOfDayPresets) {
    console.log(`Setting time of day to: ${timeOfDay}`);
    
    const preset = TimeOfDayPresets[timeOfDay];
    this.currentTimeOfDay = timeOfDay;
    
    // Update sun position and properties
    this.sunLight.position.set(...(preset.sunPosition as [number, number, number]));
    this.sunLight.intensity = preset.sunIntensity;
    this.sunLight.color = new THREE.Color(preset.sunColor);
    
    // Update ambient light
    this.ambientLight.intensity = preset.ambientIntensity;
    this.ambientLight.color = new THREE.Color(preset.ambientColor);
    
    // Update fog
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color = new THREE.Color(preset.fogColor);
      this.scene.fog.density = preset.fogDensity;
    } else {
      this.scene.fog = new THREE.FogExp2(preset.fogColor, preset.fogDensity);
    }
    
    console.log(`Time of day updated: ${preset.name}`);
  }
  
  animateTimeTransition(
    fromTime: keyof typeof TimeOfDayPresets,
    toTime: keyof typeof TimeOfDayPresets,
    duration: number,
    currentProgress: number
  ) {
    const from = TimeOfDayPresets[fromTime];
    const to = TimeOfDayPresets[toTime];
    const t = Math.min(1, currentProgress / duration);
    
    // Interpolate sun position
    const sunPos = new THREE.Vector3(...(from.sunPosition as [number, number, number]));
    const targetPos = new THREE.Vector3(...(to.sunPosition as [number, number, number]));
    sunPos.lerp(targetPos, t);
    this.sunLight.position.copy(sunPos);
    
    // Interpolate intensities
    this.sunLight.intensity = from.sunIntensity + (to.sunIntensity - from.sunIntensity) * t;
    this.ambientLight.intensity = from.ambientIntensity + (to.ambientIntensity - from.ambientIntensity) * t;
    
    // Interpolate colors
    const sunColor = new THREE.Color(from.sunColor);
    sunColor.lerp(new THREE.Color(to.sunColor), t);
    this.sunLight.color = sunColor;
    
    const ambientColor = new THREE.Color(from.ambientColor);
    ambientColor.lerp(new THREE.Color(to.ambientColor), t);
    this.ambientLight.color = ambientColor;
  }
  
  getSunLight(): THREE.DirectionalLight {
    return this.sunLight;
  }
}

/**
 * Wind effect for particle and vegetation movement
 */
export class WindEffect {
  private windStrength: number = 0.5;
  private windDirection: THREE.Vector3 = new THREE.Vector3(1, 0, 0.5).normalize();
  private time: number = 0;
  
  update(deltaTime: number) {
    this.time += deltaTime;
    
    // Create natural wind variation
    this.windStrength = 0.5 + Math.sin(this.time * 0.5) * 0.3;
    
    // Slowly rotate wind direction
    const angle = this.time * 0.1;
    this.windDirection.x = Math.cos(angle);
    this.windDirection.z = Math.sin(angle);
  }
  
  getWindForce(): THREE.Vector3 {
    return this.windDirection.clone().multiplyScalar(this.windStrength);
  }
  
  getWindStrength(): number {
    return this.windStrength;
  }
}