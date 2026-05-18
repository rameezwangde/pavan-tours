import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const Phone3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // We only want to initialize once
    if (currentMount.childNodes.length > 0) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = null; // Transparent background for integration

    // Adjust camera aspect ratio based on container
    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.01, 100);
    camera.position.set(0, 0, 0.45); // Pulled back slightly for better framing

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    currentMount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false; // Disable zoom so it doesn't break page scrolling
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.0;

    // Environment map for reflections
    const cubeRenderTarget = new THREE.WebGLCubeRenderTarget(256, {
      format: THREE.RGBAFormat,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });

    const envScene = new THREE.Scene();
    const envGeo = new THREE.SphereGeometry(10, 32, 32);
    const envMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec3 dir = normalize(vWorldPosition);
          float t = dir.y * 0.5 + 0.5;
          vec3 topColor = vec3(0.15, 0.18, 0.25);
          vec3 midColor = vec3(0.08, 0.08, 0.12);
          vec3 botColor = vec3(0.03, 0.03, 0.05);
          vec3 col = mix(botColor, midColor, smoothstep(0.0, 0.4, t));
          col = mix(col, topColor, smoothstep(0.4, 1.0, t));
          float panel1 = smoothstep(0.85, 0.95, dot(dir, normalize(vec3(1.0, 0.8, 0.5))));
          float panel2 = smoothstep(0.88, 0.96, dot(dir, normalize(vec3(-0.8, 0.6, -0.3))));
          float panel3 = smoothstep(0.9, 0.97, dot(dir, normalize(vec3(0.0, -0.5, 1.0))));
          float panel4 = smoothstep(0.92, 0.98, dot(dir, normalize(vec3(0.3, 1.0, -0.2))));
          col += vec3(1.0, 0.95, 0.9) * panel1 * 3.0;
          col += vec3(0.85, 0.9, 1.0) * panel2 * 2.5;
          col += vec3(0.9, 0.95, 1.0) * panel3 * 1.5;
          col += vec3(1.0, 1.0, 0.95) * panel4 * 2.0;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const envMesh = new THREE.Mesh(envGeo, envMat);
    envScene.add(envMesh);

    const cubeCamera = new THREE.CubeCamera(0.1, 100, cubeRenderTarget);
    cubeCamera.update(renderer, envScene);
    scene.environment = cubeRenderTarget.texture;

    // iPhone 15 Pro dimensions
    const W = 0.0708;
    const H = 0.1468;
    const D = 0.0083;
    const R = 0.004;
    const BR = 0.001;
    const BZ = 0.0004;

    const phoneGroup = new THREE.Group();
    scene.add(phoneGroup);

    // Materials
    const frameMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x8a8a8e, metalness: 0.95, roughness: 0.2, clearcoat: 0.3, clearcoatRoughness: 0.15, reflectivity: 0.9, envMapIntensity: 1.5,
    });
    const glassBackMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1a1a20, metalness: 0.05, roughness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.05, reflectivity: 1.0, envMapIntensity: 2.0,
    });
    const screenMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x000000, metalness: 0.0, roughness: 0.02, clearcoat: 1.0, clearcoatRoughness: 0.01, reflectivity: 0.8, envMapIntensity: 0.8,
    });

    function createRoundedRectShape(w, h, r) {
      const shape = new THREE.Shape();
      const hw = w / 2, hh = h / 2;
      shape.moveTo(-hw + r, -hh);
      shape.lineTo(hw - r, -hh);
      shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
      shape.lineTo(hw, hh - r);
      shape.quadraticCurveTo(hw, hh, hw - r, hh);
      shape.lineTo(-hw + r, hh);
      shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
      shape.lineTo(-hw, -hh + r);
      shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
      return shape;
    }

    // Body
    const bodyShape = createRoundedRectShape(W, H, R);
    const bodyGeometry = new THREE.ExtrudeGeometry(bodyShape, { depth: D, bevelEnabled: true, bevelThickness: BR, bevelSize: BR, bevelSegments: 8, curveSegments: 32 });
    bodyGeometry.center();
    const bodyMesh = new THREE.Mesh(bodyGeometry, frameMaterial);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    phoneGroup.add(bodyMesh);

    // Back
    const backMesh = new THREE.Mesh(new THREE.ShapeGeometry(createRoundedRectShape(W - 0.002, H - 0.002, R - 0.001), 32), glassBackMaterial);
    backMesh.position.z = -D / 2 - BR + 0.0001;
    phoneGroup.add(backMesh);

    // Screen
    const screenGlass = new THREE.Mesh(new THREE.ShapeGeometry(createRoundedRectShape(W - BZ * 2, H - BZ * 2, R - BZ), 32), screenMaterial);
    screenGlass.position.z = D / 2 + BR + 0.0001;
    phoneGroup.add(screenGlass);

    // Dynamic Island
    const diWidth = 0.024, diHeight = 0.0065, diR = diHeight / 2;
    const diShape = new THREE.Shape();
    diShape.moveTo(-diWidth / 2 + diR, -diHeight / 2);
    diShape.lineTo(diWidth / 2 - diR, -diHeight / 2);
    diShape.absarc(diWidth / 2 - diR, 0, diR, -Math.PI / 2, Math.PI / 2, false);
    diShape.lineTo(-diWidth / 2 + diR, diHeight / 2);
    diShape.absarc(-diWidth / 2 + diR, 0, diR, Math.PI / 2, -Math.PI / 2, false);
    const dynamicIsland = new THREE.Mesh(new THREE.ShapeGeometry(diShape, 32), new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.1, clearcoat: 1.0 }));
    dynamicIsland.position.set(0, H / 2 - 0.012, D / 2 + BR + 0.0003);
    phoneGroup.add(dynamicIsland);

    // Camera Module (Simplified for code size, keeping geometry)
    const camGroup = new THREE.Group();
    const camPlate = new THREE.Mesh(new THREE.ExtrudeGeometry(createRoundedRectShape(0.028, 0.028, 0.004), { depth: 0.002, bevelEnabled: true, bevelThickness: 0.0005, bevelSize: 0.0005 }).center(), new THREE.MeshPhysicalMaterial({ color: 0x1a1a20, roughness: 0.1, clearcoat: 0.8 }));
    camGroup.add(camPlate);

    function createLens(x, y) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.TorusGeometry(0.004, 0.0005, 16, 48), frameMaterial.clone()).translateZ(0.0015));
      g.add(new THREE.Mesh(new THREE.CircleGeometry(0.0033, 48), new THREE.MeshPhysicalMaterial({ color: 0x050510, roughness: 0, clearcoat: 1, envMapIntensity: 2.5 })).translateZ(0.002));
      g.position.set(x, y, 0);
      return g;
    }
    camGroup.add(createLens(-0.006, 0.006));
    camGroup.add(createLens(0.006, 0.006));
    camGroup.add(createLens(-0.006, -0.006));
    const flash = new THREE.Mesh(new THREE.CircleGeometry(0.0015, 32), new THREE.MeshPhysicalMaterial({ color: 0xfff8e0, emissive: 0xfff0c0, emissiveIntensity: 0.05 }));
    flash.position.set(0.006, -0.006, 0.002);
    camGroup.add(flash);
    camGroup.position.set(-W / 2 + 0.019, H / 2 - 0.019, -D / 2 - BR - 0.001);
    camGroup.rotation.y = Math.PI;
    phoneGroup.add(camGroup);

    // Buttons
    const pb = new THREE.Mesh(new THREE.BoxGeometry(0.001, 0.012, 0.002), frameMaterial);
    pb.position.set(W / 2 + BR + 0.0004, H * 0.12, 0);
    phoneGroup.add(pb);
    const vu = new THREE.Mesh(new THREE.BoxGeometry(0.001, 0.008, 0.002), frameMaterial);
    vu.position.set(-W / 2 - BR - 0.0004, H * 0.18, 0);
    phoneGroup.add(vu);
    const vd = new THREE.Mesh(new THREE.BoxGeometry(0.001, 0.008, 0.002), frameMaterial);
    vd.position.set(-W / 2 - BR - 0.0004, H * 0.10, 0);
    phoneGroup.add(vd);

    // --- Pavan Tours Custom UI Screen ---
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    function drawQrPattern(x, y, size) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, 18);
      ctx.fill();

      ctx.fillStyle = '#111827';
      const cell = size / 9;
      [
        [1, 1], [2, 1], [3, 1], [1, 2], [3, 2], [1, 3], [2, 3], [3, 3],
        [6, 1], [7, 1], [6, 2], [8, 2], [6, 3], [7, 3], [8, 3],
        [1, 6], [2, 6], [3, 6], [1, 7], [3, 7], [1, 8], [2, 8],
        [5, 5], [7, 5], [4, 6], [6, 7], [8, 8], [5, 8],
      ].forEach(([cx, cy]) => {
        ctx.fillRect(x + cx * cell, y + cy * cell, cell * 0.78, cell * 0.78);
      });
    }

    function drawScreenUI() {
      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, 1024);
      gradient.addColorStop(0, '#0f172a'); // Navy
      gradient.addColorStop(1, '#1e293b');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 512, 1024);

      // Status bar
      ctx.fillStyle = 'white';
      ctx.font = '500 20px -apple-system, sans-serif';
      const now = new Date();
      ctx.fillText(`${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`, 45, 50);
      ctx.textAlign = 'right';
      ctx.fillText('5G 🔋', 470, 50);

      // App Header
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffc629'; // Logo sun yellow
      ctx.font = 'bold 36px "Playfair Display", serif';
      ctx.fillText('Pavan Tours', 256, 140);
      
      ctx.fillStyle = 'white';
      ctx.font = '500 24px -apple-system, sans-serif';
      ctx.fillText('Your Itinerary', 256, 190);

      // Trip Card
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(40, 230, 432, 280, 24);
      ctx.fill();

      // Card Header Image (Blue placeholder)
      ctx.fillStyle = '#87ceeb';
      ctx.beginPath();
      ctx.roundRect(40, 230, 432, 140, [24, 24, 0, 0]);
      ctx.fill();
      
      ctx.fillStyle = 'white';
      ctx.textAlign = 'left';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText('Kashmir Valley', 70, 340);

      // Card Content
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Status: Confirmed', 70, 410);
      ctx.fillStyle = '#64748b';
      ctx.font = '18px sans-serif';
      ctx.fillText('Oct 12 - Oct 18 • 6 Nights', 70, 445);
      
      // QR Code Box
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.roundRect(360, 395, 80, 80, 12);
      ctx.fill();

      // Quick Actions
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.beginPath();
      ctx.roundRect(40, 540, 200, 80, 20);
      ctx.roundRect(272, 540, 200, 80, 20);
      ctx.fill();

      ctx.fillStyle = 'white';
      ctx.textAlign = 'center';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('📞 Call Support', 140, 588);
      ctx.fillText('📄 View Tickets', 372, 588);

      // Chat Bubble
      ctx.fillStyle = '#10b981'; // Green
      ctx.beginPath();
      ctx.roundRect(40, 650, 432, 100, 24);
      ctx.fill();
      
      ctx.fillStyle = 'white';
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Chat with your Guide', 70, 710);

      // Home Indicator
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath();
      ctx.roundRect(170, 990, 170, 6, 3);
      ctx.fill();

      const bg = ctx.createLinearGradient(0, 0, 512, 1024);
      bg.addColorStop(0, '#f5fbff');
      bg.addColorStop(0.45, '#ffffff');
      bg.addColorStop(1, '#dff6ff');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 1024);

      ctx.fillStyle = '#44308c';
      ctx.beginPath();
      ctx.roundRect(0, 0, 512, 250, [0, 0, 34, 34]);
      ctx.fill();

      ctx.fillStyle = '#00aeef';
      ctx.beginPath();
      ctx.arc(430, 64, 120, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffc629';
      ctx.beginPath();
      ctx.arc(50, 130, 46, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 20px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`, 40, 48);
      ctx.textAlign = 'right';
      ctx.fillText('5G 100%', 472, 48);

      ctx.textAlign = 'left';
      ctx.font = '900 38px Georgia, serif';
      ctx.fillText('Pavan Tours', 40, 118);
      ctx.font = '900 16px Inter, sans-serif';
      ctx.fillStyle = '#ffc629';
      ctx.fillText('DIGITAL TRAVEL COMPANION', 42, 148);

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(40, 185, 432, 210, 28);
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#111827';
      ctx.stroke();

      ctx.fillStyle = '#00aeef';
      ctx.beginPath();
      ctx.roundRect(60, 205, 392, 82, 18);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 28px Inter, sans-serif';
      ctx.fillText('Kashmir Valley', 80, 245);
      ctx.font = '800 15px Inter, sans-serif';
      ctx.fillText('CONFIRMED - 6 NIGHTS', 80, 270);

      ctx.fillStyle = '#111827';
      ctx.font = '900 20px Inter, sans-serif';
      ctx.fillText('Boarding Pass', 70, 330);
      ctx.fillStyle = '#64748b';
      ctx.font = '700 16px Inter, sans-serif';
      ctx.fillText('PNQ to SXR  |  Oct 12', 70, 360);
      drawQrPattern(350, 306, 78);

      [
        ['Hotel', 'Houseboat stay', '#ffc629', 40, 430],
        ['Driver', 'Pickup 09:30', '#00aeef', 270, 430],
        ['Guide', 'Chat active', '#16c866', 40, 548],
        ['Wallet', 'Vouchers ready', '#44308c', 270, 548],
      ].forEach(([title, detail, color, x, y]) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, 202, 92, 22);
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#111827';
        ctx.stroke();
        ctx.fillStyle = color === '#ffc629' ? '#111827' : '#ffffff';
        ctx.font = '900 20px Inter, sans-serif';
        ctx.fillText(title, x + 22, y + 36);
        ctx.font = '700 14px Inter, sans-serif';
        ctx.fillText(detail, x + 22, y + 64);
      });

      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.roundRect(40, 690, 432, 138, 30);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 24px Inter, sans-serif';
      ctx.fillText('Trip timeline', 70, 734);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 15px Inter, sans-serif';
      ctx.fillText('Day 1 - Srinagar arrival', 70, 768);
      ctx.fillText('Day 2 - Gulmarg excursion', 70, 800);
      ctx.fillStyle = '#ffc629';
      ctx.beginPath();
      ctx.roundRect(310, 742, 120, 42, 18);
      ctx.fill();
      ctx.fillStyle = '#111827';
      ctx.font = '900 14px Inter, sans-serif';
      ctx.fillText('OPEN MAP', 330, 768);

      ctx.fillStyle = '#00aeef';
      ctx.beginPath();
      ctx.roundRect(40, 860, 432, 72, 24);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 21px Inter, sans-serif';
      ctx.fillText('Need help? Call your tour expert', 70, 905);

      ctx.fillStyle = 'rgba(17,24,39,0.45)';
      ctx.beginPath();
      ctx.roundRect(170, 982, 172, 7, 4);
      ctx.fill();
    }

    drawScreenUI();
    const screenTexture = new THREE.CanvasTexture(canvas);
    screenTexture.needsUpdate = true;
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenMaterial.map = screenTexture;
    screenMaterial.color.set(0xffffff);
    screenMaterial.needsUpdate = true;

    const screenUI = new THREE.Mesh(
      new THREE.ShapeGeometry(createRoundedRectShape(W - BZ * 3, H - BZ * 3, R - BZ * 1.5), 32),
      new THREE.MeshBasicMaterial({ map: screenTexture, transparent: false, depthWrite: false, depthTest: false, side: THREE.FrontSide })
    );
    screenUI.renderOrder = 10;
    screenUI.position.z = D / 2 + BR + 0.0007;
    phoneGroup.add(screenUI);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    
    const keyLight = new THREE.DirectionalLight(0xfff5e8, 2.5);
    keyLight.position.set(0.3, 0.4, 0.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd0e0ff, 1.5);
    fillLight.position.set(-0.4, 0.2, -0.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.8);
    rimLight.position.set(0, 0, -0.5);
    scene.add(rimLight);

    phoneGroup.rotation.x = 0.02;
    phoneGroup.rotation.y = -0.08;

    // Animation Loop
    const timer = new THREE.Timer();
    timer.connect(document);
    let animationFrameId;

    const animate = (timestamp) => {
      timer.update(timestamp);
      const elapsed = timer.getElapsed();
      controls.update();

      // Gentle floating effect
      phoneGroup.position.y = Math.sin(elapsed * 1.5) * 0.005;

      if (Math.floor(elapsed) % 60 === 0) {
        drawScreenUI();
        screenTexture.needsUpdate = true;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // Handle Resize
    const handleResize = () => {
      const width = currentMount.clientWidth;
      const height = currentMount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      timer.dispose();
      controls.dispose();
      renderer.dispose();
      if (currentMount) {
        currentMount.innerHTML = '';
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full min-h-[500px]" style={{ outline: 'none' }} />;
};

export default Phone3D;
