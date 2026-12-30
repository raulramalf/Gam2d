// Acabado final: enfoque, color enfermo, un poco de grano y viñeta. No emborrona: el detalle de los dibujos llega entero a la pantalla.
const Pintura = {
  init() {
    const c = this.c = $('#p'), gl = this.gl = c.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: !!window.QA }); if (!gl) return this.no();
    c.addEventListener('webglcontextlost', e => { e.preventDefault(); this.no(); });
    const V = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
    // enfoque, color y grano
    const B = `precision highp float;varying vec2 v;uniform sampler2D s;uniform vec2 r;uniform vec2 z;uniform float t;uniform float k;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float l(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){float g=dot(v-.5,v-.5);vec3 c=texture2D(s,v).rgb,o=c;
vec3 e=texture2D(s,v+vec2(r.x,0.)).rgb+texture2D(s,v-vec2(r.x,0.)).rgb+texture2D(s,v+vec2(0.,r.y)).rgb+texture2D(s,v-vec2(0.,r.y)).rgb;c=clamp(c+(c-e*.25)*.45,0.,1.);
float y=l(c);c=mix(vec3(y),c,.84);c*=mix(vec3(.88,.97,.90),vec3(1.05,1.,.89),smoothstep(.05,.6,y));c=mix(c,c*c*(3.-2.*c),.22)*1.1+vec3(.012,.013,.010);
float f=floor(t*10.);c+=(h(v*z*.7+f*vec2(17.3,9.1))-.5)*.04*(1.-y*.5);
c*=1.-smoothstep(.16,.62,g)*.34;gl_FragColor=vec4(mix(o,c,k),1.);}`;
    const sh = (t, x) => { const o = gl.createShader(t); gl.shaderSource(o, x); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; }, pr = f => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, V)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); const u = {}; for (const n of ['s', 'r', 'z', 't', 'k']) u[n] = gl.getUniformLocation(p, n); return { p, u }; };
    try {
      this.b = pr(B); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const tx = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); return t; };
      this.src = tx(); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); this.ok = true;
    } catch (e) { return this.no(); }
    this.mide(); addEventListener('resize', () => this.mide()); this.pon();
  },
  // sin WebGL queda el lienzo suavizado y teñido por CSS
  no() { this.ok = false; this.pon(); },
  mide() { const w = Math.min(this.lento ? 960 : 1920, Math.max(960, Math.round($('#stage').clientWidth * (devicePixelRatio || 1)))); this.c.width = w; this.c.height = Math.round(w * 9 / 16); },
  pon() { const v = OPT.pintura; $('#p').hidden = !(v && this.ok); document.body.classList.toggle('lienzo', !!v); document.body.classList.toggle('sinp', !!v && !this.ok); },
  paint() {
    if (!this.ok || !OPT.pintura) return; const gl = this.gl;
    try { gl.bindTexture(gl.TEXTURE_2D, this.src); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, $('#c')); } catch (e) { return this.no(); }
    gl.viewport(0, 0, this.c.width, this.c.height); gl.useProgram(this.b.p); const u = this.b.u; gl.uniform2f(u.r, 1 / (VW * DN), 1 / (VH * DN)); gl.uniform2f(u.z, 1440, 810); gl.uniform1f(u.t, G.t / 60 % 97); gl.uniform1f(u.k, 1); gl.drawArrays(gl.TRIANGLES, 0, 3);
  },
  // si el equipo no llega, baja la densidad del dibujo y rehace la sala
  ritmo(ms) {
    this.m = lerp(this.m ?? 16, Math.min(60, ms), .02); if (this.m < 25 || DN <= 2 || G.state !== 'play' || G.ui) { this.n = 0; return; } if (++this.n < 150) return;
    this.n = 0; this.m = 16; DN = DN > 3 ? 3 : 2; const c = $('#c'); c.width = VW * DN; c.height = VH * DN; recorta.clear(); for (const k in bgCache) delete bgCache[k]; G.tb = null; const R = G.room; G.cache = {}; if (R) { bakeRoom(R); G.cache[R.id] = R; }
  }
};
{ const d = G.draw; G.draw = function () { d.call(this); Pintura.paint(); }; }
