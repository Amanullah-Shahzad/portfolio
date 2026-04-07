import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const ENCRYPTED_MODEL_URL = "/models/character.enc?v=2";
const PLAINTEXT_MODEL_URL = "/models/character.glb?v=1";
const MODEL_PASSWORD = "MyCharacter12";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      let blobUrl: string | null = null;
      try {
        let modelUrl = PLAINTEXT_MODEL_URL;
        try {
          const encryptedBlob = await decryptFile(
            ENCRYPTED_MODEL_URL,
            MODEL_PASSWORD
          );
          blobUrl = URL.createObjectURL(
            new Blob([encryptedBlob], { type: "model/gltf-binary" })
          );
          modelUrl = blobUrl;
        } catch (decryptError) {
          // Fallback keeps the character available when WebCrypto isn't available.
          console.warn(
            "Encrypted model decrypt failed. Loading plaintext fallback model.",
            decryptError
          );
        }

        let character: THREE.Object3D;
        loader.load(
          modelUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;

                // Change clothing colors to match site theme
                if (mesh.material) {
                  if (mesh.name === "BODY.SHIRT") { // The shirt mesh
                    const newMat = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;
                    newMat.color = new THREE.Color("#8B4513");
                    mesh.material = newMat;
                  } else if (mesh.name === "Pant") {
                    const newMat = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;
                    newMat.color = new THREE.Color("#000000");
                    mesh.material = newMat;
                  }
                }

                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;

            // Monitor scale is handled by GsapScroll.ts animations

            if (blobUrl) {
              URL.revokeObjectURL(blobUrl);
            }
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            if (blobUrl) {
              URL.revokeObjectURL(blobUrl);
            }
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        if (blobUrl) {
          URL.revokeObjectURL(blobUrl);
        }
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
