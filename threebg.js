// ====================================
// THREEBG.JS - Premium 3D Animated Background
// Three.js Particle & Geometry System
// ====================================

(function () {
    'use strict';

    // ====================================
    // HERO BACKGROUND - Floating Particles 
    // ====================================

    const heroCanvas = document.getElementById('heroCanvas');
    if (!heroCanvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, heroCanvas.clientWidth / heroCanvas.clientHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
        canvas: heroCanvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(heroCanvas.clientWidth, heroCanvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // --- Color palette ---
    const colors = [
        new THREE.Color(0x2ecc71), // green
        new THREE.Color(0x3498db), // blue
        new THREE.Color(0x9b59b6), // purple
        new THREE.Color(0x1abc9c), // teal
        new THREE.Color(0xe74c3c), // red accent
    ];

    // --- Particle System ---
    const PARTICLE_COUNT = 180;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const particleColors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const velocities = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 60;
        positions[i3 + 1] = (Math.random() - 0.5) * 40;
        positions[i3 + 2] = (Math.random() - 0.5) * 30;

        const color = colors[Math.floor(Math.random() * colors.length)];
        particleColors[i3] = color.r;
        particleColors[i3 + 1] = color.g;
        particleColors[i3 + 2] = color.b;

        sizes[i] = Math.random() * 3 + 1;

        velocities.push({
            x: (Math.random() - 0.5) * 0.015,
            y: (Math.random() - 0.5) * 0.015,
            z: (Math.random() - 0.5) * 0.01
        });
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Custom shader for glowing particles
    const particleMaterial = new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uPixelRatio: { value: renderer.getPixelRatio() }
        },
        vertexShader: `
            attribute float size;
            attribute vec3 color;
            varying vec3 vColor;
            varying float vAlpha;
            uniform float uTime;
            uniform float uPixelRatio;

            void main() {
                vColor = color;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                float dist = length(mvPosition.xyz);
                vAlpha = smoothstep(50.0, 5.0, dist) * 0.8;
                gl_PointSize = size * uPixelRatio * (20.0 / -mvPosition.z);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            varying vec3 vColor;
            varying float vAlpha;

            void main() {
                float d = length(gl_PointCoord - vec2(0.5));
                if (d > 0.5) discard;
                float glow = 1.0 - smoothstep(0.0, 0.5, d);
                glow = pow(glow, 1.5);
                gl_FragColor = vec4(vColor, glow * vAlpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // --- Connection Lines ---
    const LINE_DISTANCE = 8;
    const lineGeometry = new THREE.BufferGeometry();
    const maxLines = PARTICLE_COUNT * 6;
    const linePositions = new Float32Array(maxLines * 6);
    const lineColors = new Float32Array(maxLines * 6);
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // --- Floating Geometric Shapes ---
    const geometries = [
        new THREE.IcosahedronGeometry(1, 0),
        new THREE.OctahedronGeometry(0.8, 0),
        new THREE.TetrahedronGeometry(0.9, 0),
        new THREE.TorusGeometry(0.7, 0.25, 8, 16),
        new THREE.DodecahedronGeometry(0.7, 0),
    ];

    const shapes = [];
    const SHAPE_COUNT = 12;

    for (let i = 0; i < SHAPE_COUNT; i++) {
        const geom = geometries[Math.floor(Math.random() * geometries.length)];
        const color = colors[Math.floor(Math.random() * colors.length)];

        const mat = new THREE.MeshBasicMaterial({
            color: color,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });

        const mesh = new THREE.Mesh(geom, mat);
        mesh.position.set(
            (Math.random() - 0.5) * 50,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 20
        );
        mesh.scale.setScalar(Math.random() * 1.5 + 0.5);

        mesh.userData = {
            rotSpeed: {
                x: (Math.random() - 0.5) * 0.01,
                y: (Math.random() - 0.5) * 0.01,
                z: (Math.random() - 0.5) * 0.005
            },
            floatSpeed: Math.random() * 0.003 + 0.001,
            floatOffset: Math.random() * Math.PI * 2,
            originalY: mesh.position.y
        };

        scene.add(mesh);
        shapes.push(mesh);
    }

    // --- Ambient Light Ring ---
    const ringGeometry = new THREE.TorusGeometry(18, 0.08, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x2ecc71,
        transparent: true,
        opacity: 0.08
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.position.z = -5;
    scene.add(ring);

    const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(22, 0.05, 16, 100),
        new THREE.MeshBasicMaterial({ color: 0x3498db, transparent: true, opacity: 0.05 })
    );
    ring2.position.z = -8;
    ring2.rotation.x = 0.5;
    scene.add(ring2);

    // --- Mouse interaction ---
    let mouseX = 0, mouseY = 0;
    let targetMouseX = 0, targetMouseY = 0;

    document.addEventListener('mousemove', (e) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // --- Animation Loop ---
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();
        particleMaterial.uniforms.uTime.value = elapsed;

        // Smooth mouse follow
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Rotate particle system subtly
        particles.rotation.y = mouseX * 0.1 + elapsed * 0.02;
        particles.rotation.x = mouseY * 0.05 + Math.sin(elapsed * 0.1) * 0.05;

        // Animate particles
        const pos = particleGeometry.attributes.position.array;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const i3 = i * 3;
            pos[i3] += velocities[i].x;
            pos[i3 + 1] += velocities[i].y;
            pos[i3 + 2] += velocities[i].z;

            // Wrap around boundaries
            if (pos[i3] > 30) pos[i3] = -30;
            if (pos[i3] < -30) pos[i3] = 30;
            if (pos[i3 + 1] > 20) pos[i3 + 1] = -20;
            if (pos[i3 + 1] < -20) pos[i3 + 1] = 20;
            if (pos[i3 + 2] > 15) pos[i3 + 2] = -15;
            if (pos[i3 + 2] < -15) pos[i3 + 2] = 15;
        }
        particleGeometry.attributes.position.needsUpdate = true;

        // Update connection lines
        let lineIndex = 0;
        const lPos = lineGeometry.attributes.position.array;
        const lCol = lineGeometry.attributes.color.array;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const i3 = i * 3;
            for (let j = i + 1; j < PARTICLE_COUNT; j++) {
                const j3 = j * 3;
                const dx = pos[i3] - pos[j3];
                const dy = pos[i3 + 1] - pos[j3 + 1];
                const dz = pos[i3 + 2] - pos[j3 + 2];
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < LINE_DISTANCE && lineIndex < maxLines) {
                    const li = lineIndex * 6;
                    lPos[li] = pos[i3];
                    lPos[li + 1] = pos[i3 + 1];
                    lPos[li + 2] = pos[i3 + 2];
                    lPos[li + 3] = pos[j3];
                    lPos[li + 4] = pos[j3 + 1];
                    lPos[li + 5] = pos[j3 + 2];

                    const alpha = 1 - dist / LINE_DISTANCE;
                    lCol[li] = 0.18 * alpha;     lCol[li + 1] = 0.8 * alpha;  lCol[li + 2] = 0.44 * alpha;
                    lCol[li + 3] = 0.2 * alpha;  lCol[li + 4] = 0.6 * alpha;  lCol[li + 5] = 0.86 * alpha;

                    lineIndex++;
                }
            }
        }

        // Clear unused lines
        for (let i = lineIndex; i < maxLines; i++) {
            const li = i * 6;
            lPos[li] = lPos[li + 1] = lPos[li + 2] = 0;
            lPos[li + 3] = lPos[li + 4] = lPos[li + 5] = 0;
        }

        lineGeometry.attributes.position.needsUpdate = true;
        lineGeometry.attributes.color.needsUpdate = true;
        lineGeometry.setDrawRange(0, lineIndex * 2);

        // Animate shapes
        shapes.forEach((shape) => {
            const ud = shape.userData;
            shape.rotation.x += ud.rotSpeed.x;
            shape.rotation.y += ud.rotSpeed.y;
            shape.rotation.z += ud.rotSpeed.z;
            shape.position.y = ud.originalY + Math.sin(elapsed * ud.floatSpeed * 100 + ud.floatOffset) * 1.5;
        });

        // Rotate rings
        ring.rotation.z = elapsed * 0.05;
        ring2.rotation.z = -elapsed * 0.03;
        ring2.rotation.x = 0.5 + Math.sin(elapsed * 0.2) * 0.1;

        // Camera subtle sway
        camera.position.x = mouseX * 2;
        camera.position.y = -mouseY * 1.5;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
    }

    animate();

    // --- Resize Handler ---
    function onResize() {
        const hero = document.getElementById('home');
        if (!hero) return;
        const width = hero.clientWidth;
        const height = hero.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    }

    window.addEventListener('resize', onResize);
    // Initial resize after layout settles
    setTimeout(onResize, 100);

})();
