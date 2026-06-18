"use client";

import { useEffect, useRef } from "react";

/**
 * Live water-caustics field. Raw WebGL1, no dependencies.
 * The classic layered-distortion caustic, colored to deep marine + cyan light,
 * reactive to pointer (ripple) and scroll (depth/intensity).
 * Falls back to a CSS gradient when WebGL is unavailable or reduced-motion is set.
 */
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;      // 0..1
uniform float uMouseAmp;  // 0..1 fades the ripple
uniform float uDepth;     // 0..1 scroll depth

#define TAU 6.28318530718
#define ITER 5

void main() {
  vec2 res = uRes;
  vec2 uv0 = gl_FragCoord.xy / res;
  float aspect = res.x / res.y;

  // pointer ripple (applied in screen space)
  vec2 m = uMouse;
  float dm = distance(uv0, m);
  vec2 uv = uv0 + normalize(uv0 - m + 0.0001) * 0.02 * uMouseAmp
            * sin(dm * 26.0 - uTime * 3.2) * exp(-dm * 4.5);

  // density: tile the caustic field, correct for aspect
  vec2 g = uv;
  g.x *= aspect;
  float time = uTime * 0.5 + 23.0 + uDepth * 3.0;
  vec2 p = mod(g * TAU * 1.15, TAU) - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.005;
  for (int n = 0; n < ITER; n++) {
    float t = time * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + t) / inten), p.y / (cos(i.y + t) / inten)));
  }
  c /= float(ITER);
  c = 1.17 - pow(c, 1.4);
  float w = pow(abs(c), 8.0);                 // ~0 over most, ~1 on filaments

  // dark marine water -> luminous cyan filaments
  vec3 abyss = vec3(0.012, 0.055, 0.075);
  vec3 cyan  = vec3(0.40, 0.94, 1.0);
  float depth = mix(1.0, 0.55, uDepth);       // dim as you descend
  vec3 col = mix(abyss, cyan, clamp(w, 0.0, 1.0)) * depth;

  // soft top light shafts
  float shaft = smoothstep(0.0, 1.0, 1.0 - uv0.y) * (0.5 + 0.5 * sin(uv0.x * 6.0 + uTime * 0.25));
  col += cyan * shaft * 0.05;

  // warm crab-red glint trailing the pointer
  col += vec3(1.0, 0.22, 0.15) * uMouseAmp * exp(-dm * 6.0) * (0.25 + 0.6 * w);

  // vignette to seat the type
  float vig = smoothstep(1.3, 0.2, distance(uv0, vec2(0.5)));
  col *= mix(0.62, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export default function Caustics() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) {
      canvas.style.display = "none"; // CSS fallback gradient on the parent shows through
      return;
    }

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
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uMouseAmp = gl.getUniformLocation(prog, "uMouseAmp");
    const uDepth = gl.getUniformLocation(prog, "uDepth");

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: 0.5, y: 0.55, amp: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / r.width;
      mouse.y = 1 - (e.clientY - r.top) / r.height;
      mouse.amp = 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    let raf = 0;
    const start = performance.now();
    const render = (now: number) => {
      const t = (now - start) / 1000;
      const depth = Math.min(1, window.scrollY / (window.innerHeight * 1.6));
      mouse.amp *= 0.96;
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uMouseAmp, mouse.amp);
      gl.uniform1f(uDepth, depth);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = visible && !reduce ? requestAnimationFrame(render) : 0;
    };

    if (reduce) {
      gl.uniform1f(uTime, 8.0);
      gl.uniform1f(uMouseAmp, 0);
      gl.uniform1f(uDepth, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      raf = requestAnimationFrame(render);
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !reduce && !raf) raf = requestAnimationFrame(render);
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="caustics-canvas" aria-hidden />;
}
