// 3D layer for the engine (styles B/C/D). Loaded as an ES module by engine.html; exposes window.GL.
// A scene calls E.gl3d() once in build(), adds meshes to .scene, and calls .draw() inside draw(t)
// to composite the WebGL frame into the main 2D canvas (overlays are then drawn on top).
import * as THREE from "three";
import { MarchingCubes } from "three/addons/objects/MarchingCubes.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { buildHand, xrayMaterial } from "./xray-hand.js";

function create({ W = 1080, H = 1920, fov = 30, bg = 0x0b1424, bloom = null } = {}) {
  const canvas = document.createElement("canvas"); canvas.width = W; canvas.height = H;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.setClearColor(bg, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, W / H, 0.1, 500);
  let composer = null, bloomPass = null;
  if (bloom) {
    composer = new EffectComposer(renderer); composer.setPixelRatio(1); composer.setSize(W, H);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(W, H), bloom.strength ?? 0.8, bloom.radius ?? 0.5, bloom.threshold ?? 0.15);
    composer.addPass(bloomPass); composer.addPass(new OutputPass());
  }
  return {
    THREE, renderer, scene, camera, canvas, bloomPass,
    render() { composer ? composer.render() : renderer.render(scene, camera); },
    // composite into a 2D context
    draw(ctx, alpha = 1) { this.render(); ctx.save(); ctx.globalAlpha = alpha; ctx.drawImage(canvas, 0, 0); ctx.restore(); },
  };
}

window.GL = { THREE, MarchingCubes, create, buildHand, xrayMaterial };
window.__GL_READY = true;
