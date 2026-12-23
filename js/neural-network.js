
// ========================================
// SURA KEELANI — PERSONAL PORTFOLIO
// Interactive 3D Neural Network
// ========================================

import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function initNeuralNetwork() {

    const container = document.getElementById(
        "neural-network"
    );

    if (!container) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // 01. Scene

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.z = 7.5;


    // 02. Renderer

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.5)
    );

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);


    // 03. Neural Network Group

    const network = new THREE.Group();

    scene.add(network);


    // 04. Generate Neural Nodes

    const nodeCount = 180;
    const radius = 2;

    const positions = [];
    const colors = [];
    const nodes = [];

    const purple = new THREE.Color("#a78bfa");
    const cyan = new THREE.Color("#22d3ee");

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {

        const y = 1 - (i / (nodeCount - 1)) * 2;

        const ringRadius = Math.sqrt(1 - y * y);

        const theta = goldenAngle * i;

        const node = new THREE.Vector3(
            Math.cos(theta) * ringRadius * radius,
            y * radius,
            Math.sin(theta) * ringRadius * radius
        );

        nodes.push(node);

        positions.push(node.x, node.y, node.z);

        const color = i % 5 === 0
            ? cyan
            : purple;

        colors.push(color.r, color.g, color.b);
    }


    // 05. Glowing Node Texture

    const textureCanvas = document.createElement("canvas");

    textureCanvas.width = 64;
    textureCanvas.height = 64;

    const context = textureCanvas.getContext("2d");

    const gradient = context.createRadialGradient(
        32, 32, 0,
        32, 32, 32
    );

    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.2, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.5, "rgba(255,255,255,0.2)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");

    context.fillStyle = gradient;

    context.fillRect(0, 0, 64, 64);

    const glowTexture = new THREE.CanvasTexture(
        textureCanvas
    );


    // 06. Node Geometry

    const nodeGeometry = new THREE.BufferGeometry();

    nodeGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
    );

    nodeGeometry.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(colors, 3)
    );

    const nodeMaterial = new THREE.PointsMaterial({
        size: 0.16,
        map: glowTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const neuralNodes = new THREE.Points(
        nodeGeometry,
        nodeMaterial
    );

    network.add(neuralNodes);


    // 07. Neural Connections

    const connections = [];

    for (let i = 0; i < nodes.length; i++) {

        for (let j = i + 1; j < nodes.length; j++) {

            const distance = nodes[i].distanceTo(nodes[j]);

            if (distance < 0.72) {

                connections.push(
                    nodes[i].x,
                    nodes[i].y,
                    nodes[i].z,

                    nodes[j].x,
                    nodes[j].y,
                    nodes[j].z
                );
            }
        }
    }

    const lineGeometry = new THREE.BufferGeometry();

    lineGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(connections, 3)
    );

    const lineMaterial = new THREE.LineBasicMaterial({
        color: "#8b5cf6",
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const neuralConnections = new THREE.LineSegments(
        lineGeometry,
        lineMaterial
    );

    network.add(neuralConnections);


    // 08. Orbital Rings

    const ringMaterial = new THREE.MeshBasicMaterial({
        color: "#22d3ee",
        transparent: true,
        opacity: 0.22
    });

    const ringGeometry = new THREE.TorusGeometry(
        2.45,
        0.007,
        8,
        120
    );

    const ringOne = new THREE.Mesh(
        ringGeometry,
        ringMaterial
    );

    ringOne.rotation.x = Math.PI / 3;
    ringOne.rotation.y = Math.PI / 5;

    const ringTwo = new THREE.Mesh(
        ringGeometry,
        ringMaterial
    );

    ringTwo.rotation.x = -Math.PI / 3;
    ringTwo.rotation.y = -Math.PI / 5;

    network.add(ringOne, ringTwo);


    // 09. Mouse Interaction

    const mouse = {
        x: 0,
        y: 0
    };

    container.addEventListener("pointermove", event => {

        const rect = container.getBoundingClientRect();

        mouse.x =
            ((event.clientX - rect.left) / rect.width) * 2 - 1;

        mouse.y =
            -((event.clientY - rect.top) / rect.height) * 2 + 1;
    });

    container.addEventListener("pointerleave", () => {

        mouse.x = 0;
        mouse.y = 0;
    });


    // 10. Responsive Canvas

    function resize() {

        const width = container.clientWidth;
        const height = container.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;

        camera.position.z = Math.max(
            7.5,
            7.5 / camera.aspect
        );

        camera.updateProjectionMatrix();

        renderer.setSize(width, height);

        if (reducedMotion) {
            renderer.render(scene, camera);
        }
    }

    const observer = new ResizeObserver(resize);

    observer.observe(container);


    // 11. Animation Loop

    const clock = new THREE.Clock();

    function animate() {

        const delta = Math.min(clock.getDelta(), 0.05);

        network.rotation.y += delta * 0.18;

        network.rotation.x +=
            (mouse.y * 0.35 - network.rotation.x) * 0.04;

        network.rotation.z +=
            (mouse.x * 0.2 - network.rotation.z) * 0.04;

        renderer.render(scene, camera);

        requestAnimationFrame(animate);
    }

    resize();

    if (reducedMotion) {

        renderer.render(scene, camera);

    } else {

        animate();
    }

    console.log("3D Neural Network initialized.");
}
