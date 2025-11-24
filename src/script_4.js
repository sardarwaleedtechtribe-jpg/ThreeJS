import * as THREE from 'three'
import './style.css'
import gsap from 'gsap'

// console.l og(gsap)

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/** Objects
 */
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const mesh = new THREE.Mesh(geometry, material);

scene.add(mesh);

/**
 * Sizes
 */
const sizes = {
  width: 800,
  height: 600,
};

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
// camera.position.z = 3
camera.position.set(0, 0, 3);
scene.add(camera);
// camera.lookAt(mesh.position);
// camera.lookAt(new THREE.Vector3(0,0,3))
// console.log(mesh.position.distanceTo(camera.position))
// console.log(mesh.position.distanceTo(new THREE.Vector3(10, 10, 10)))

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);

// const clock = new THREE.Clock();

gsap.to(mesh.position,{duration: 2 , delay: 1, x: 2})
gsap.to(mesh.position,{duration: 2 , delay: 2, x: -2})


// We will use clock in the future
const tick = () => {
  // const elapsedTime = clock.getElapsedTime();


  // mesh.rotation.y =  elapsedTime * 2 *Math.PI
  // mesh.rotation.x =  elapsedTime * 2 *Math.PI
  // mesh.rotation.z =  elapsedTime * 2 *Math.PI
  // mesh.position.y = Math.sin(elapsedTime)
  // mesh.position.x = Math.cos(elapsedTime)

  // //render
  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
}

tick();
