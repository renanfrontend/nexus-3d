// Vertex shader for particle system
varying vec2 vUv;
varying float vElevation;

uniform float uTime;
uniform float uMouse;

void main() {
  vUv = uv;
  vec3 pos = position;
  float elevation = sin(pos.x * 3.0 + uTime) * 0.3 + sin(pos.z * 2.0 + uTime * 0.5) * 0.4;
  pos.y += elevation;
  vElevation = elevation;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = 3.0;
}
