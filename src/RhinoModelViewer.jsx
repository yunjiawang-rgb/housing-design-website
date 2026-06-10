import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Rhino3dmLoader } from "three/examples/jsm/loaders/3DMLoader.js";

const defaultMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8c5aa,
    roughness: 0.62,
    metalness: 0.08,
});

export default function RhinoModelViewer({ modelPath, title }) {
    const containerRef = useRef(null);
    const [loadState, setLoadState] = useState("loading");

    useEffect(() => {
        const container = containerRef.current;

        if (!container || !modelPath) {
            return undefined;
        }

        let isActive = true;
        let loadedObject = null;

        setLoadState("loading");
        THREE.Object3D.DEFAULT_UP.set(0, 0, 1);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf5f1e8);

        const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 10000);
        camera.position.set(4, -6, 4);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.406;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.style.filter = "contrast(1.18) brightness(1)";
        container.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.target.set(0, 0, 0);

        scene.add(new THREE.HemisphereLight(0xffffff, 0x9b8268, 2.6));

        const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
        keyLight.position.set(3, -4, 7);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xffffff, 1.4);
        fillLight.position.set(-5, 5, 4);
        scene.add(fillLight);

        const resize = () => {
            const width = container.clientWidth || 1;
            const height = container.clientHeight || 1;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
        };

        const frameObject = (object) => {
            const bounds = new THREE.Box3().setFromObject(object);
            const size = bounds.getSize(new THREE.Vector3());
            const center = bounds.getCenter(new THREE.Vector3());
            const radius = Math.max(size.length() * 0.5, 1);
            const verticalFov = THREE.MathUtils.degToRad(camera.fov);
            const horizontalFov = 2 * Math.atan(Math.tan(verticalFov * 0.5) * camera.aspect);
            const verticalDistance = radius / Math.sin(verticalFov * 0.5);
            const horizontalDistance = radius / Math.sin(horizontalFov * 0.5);
            const distance = Math.max(verticalDistance, horizontalDistance) * 1.18;
            const viewDirection = new THREE.Vector3(1, -1.25, 0.72).normalize();

            object.position.sub(center);
            controls.target.set(0, 0, 0);
            camera.near = Math.max(radius / 1000, 0.01);
            camera.far = radius * 100;
            camera.position.copy(viewDirection.multiplyScalar(distance));
            camera.zoom = 1;
            camera.updateProjectionMatrix();
            controls.update();
        };

        const loader = new Rhino3dmLoader();
        loader.setLibraryPath("/rhino3dm/");
        loader.load(
            encodeURI(modelPath),
            (object) => {
                if (!isActive) {
                    return;
                }

                object.traverse((child) => {
                    if (child.isMesh && !child.material) {
                        child.material = defaultMaterial;
                    }
                });

                loadedObject = object;
                scene.add(object);
                frameObject(object);
                setLoadState("ready");
            },
            undefined,
            (error) => {
                console.error("Failed to load Rhino model:", error);
                if (isActive) {
                    setLoadState("error");
                }
            }
        );

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);
        resize();

        renderer.setAnimationLoop(() => {
            controls.update();
            renderer.render(scene, camera);
        });

        return () => {
            isActive = false;
            resizeObserver.disconnect();
            renderer.setAnimationLoop(null);
            controls.dispose();

            if (loadedObject) {
                loadedObject.traverse((child) => {
                    if (child.geometry) {
                        child.geometry.dispose();
                    }
                });
            }

            renderer.dispose();
            renderer.domElement.remove();
        };
    }, [modelPath]);

    return (
        <div
            ref={containerRef}
            className="rhino-model-viewer"
            style={styles.viewer}
            aria-label={title}
        >
            {loadState !== "ready" && (
                <div style={styles.status}>
                    <div style={styles.spinner} />
                    <p style={styles.statusText}>
                        {loadState === "error" ? "模型載入失敗" : "模型載入中"}
                    </p>
                </div>
            )}
        </div>
    );
}

const styles = {
    viewer: {
        position: "relative",
        width: "100%",
        flex: "1 1 auto",
        height: "100%",
        minHeight: "820px",
        overflow: "hidden",
        background: "#F5F1E8",
    },
    status: {
        position: "absolute",
        inset: 0,
        zIndex: 2,
        display: "grid",
        placeItems: "center",
        alignContent: "center",
        gap: "14px",
        pointerEvents: "none",
        color: "#1f1f1f",
        background: "rgba(245, 241, 232, 0.72)",
    },
    spinner: {
        width: "42px",
        height: "42px",
        border: "4px solid rgba(31, 31, 31, 0.16)",
        borderTopColor: "#8A3B08",
        borderRadius: "50%",
        animation: "rhino-viewer-spin 900ms linear infinite",
    },
    statusText: {
        fontSize: "15px",
        fontWeight: 700,
        margin: 0,
    },
};
