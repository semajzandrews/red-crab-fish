"use client";

import { useEffect, useRef } from "react";

/**
 * Sunlit-shallows caustics. A full-screen-triangle GLSL fragment shader:
 * layered domain-warped value noise reads as BRIGHT daylight rippling on
 * water across the fresh ice, screen-blended over the hero photo. White +
 * pale aqua highlights, no dark wash. The one motion signature on the site.
 * DPR capped at 1.5, throttled to ~30fps, degrades to a static transparent
 * layer if WebGL is unavailable or reduced-motion is on.
 */
const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;

// cheap hash + value noise
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1.,0.)), u.x),
             mix(hash(i+vec2(0.,1.)), hash(i+vec2(1.,1.)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0; float a = 0.5;
  for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = uv * vec2(u_res.x/u_res.y, 1.0) * 3.2;
  float t = u_time * 0.05;

  // domain warp -> rippling caustic veins
  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 4.0*q + vec2(1.7, 9.2) + t*0.7),
                fbm(p + 4.0*q + vec2(8.3, 2.8) - t*0.5));
  float f = fbm(p + 3.5*r);

  // caustic ridges: sharpen the bright daylight bands
  float caustic = pow(1.0 - abs(f - 0.5) * 2.0, 3.0);
  caustic += pow(1.0 - abs(fbm(p*1.8 - t) - 0.5)*2.0, 5.0) * 0.6;
  caustic = clamp(caustic, 0.0, 1.0);

  // BRIGHT light: white core, pale-aqua spill. Screen-blended, so this
  // is the LIGHT we add to the photo, never a dark wash.
  vec3 white = vec3(1.0, 1.0, 0.98);
  vec3 aqua  = vec3(0.62, 0.90, 0.95);
  vec3 col = mix(aqua, white, caustic);

  // top-weighted so light pools above (like sun on a wet counter), and fades
  // toward the bottom where the headline sits — keeps text crisp.
  float topFade = smoothstep(0.0, 0.75, 1.0 - uv.y);
  float amount = caustic * (0.30 + 0.55 * topFade);

  gl_FragColor = vec4(col * amount, amount);
}
`;

const VERT = `
attribute vec2 a_pos;
void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

export default function Caustics() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: true,
      premultipliedAlpha: true,
      powerPreference: "low-power",
    });

    // fallback: no WebGL -> leave the canvas fully transparent (the photo
    // already reads bright on its own). Never paint a dark block.
    if (!gl) return;
    gl.clearColor(0, 0, 0, 0);

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let last = 0;
    const start = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < 33) return; // ~30fps
      last = now;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    if (reduce) {
      // one static frame, soft
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, 6.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
}
