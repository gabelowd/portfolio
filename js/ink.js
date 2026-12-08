// -------------------------------------------------------------------------
// WEBGL NAVIER-STOKES INK-IN-WATER ENGINE 
// -------------------------------------------------------------------------
const inkFluidEngine = (() => {
  const canvas = document.getElementById('inkCanvas');
  if (!canvas || reduceMotion) return {};

  let wake = () => {};

  const pointer = {
    x: 0.5,
    y: 0.5,
    prevX: 0.5,
    prevY: 0.5,
    dx: 0,
    dy: 0,
    moved: false,
    initialized: false
  };

  function updatePointer(clientX, clientY) {
    const nx = clientX / Math.max(1, window.innerWidth);
    const ny = 1.0 - clientY / Math.max(1, window.innerHeight);

    if (!pointer.initialized) {
      pointer.x = nx;
      pointer.y = ny;
      pointer.prevX = nx;
      pointer.prevY = ny;
      pointer.initialized = true;
      return;
    }

    pointer.dx = nx - pointer.x;
    pointer.dy = ny - pointer.y;
    pointer.prevX = pointer.x;
    pointer.prevY = pointer.y;
    pointer.x = nx;
    pointer.y = ny;
    pointer.moved = true;
    wake();
  }

  function initWebGL() {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, preserveDrawingBuffer: false });
    if (!gl) return false;

    const extHalfFloat = gl.getExtension('OES_texture_half_float');
    const extLinear = gl.getExtension('OES_texture_half_float_linear');
    const extFloat = gl.getExtension('OES_texture_float');
    const texType = extHalfFloat ? extHalfFloat.HALF_FLOAT_OES : (extFloat ? gl.FLOAT : gl.UNSIGNED_BYTE);
    const filter = (extHalfFloat && extLinear) || extFloat ? gl.LINEAR : gl.NEAREST;

    const baseVert = `
      attribute vec2 aPosition;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform vec2 texelSize;
      void main() {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const splatFrag = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;
      void main() {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
      }
    `;

    const advectionFrag = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform float dt;
      uniform float dissipation;
      void main() {
        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
        vec4 result = texture2D(uSource, coord);
        float decay = 1.0 + dissipation * dt;
        gl_FragColor = result / decay;
      }
    `;

    const divergenceFrag = `
      precision mediump float;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uVelocity;
      void main() {
        float L = texture2D(uVelocity, vL).x;
        float R = texture2D(uVelocity, vR).x;
        float T = texture2D(uVelocity, vT).y;
        float B = texture2D(uVelocity, vB).y;
        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
      }
    `;

    const curlFrag = `
      precision mediump float;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uVelocity;
      void main() {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }
    `;

    const vorticityFrag = `
      precision highp float;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;
      void main() {
        float L = texture2D(uCurl, vL).x;
        float R = texture2D(uCurl, vR).x;
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;
        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;
        vec2 vel = texture2D(uVelocity, vUv).xy;
        gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
      }
    `;

    const pressureFrag = `
      precision mediump float;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;
      void main() {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
      }
    `;

    const gradSubFrag = `
      precision mediump float;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;
      void main() {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `;

    const displayFrag = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uTexture;
      uniform float uDarkMode;
      void main() {
        float d = clamp(texture2D(uTexture, vUv).r, 0.0, 3.0);
        if (d < 0.003) discard;
        float absorb = 1.0 - exp(-d * 2.15);
        float core = smoothstep(0.18, 1.5, d);
        vec3 lightTint = mix(vec3(0.76, 0.19, 0.22), vec3(0.42, 0.04, 0.06), core);
        vec3 darkTint  = mix(vec3(0.44, 0.07, 0.09), vec3(0.82, 0.22, 0.25), core);
        vec3 col = mix(lightTint, darkTint, uDarkMode);
        float alpha = absorb * mix(0.46, 0.54, uDarkMode);
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `;

    function compileShader(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn(gl.getShaderInfoLog(shader));
        return null;
      }
      return shader;
    }

    function createProgram(fragSource) {
      const vs = compileShader(gl.VERTEX_SHADER, baseVert);
      const fs = compileShader(gl.FRAGMENT_SHADER, fragSource);
      if (!vs || !fs) return null;
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

      const uniforms = {};
      const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const name = gl.getActiveUniform(prog, i).name;
        uniforms[name] = gl.getUniformLocation(prog, name);
      }
      return { program: prog, uniforms };
    }

    const splatProg = createProgram(splatFrag);
    const advectionProg = createProgram(advectionFrag);
    const divergenceProg = createProgram(divergenceFrag);
    const curlProg = createProgram(curlFrag);
    const vorticityProg = createProgram(vorticityFrag);
    const pressureProg = createProgram(pressureFrag);
    const gradSubProg = createProgram(gradSubFrag);
    const displayProg = createProgram(displayFrag);

    if (!splatProg || !advectionProg || !displayProg) return false;

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);

    function blit(target) {
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(0);
      if (target == null) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      } else {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      }
      gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
    }

    function createFBO(w, h) {
      gl.activeTexture(gl.TEXTURE0);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, texType, null);

      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);

      return {
        texture: tex,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1.0 / w,
        texelSizeY: 1.0 / h,
        attach(id) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          return id;
        }
      };
    }

    function createDoubleFBO(w, h) {
      let fbo1 = createFBO(w, h);
      let fbo2 = createFBO(w, h);
      return {
        width: w,
        height: h,
        texelSizeX: fbo1.texelSizeX,
        texelSizeY: fbo1.texelSizeY,
        get read() { return fbo1; },
        get write() { return fbo2; },
        swap() { const temp = fbo1; fbo1 = fbo2; fbo2 = temp; }
      };
    }

    let simW, simH, dyeW, dyeH;
    let velocity, dye, divergence, curlFBO, pressure;

    function initFramebuffers() {
      const aspect = canvas.width / Math.max(1, canvas.height);
      simW = Math.max(144, Math.round(160 * aspect));
      simH = 160;
      dyeW = Math.max(440, Math.round(512 * aspect));
      dyeH = 512;

      velocity = createDoubleFBO(simW, simH);
      dye = createDoubleFBO(dyeW, dyeH);
      divergence = createFBO(simW, simH);
      curlFBO = createFBO(simW, simH);
      pressure = createDoubleFBO(simW, simH);
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        initFramebuffers();
      }
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function useProgram(progObj, target) {
      gl.useProgram(progObj.program);
      if (progObj.uniforms.texelSize && target) {
        gl.uniform2f(progObj.uniforms.texelSize, target.texelSizeX, target.texelSizeY);
      }
    }

    function splat(x, y, dx, dy, dyeScale) {
      const aspect = canvas.width / Math.max(1, canvas.height);

      useProgram(splatProg, velocity);
      gl.uniform1i(splatProg.uniforms.uTarget, velocity.read.attach(0));
      gl.uniform1f(splatProg.uniforms.aspectRatio, aspect);
      gl.uniform2f(splatProg.uniforms.point, x, y);
      gl.uniform3f(splatProg.uniforms.color, dx * 4800.0, dy * 4800.0, 0.0);
      gl.uniform1f(splatProg.uniforms.radius, 0.00105);
      blit(velocity.write);
      velocity.swap();

      useProgram(splatProg, dye);
      gl.uniform1i(splatProg.uniforms.uTarget, dye.read.attach(0));
      gl.uniform1f(splatProg.uniforms.aspectRatio, aspect);
      gl.uniform2f(splatProg.uniforms.point, x, y);
      gl.uniform3f(splatProg.uniforms.color, dyeScale, 0.0, 0.0);
      gl.uniform1f(splatProg.uniforms.radius, 0.0012);
      blit(dye.write);
      dye.swap();
    }

    let lastTime = performance.now();

    function step(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.0166);
      lastTime = now;

      if (pointer.moved) {
        pointer.moved = false;
        // Only inject visible water ink once the hero tear cover is opened or scrolled past
        if (tearHeroEngine.isRevealed()) {
          const dist = Math.hypot(pointer.dx, pointer.dy);
          const steps = Math.min(10, Math.max(1, Math.ceil(dist * 85)));
          const normalizedDye = 0.36 / Math.sqrt(steps);
          for (let s = 1; s <= steps; s++) {
            const t = s / steps;
            const ix = pointer.prevX + (pointer.x - pointer.prevX) * t;
            const iy = pointer.prevY + (pointer.y - pointer.prevY) * t;
            splat(ix, iy, pointer.dx / steps, pointer.dy / steps, normalizedDye);
          }
        }
      }

      gl.disable(gl.BLEND);

      useProgram(curlProg, velocity);
      gl.uniform1i(curlProg.uniforms.uVelocity, velocity.read.attach(0));
      blit(curlFBO);

      useProgram(vorticityProg, velocity);
      gl.uniform1i(vorticityProg.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(vorticityProg.uniforms.uCurl, curlFBO.attach(1));
      gl.uniform1f(vorticityProg.uniforms.curl, 32.0);
      gl.uniform1f(vorticityProg.uniforms.dt, dt);
      blit(velocity.write);
      velocity.swap();

      useProgram(divergenceProg, velocity);
      gl.uniform1i(divergenceProg.uniforms.uVelocity, velocity.read.attach(0));
      blit(divergence);

      useProgram(pressureProg, pressure);
      gl.uniform1i(pressureProg.uniforms.uDivergence, divergence.attach(0));
      for (let i = 0; i < 16; i++) {
        gl.uniform1i(pressureProg.uniforms.uPressure, pressure.read.attach(1));
        blit(pressure.write);
        pressure.swap();
      }

      useProgram(gradSubProg, velocity);
      gl.uniform1i(gradSubProg.uniforms.uPressure, pressure.read.attach(0));
      gl.uniform1i(gradSubProg.uniforms.uVelocity, velocity.read.attach(1));
      blit(velocity.write);
      velocity.swap();

      useProgram(advectionProg, velocity);
      gl.uniform1i(advectionProg.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(advectionProg.uniforms.uSource, velocity.read.attach(0));
      gl.uniform1f(advectionProg.uniforms.dt, dt);
      gl.uniform1f(advectionProg.uniforms.dissipation, 0.35);
      blit(velocity.write);
      velocity.swap();

      useProgram(advectionProg, dye);
      gl.uniform1i(advectionProg.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(advectionProg.uniforms.uSource, dye.read.attach(1));
      gl.uniform1f(advectionProg.uniforms.dt, dt);
      gl.uniform1f(advectionProg.uniforms.dissipation, 1.15);
      blit(dye.write);
      dye.swap();

      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      gl.useProgram(displayProg.program);
      gl.uniform1i(displayProg.uniforms.uTexture, dye.read.attach(0));
      gl.uniform1f(displayProg.uniforms.uDarkMode, currentTheme === 'dark' ? 1.0 : 0.0);
      blit(null);

      // Para o loop após 6 s sem interação (a tinta já se dissipou)
      running = now - lastActivity < 6000;
      if (running) requestAnimationFrame(step);
    }

    let running = false;
    let lastActivity = 0;
    wake = () => {
      lastActivity = performance.now();
      if (!running) {
        running = true;
        lastTime = lastActivity;
        requestAnimationFrame(step);
      }
    };
    return true;
  }

  window.addEventListener('pointermove', (e) => {
    updatePointer(e.clientX, e.clientY);
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    pointer.initialized = false;
    updatePointer(e.clientX, e.clientY);
    pointer.dx = 0.015;
    pointer.dy = 0.025;
    pointer.moved = true;
    wake();
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length > 0) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  initWebGL();
  return {};
})();
