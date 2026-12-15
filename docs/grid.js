// docs/courses.js
var tours = [
  {
    name: "Alpine Blue",
    feature: "Marina \u2022 ridge climb \u2022 banked descent",
    accent: 577475,
    banks: 4.6,
    path: [[0, 0], [0, 44], [18, 83, 2], [64, 110, 7], [102, 93, 12], [125, 49, 19], [172, 42, 25], [197, 82, 31], [239, 102, 33], [280, 71, 28], [277, 16, 18], [234, -14, 15], [186, -19, 11], [154, -59, 6], [112, -90, 3], [56, -88], [10, -64], [0, -32]]
  },
  {
    name: "Copper Canyon",
    feature: "Rock arches \u2022 switchbacks \u2022 high viaduct",
    accent: 16735272,
    banks: 6.8,
    path: [[0, 0], [0, 51], [-27, 98, 6], [-11, 142, 11], [49, 151, 15], [81, 115, 21], [62, 67, 25], [88, 24, 30], [145, 33, 29], [166, 91, 24], [209, 119, 16], [258, 92, 10], [247, 43, 5], [201, 0, 3], [212, -58, 1], [160, -89, 3], [100, -49, 6], [51, -68, 4], [9, -58], [0, -28]]
  },
  {
    name: "Tidal Run",
    feature: "Surf \u2022 rainforest \u2022 ford shallower on the left",
    accent: 16752152,
    banks: 3.1,
    ford: 0.562,
    path: [[0, 0], [0, 56], [32, 86, 2], [78, 75, 7], [109, 112, 10], [160, 130, 9], [192, 104, 4], [183, 59, 2], [221, 29], [252, -8], [226, -53], [168, -56], [119, -86, 3], [87, -51, 6], [44, -52, 3], [6, -40], [0, -22]]
  },
  {
    name: "Sakura Heights",
    feature: "Lanterns \u2022 temple gates \u2022 blossom groves",
    accent: 15284595,
    banks: 5,
    path: [[0, 0], [0, 53], [39, 88, 5], [98, 83, 12], [141, 126, 18], [198, 142, 23], [227, 93, 25], [188, 57, 19], [126, 59, 14], [107, 19, 10], [154, -4, 7], [216, -13, 4], [242, -64, 2], [204, -99, 4], [126, -82, 7], [68, -104, 6], [12, -73, 1], [0, -33]]
  },
  {
    name: "Polar Pass",
    feature: "Ice spires \u2022 glacial hairpin \u2022 meltwater on the left",
    accent: 5802751,
    banks: 6,
    ford: 0.84,
    path: [[0, 0], [0, 48], [-29, 93, 8], [-11, 147, 16], [52, 165, 26], [113, 125, 34], [165, 155, 39], [226, 134, 35], [224, 78, 28], [171, 41, 23], [193, -10, 16], [153, -49, 10], [120, -13, 7], [92, 37, 3], [53, 18], [65, -37], [36, -77], [-1, -55], [0, -25]]
  }
];
var classics = [{ name: "Sunny", feature: "Meadows and windmills" }, { name: "Halloween", feature: "Storms, monsters and graveyards" }];
var SUMMIT = 7;
var summit = {
  name: "Summit Rush",
  feature: "Twin banked hairpins \u2022 94 m summit \u2022 boost jump",
  banks: 12.5,
  path: [
    [0, 0],
    [0, 42],
    [0, 68, 4],
    [0, 113, 23],
    [4, 146, 36],
    [18, 169, 44],
    [39, 176, 48],
    [60, 169, 51],
    [74, 151, 54],
    [78, 122, 59],
    [78, 99, 63],
    [86, 79, 65],
    [108, 70, 67],
    [130, 79, 69],
    [139, 100, 72],
    [140, 140, 81],
    [152, 171, 89],
    [179, 187, 94],
    [211, 183, 91],
    [239, 156, 83],
    [251, 121, 69],
    [252, 82, 52],
    [252, 59, 44],
    [252, 34, 41],
    [252, 4, 41],
    [252, -37, 40],
    [252, -78, 37],
    [251, -109, 30],
    [241, -135, 22],
    [215, -153, 13],
    [177, -154, 6],
    [146, -139, 0],
    [113, -112, -6],
    [82, -120, -12],
    [52, -144, -17],
    [19, -149, -18],
    [-11, -136, -15],
    [-21, -110, -9],
    [-11, -84, -3],
    [0, -56, 0],
    [0, -28]
  ]
};
var courses = tours.concat(classics, summit);
var tourIds = [...tours.keys(), SUMMIT];
var menuIds = [...tourIds, 5, 6];
var isClassic = (id) => id === 5 || id === 6;
var trackId = (track2, night2) => Number.isInteger(track2) && courses[track2] ? track2 : night2 ? 6 : 5;
var nick = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 12);
var features = [
  ["Driver", "Leo", "Pip", "Gigi", "Mochi", "Koa", "Blaze", "Luna", "Sky", "Rocket", "Otto", "Bramble", "Poppy", "Tusk", "Dune", "Ava", "Remy", "Kai", "Nova", "Arlo", "Zoe"],
  ["Body", "Sprint", "Rally", "Arrow"],
  ["Paint", "Chilli", "Ocean", "Mint", "Sun", "Orchid", "Rose", "Ice", "Midnight", "Gold", "Plasma"],
  ["Stripe", "Vanilla", "Carbon", "Cyan", "Lemon", "Cherry"],
  ["Wheels", "Six spoke", "Star", "Turbine"],
  ["Rims", "Chrome", "Ink", "Gold", "Neon"],
  ["Tyres", "Slick", "Whitewall", "Trail"],
  ["Wing", "Sport", "Double", "Low"],
  ["Lamps", "Warm", "Cool", "Pink"],
  ["Suit", "Navy", "Red", "Jade", "Pink", "Grape"],
  ["Scarf", "Scarlet", "Sky", "Gold", "Off"],
  ["Number", ...Array.from({ length: 10 }, (_, i) => String(i))]
];
var paint = [15935522, 1538543, 50075, 16755974, 8536566, 16726146, 15268095, 1647679, 16760114, 4325354];
var standard = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8];
var trimDesign = (d) => features.map((f, i) => Number.isInteger(d?.[i]) && d[i] >= 0 && d[i] < f.length - 1 ? d[i] : standard[i]);

// docs/render.js
import * as T from "./three.js";

// docs/round.js
import {
  BoxGeometry,
  Vector3
} from "./three.js";
var _tempNormal = new Vector3();
function getUv(faceDirVector, normal, uvAxis, projectionAxis, radius, sideLength) {
  const totArcLength = 2 * Math.PI * radius / 4;
  const centerLength = Math.max(sideLength - 2 * radius, 0);
  const halfArc = Math.PI / 4;
  _tempNormal.copy(normal);
  _tempNormal[projectionAxis] = 0;
  _tempNormal.normalize();
  const arcUvRatio = 0.5 * totArcLength / (totArcLength + centerLength);
  const arcAngleRatio = 1 - _tempNormal.angleTo(faceDirVector) / halfArc;
  if (Math.sign(_tempNormal[uvAxis]) === 1) {
    return arcAngleRatio * arcUvRatio;
  } else {
    const lenUv = centerLength / (totArcLength + centerLength);
    return lenUv + arcUvRatio + arcUvRatio * (1 - arcAngleRatio);
  }
}
var RoundedBoxGeometry = class extends BoxGeometry {
  constructor(width = 1, height = 1, depth = 1, segments = 2, radius = 0.1) {
    segments = segments * 2 + 1;
    radius = Math.min(width / 2, height / 2, depth / 2, radius);
    super(1, 1, 1, segments, segments, segments);
    if (segments === 1) return;
    const geometry2 = this.toNonIndexed();
    this.index = null;
    this.attributes.position = geometry2.attributes.position;
    this.attributes.normal = geometry2.attributes.normal;
    this.attributes.uv = geometry2.attributes.uv;
    const position = new Vector3();
    const normal = new Vector3();
    const box2 = new Vector3(width, height, depth).divideScalar(2).subScalar(radius);
    const positions = this.attributes.position.array;
    const normals = this.attributes.normal.array;
    const uvs = this.attributes.uv.array;
    const faceTris = positions.length / 6;
    const faceDirVector = new Vector3();
    const halfSegmentSize = 0.5 / segments;
    for (let i = 0, j = 0; i < positions.length; i += 3, j += 2) {
      position.fromArray(positions, i);
      normal.copy(position);
      normal.x -= Math.sign(normal.x) * halfSegmentSize;
      normal.y -= Math.sign(normal.y) * halfSegmentSize;
      normal.z -= Math.sign(normal.z) * halfSegmentSize;
      normal.normalize();
      positions[i + 0] = box2.x * Math.sign(position.x) + normal.x * radius;
      positions[i + 1] = box2.y * Math.sign(position.y) + normal.y * radius;
      positions[i + 2] = box2.z * Math.sign(position.z) + normal.z * radius;
      normals[i + 0] = normal.x;
      normals[i + 1] = normal.y;
      normals[i + 2] = normal.z;
      const side = Math.floor(i / faceTris);
      switch (side) {
        case 0:
          faceDirVector.set(1, 0, 0);
          uvs[j + 0] = getUv(faceDirVector, normal, "z", "y", radius, depth);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "y", "z", radius, height);
          break;
        case 1:
          faceDirVector.set(-1, 0, 0);
          uvs[j + 0] = 1 - getUv(faceDirVector, normal, "z", "y", radius, depth);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "y", "z", radius, height);
          break;
        case 2:
          faceDirVector.set(0, 1, 0);
          uvs[j + 0] = 1 - getUv(faceDirVector, normal, "x", "z", radius, width);
          uvs[j + 1] = getUv(faceDirVector, normal, "z", "x", radius, depth);
          break;
        case 3:
          faceDirVector.set(0, -1, 0);
          uvs[j + 0] = 1 - getUv(faceDirVector, normal, "x", "z", radius, width);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "z", "x", radius, depth);
          break;
        case 4:
          faceDirVector.set(0, 0, 1);
          uvs[j + 0] = 1 - getUv(faceDirVector, normal, "x", "y", radius, width);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "y", "x", radius, height);
          break;
        case 5:
          faceDirVector.set(0, 0, -1);
          uvs[j + 0] = getUv(faceDirVector, normal, "x", "y", radius, width);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "y", "x", radius, height);
          break;
      }
    }
  }
};

// docs/render.js
var V = (...p) => new T.Vector3(...p);
var PI = Math.PI;
var TAU = PI * 2;
var clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
function group(parent, x = 0, y = 0, z = 0) {
  const q2 = new T.Object3D();
  q2.position.set(x, y, z);
  if (parent) parent.add(q2);
  return q2;
}
function mesh(p, geo, color, x = 0, y = 0, z = 0, gloss = 0.02) {
  const q2 = group(p, x, y, z);
  q2.geo = geo;
  q2.color = color;
  q2.gloss = gloss;
  return q2;
}
var cache = /* @__PURE__ */ new Map();
function shape(k, fn) {
  if (!cache.has(k)) cache.set(k, fn());
  return cache.get(k);
}
function ball(p, c, x, y, z, w, h, d, g = 0.05, n = 16) {
  const q2 = mesh(p, shape("s" + n, () => new T.SphereGeometry(1, n, Math.max(5, n * 0.625 | 0))), c, x, y, z, g);
  q2.scale.set(w, h, d);
  return q2;
}
function box(p, c, x, y, z, w, h, d, r2 = 0, g = 0.05) {
  if (r2) return mesh(p, shape([w, h, d, r2].join(), () => new RoundedBoxGeometry(w, h, d, r2 > 0.05 ? 2 : 1, r2)), c, x, y, z, g);
  const q2 = mesh(p, shape("b", () => new T.BoxGeometry()), c, x, y, z, g);
  q2.scale.set(w, h, d);
  return q2;
}
function cyl(p, c, x, y, z, r2, h, rt = r2, n = 16, g = 0.03) {
  let q2 = mesh(p, shape("c" + [rt / r2, n], () => new T.CylinderGeometry(rt / r2, 1, 1, n)), c, x, y, z, g);
  q2.scale.set(r2, h, r2);
  return q2;
}
function ring(p, c, x, y, z, r2, t, g = 0.08, n = 32) {
  return mesh(p, shape("t" + [r2, t, n], () => new T.TorusGeometry(r2, t, 7, n)), c, x, y, z, g);
}
function rod(p, c, a, b, r2, g = 0.04, n = 10) {
  const d = V(...b).sub(V(...a)), mid = V(...a).addScaledVector(d, 0.5);
  const q2 = cyl(p, c, mid.x, mid.y, mid.z, r2, d.length(), r2, n, g);
  q2.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  return q2;
}
function faces(p, c, v, idx, g = -1) {
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(v.flat(), 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return mesh(p, geo, c, 0, 0, 0, g);
}
function quad(p, c, ...v) {
  return faces(p, c, v, [0, 1, 2, 0, 2, 3]);
}
function shade(p, x, y, z, w, d, opacity = 0.45, soft = 0.55) {
  const v = [[0, 0, 0]], a = [opacity], idx = [];
  for (let j = 0; j < 2; j++) for (let i = 0; i < 24; i++) {
    let r2 = j ? 1 : soft, t = i * TAU / 24;
    v.push([r2 * Math.cos(t), 0, r2 * Math.sin(t)]);
    a.push(j ? 0 : opacity);
    let k = i + 1, l = (i + 1) % 24 + 1;
    if (j) idx.push(k, k + 24, l, l, k + 24, l + 24);
    else idx.push(0, k, l);
  }
  let q2 = faces(p, 1053489, v, idx);
  q2.alpha = a;
  q2.position.set(x, y, z);
  q2.scale.set(w, 1, d);
  return q2;
}
function batch(p) {
  p.updateWorldMatrix(true, true);
  const inv = p.matrixWorld.clone().invert(), buf = [], tri = [], sh = [], bounds = new T.Box3(), point2 = V(), normal = V();
  p.traverse((q2) => {
    if (!q2.geo) return;
    const m = inv.clone().multiply(q2.matrixWorld), nm = new T.Matrix3().getNormalMatrix(m);
    let b = buf.length / 11, geo = q2.geo, ix = geo.index?.array, { position: pos, normal: n } = geo.attributes, c = q2.color;
    for (let i = 0; i < pos.count; i++) {
      point2.fromBufferAttribute(pos, i).applyMatrix4(m);
      bounds.expandByPoint(point2);
      normal.fromBufferAttribute(n, i).applyMatrix3(nm).normalize();
      const col = Array.isArray(c) ? c[i] : c;
      buf.push(point2.x, point2.y, point2.z, normal.x, normal.y, normal.z, col >> 16, col >> 8 & 255, col & 255, q2.gloss, q2.alpha ? q2.alpha[i] : 1);
    }
    let arr = q2.alpha ? sh : tri;
    for (let i = 0; i < (ix ? ix.length : pos.count); i++) arr.push(b + (ix ? ix[i] : i));
  });
  p.clear();
  p.data = { v: new Float32Array(buf), idx: new Uint32Array(tri), sh: new Uint32Array(sh), sphere: bounds.getBoundingSphere(new T.Sphere()) };
  return p;
}
function renderer(canvas, forceSoftware = false) {
  let gl = !forceSoftware && canvas.getContext("webgl2", { antialias: true, alpha: true, powerPreference: "high-performance" });
  const skies = [
    [[12, 108, 212], [53, 179, 255], [180, 239, 255], [242, 250, 228]],
    [[40, 91, 167], [216, 141, 117], [255, 210, 150], [255, 232, 174]],
    [[4, 116, 199], [30, 211, 254], [180, 249, 251], [210, 250, 255]],
    [[86, 64, 160], [217, 138, 201], [255, 204, 193], [254, 231, 189]],
    [[19, 32, 95], [40, 111, 177], [141, 224, 243], [214, 248, 255]],
    null,
    null,
    [[29, 98, 171], [80, 170, 219], [255, 202, 153], [230, 165, 146]]
  ];
  let sky = [[0, 153, 245], [66, 199, 255], [180, 239, 255], [242, 250, 228]];
  let gpu, ctx, pixels, depth, img, W2, H2;
  if (gl) {
    let shader = function(kind, src) {
      let s = gl.createShader(kind);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(pr, s);
    }, sample2 = function(x, y, step) {
      let i = Math.floor(x / step) * step, j = Math.floor(y / step) * step;
      let a = x / step - Math.floor(x / step), b = y / step - Math.floor(y / step);
      a = a * a * (3 - 2 * a);
      b = b * b * (3 - 2 * b);
      let get = (x2, y2) => grain[4 * ((y2 & 255) * 256 + (x2 & 255))];
      return ((1 - a) * get(i, j) + a * get(i + step, j)) * (1 - b) + b * ((1 - a) * get(i, j + step) + a * get(i + step, j + step));
    }, upload = function(data) {
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, data.v, gl.STATIC_DRAW);
      const combined = new Uint32Array(data.idx.length + data.sh.length);
      combined.set(data.idx);
      combined.set(data.sh, data.idx.length);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, combined, gl.STATIC_DRAW);
      for (let i = 0; i < 4; i++) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, i === 3 ? 2 : 3, gl.FLOAT, false, 44, i * 12);
      }
      cache2.set(data, vao);
      return vao;
    };
    const pr = gl.createProgram();
    shader(gl.VERTEX_SHADER, `#version 300 es
  layout(location=0) in vec3 xyz;
  layout(location=1) in vec3 norm;
  layout(location=2) in vec3 paint;
  layout(location=3) in vec2 surface;
  uniform mat4 model;
  uniform mat4 viewProj;
  uniform vec3 eye;
  uniform vec4 night;
  uniform vec4 beam;
  uniform vec3 hazeColour;
  uniform float mountain;
  uniform mat4 skyRays;
  out vec3 wp;
  out float road;
  out vec4 col;
  void main(){
    wp=vec3(0.);road=0.;
    if(surface.x < -1.5){
      gl_Position=vec4(xyz.xy,0.99999,1.0);col=vec4(paint/255.,1.);
      if(mountain>.5){
       wp=(skyRays*vec4(xyz.xy,1.,1.)).xyz;road=-1.;
      }
      return;
    }
    vec3 p=(model*vec4(xyz,1.)).xyz;
    gl_Position=viewProj*vec4(p,1.);
    float depth=gl_Position.w;
    vec3 rgb=paint;
    float spec=surface.x;
    wp=p;
    if(spec< -1.37)road=2.;
    else if(spec< -1.12)road=1.;
    if(spec>=0.){
      vec3 n=mat3(model)*norm;
      vec3 sunDir=vec3(.46,.81,-.36);
      float sun=max(0.,dot(n,sunDir));
      float l=.75+.16*n.y+.32*sun;
      float shine=0.,rim=0.;
      if(spec>.001&&depth<32.){
        vec3 e=normalize(eye-p);
        float facing=abs(dot(e,n));
        float refl=2.*sun*facing-dot(e,sunDir);
        float edge=max(0.,1.-facing);
        rim=edge*edge*(.4+max(0.,n.y))*(25.+spec*85.);
        shine=255.*spec*pow(clamp(refl,0.,1.),22.)+rim;
      }
      rgb=rgb*vec3(l,l+.015,.91+.11*n.y+.12*sun)+shine+vec3(0.,rim*.13,rim*.32+4.);
    }
    float fog=clamp((depth-20.)/210.,0.,1.);
    fog*=1.28-.38*fog;
    if(mountain>.5)fog=min(.92,1.-exp(-max(0.,depth-24.)*.0045));
    if(night.x>.5){
      wp=p;
      if(spec< -1.15)road=1.;
      if(spec>=0.){
        vec3 n=mat3(model)*norm;
        float edge=pow(1.-abs(clamp(dot(n,normalize(eye-p)),-1.,1.)),3.);
        rgb*=vec3(.77,.76,.96);
        rgb+=vec3(52.,115.,180.)*edge*max(0.,n.y+.25)*min(1.,spec*6.);
        rgb+=vec3(12.,17.,23.)*max(0.,n.y);
      }
      float mist=1.-exp(-max(0.,depth-6.)*.023);
      vec3 haze=mix(vec3(62.,83.,128.),vec3(40.,27.,80.),smoothstep(0.,14.,p.y));
      rgb=mix(rgb,haze,mist);
      rgb+=vec3(68.,109.,157.)*night.y*(.34+mist);
    }else rgb=mix(rgb,hazeColour,fog);
    col=vec4(clamp(rgb/255.,0.,1.),surface.y);
  }`);
    shader(gl.FRAGMENT_SHADER, `#version 300 es
  precision highp float;
  in vec4 col;
  out vec4 outColor;
  in vec3 wp;
  in float road;
  uniform vec3 eye;
  uniform vec4 night;
  uniform vec4 beam;
  uniform sampler2D grit;
  uniform float time;
  void main(){
    vec3 c=col.rgb;
    if(night.x>.5){
      vec2 delta=wp.xz-beam.xy;
      float ahead=dot(delta,beam.zw);
      float side=abs(dot(delta,vec2(beam.w,-beam.z)));
      float dist=length(eye-wp);
      float light=(1.-smoothstep(3.,24.,ahead))*smoothstep(1.,3.,ahead)
        *(1.-smoothstep(.3,.95+max(ahead,0.)*.35,abs(side-.91)));
      if(road>.5){
        vec2 uv=wp.xz;
        vec3 a=texture(grit,uv*.14).rgb;
        float b=texture(grit,uv*.041+a.gb*.022).g;
        float wet=smoothstep(.45,.78,b+a.g*.11);
        vec2 ref=gl_FragCoord.xy/night.zw;
        float f=1.-smoothstep(9.,63.,dist);
        float grain=a.r*.084+a.g*.067-.076;
        float trail=ref.x+.18*grain+.068*(a.b-.5);
        c+=f*(grain*.62+vec3(.066,.16,.22)*wet*(.37+.6*a.r)+
          vec3(.62,.22,.035)*pow(max(0.,1.-abs(abs(trail-.5)-.34)*7.),4.)*(.16+wet)*a.b+
          vec3(.23,.41,.64)*exp(-abs(trail-.54)*12.)*(.12+wet)*a.r);
        c+=light*vec3(.48,.44,.29)*(.45+wet*.38+grain);
      }else if(wp.y<3.&&col.a>.99){
        c+=light*vec3(.24,.17,.075)*max(0.,1.-wp.y/3.);
      }
    }
    else if(road<-.5){
      vec3 dir=normalize(wp);
      vec3 blue=mix(vec3(.30,.68,.90),vec3(.075,.285,.62),smoothstep(.15,.78,dir.y));
      vec3 peach=vec3(1.,.814,.652);
      float d=distance(dir,normalize(vec3(-.23,.26,-1.)));
      c=mix(peach,blue,smoothstep(-.033,.37,dir.y));
      float w=texture(grit,dir.xz/(.055+max(dir.y,.001))*.078+time*.0006).g;
      c=mix(c,vec3(1.,.956,.897),smoothstep(.545,.84,w)*smoothstep(.026,.28,dir.y)*.54);
      c+=vec3(.44,.25,.11)*exp(-5.7*d);
      c=mix(c,vec3(1.,.995,.86),1.-smoothstep(.060,.063,d));
    }
    else if(road>.5){
      float distanceFade=1.-smoothstep(13.,105.,length(wp-eye));
      vec2 uv=wp.xz;
      if(road>1.5){
        float wave=texture(grit,uv*vec2(.026,.115)+vec2(.016,.011)*time).g;
        float crest=texture(grit,uv*vec2(.019,.047)-.013*time).b;
        float glint=pow(smoothstep(.49,.85,wave*crest+.19),2.);
        c+=distanceFade*(vec3(.19,.32,.4)*(wave-.34)+glint*vec3(.8,1.,1.));
      }else{
        vec3 a=texture(grit,uv*.18).rgb;
        float flecks=(a.r-.5)*.082+(a.g-.5)*.084;
        c+=distanceFade*flecks;
      }
    }
    outColor=vec4(c,col.a);
  }`);
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(pr));
    gl.useProgram(pr);
    gl.enable(gl.DEPTH_TEST);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const grain = new Uint8Array(256 * 256 * 4);
    let seed3 = 791;
    const rnd = () => (seed3 = Math.imul(1664525, seed3) + 1013904223 >>> 0) / 4294967296;
    for (let i = 0; i < grain.length; i++) grain[i] = rnd() * 256;
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
      let k = (j * 256 + i) * 4;
      grain[k + 1] = 0.44 * sample2(i, j, 16) + 0.28 * sample2(i, j, 8) + 0.18 * sample2(i, j, 4) + 0.1 * sample2(i, j, 2);
      grain[k + 2] = 0.64 * sample2(i, j * 4, 8) + 0.36 * sample2(i, j * 4, 4);
    }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, grain);
    gl.generateMipmap(gl.TEXTURE_2D);
    const loc = (s) => gl.getUniformLocation(pr, s), nightU = loc("night"), beamU = loc("beam"), model = loc("model"), vp = loc("viewProj"), pos = loc("eye");
    const cache2 = /* @__PURE__ */ new WeakMap(), shaded = [];
    const skyData = { v: [], idx: [], sh: [] };
    for (const [i, y] of [1, 0.48, 0.04, -1].entries()) {
      for (let x of [-1, 1]) skyData.v.push(x, y, 0, 0, 0, 0, ...sky[i], -2, 1);
      if (i) {
        let a = 2 * i;
        skyData.idx.push(a - 2, a - 1, a, a - 1, a + 1, a);
      }
    }
    skyData.v = new Float32Array(skyData.v);
    let skyVAO = upload(skyData), lastSky;
    const mountainU = loc("mountain"), rayU = loc("skyRays");
    const hazeU = loc("hazeColour"), timeU = loc("time");
    gpu = (world2, eye) => {
      if (lastSky !== sky) {
        lastSky = sky;
        for (let i = 0; i < 8; i++) skyData.v.set(sky[i >> 1], 11 * i + 6);
        skyVAO = upload(skyData);
        gl.uniform3f(hazeU, ...sky[2]);
      }
      gl.uniform1f(mountainU, mountain2 ? 1 : 0);
      if (mountain2) gl.uniformMatrix4fv(rayU, false, rays.elements);
      gl.uniform1f(timeU, clock2);
      gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
      gl.uniformMatrix4fv(vp, false, cam.elements);
      gl.uniform3f(pos, eye.x, eye.y, eye.z);
      gl.uniform4f(nightU, night2 ? 1 : 0, flash2, W2, H2);
      gl.uniform4f(beamU, ...beam);
      if (!night2) {
        gl.bindVertexArray(skyVAO);
        gl.drawElements(gl.TRIANGLES, 18, gl.UNSIGNED_INT, 0);
      }
      shaded.length = 0;
      world2.traverseVisible((obj) => {
        const data = obj.data;
        if (!data || !inView(obj, eye)) return;
        gl.bindVertexArray(cache2.get(data) || upload(data));
        gl.uniformMatrix4fv(model, false, obj.matrixWorld.elements);
        gl.drawElements(gl.TRIANGLES, data.idx.length, gl.UNSIGNED_INT, 0);
        if (data.sh.length) shaded.push(obj);
      });
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      for (let obj of shaded) {
        gl.bindVertexArray(cache2.get(obj.data));
        gl.uniformMatrix4fv(model, false, obj.matrixWorld.elements);
        gl.drawElements(gl.TRIANGLES, obj.data.sh.length, gl.UNSIGNED_INT, obj.data.idx.length * 4);
      }
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    };
  } else ctx = canvas.getContext("2d", { alpha: true });
  function resize(w, h) {
    if (W2 === w && H2 === h) return;
    W2 = canvas.width = w;
    H2 = canvas.height = h;
    if (gpu) gl.viewport(0, 0, W2, H2);
    else {
      img = ctx.createImageData(W2, H2);
      pixels = new Uint32Array(img.data.buffer);
      depth = new Float32Array(W2 * H2);
    }
  }
  let out = new Float32Array(7 * 131072), indices = new Uint32Array(524288), shadows = new Uint32Array(65536);
  const space = new T.Matrix4(), cam = new T.Matrix4(), frustum = new T.Frustum(), sphere = new T.Sphere();
  function inView(obj, eye) {
    sphere.copy(obj.data.sphere).applyMatrix4(obj.matrixWorld);
    return frustum.intersectsSphere(sphere) && (!obj.range || sphere.center.distanceToSquared(eye) < obj.range * obj.range);
  }
  const rays = new T.Matrix4();
  let mountain2 = false, clock2 = 0, night2 = false, flash2 = 0, beam = [0, 0, 0, -1];
  function draw(scene2, camera2, options = {}) {
    clock2 = options.time || 0;
    sky = skies[options.track] || skies[0];
    night2 = !!options.night;
    flash2 = options.flash || 0;
    beam = options.beam || beam;
    scene2.updateMatrixWorld();
    camera2.updateMatrixWorld();
    cam.multiplyMatrices(camera2.projectionMatrix, camera2.matrixWorldInverse);
    frustum.setFromProjectionMatrix(cam);
    mountain2 = options.track === 7;
    if (mountain2 && gpu) rays.copy(camera2.matrixWorld).setPosition(0, 0, 0).multiply(camera2.projectionMatrixInverse);
    if (gpu) return gpu(scene2, camera2.position);
    let nv = 0, ni = 0, ns = 0;
    if (night2) pixels.fill(0);
    else for (let j = 0; j < 4; j++) {
      let y = [1, 0.48, 0.04, -1][j];
      for (let x of [-1, 1]) {
        out.set([x * 650, y * 650, 650, ...sky[j], 1], nv * 7);
        nv++;
      }
      let a = 2 * j;
      if (j) {
        indices.set([a - 2, a - 1, a, a - 1, a + 1, a], ni);
        ni += 6;
      }
    }
    let eye = camera2.position;
    scene2.traverseVisible((obj) => {
      const data = obj.data;
      if (!data) return;
      if (!inView(obj, eye)) return;
      const { v, idx, sh } = data, m = space.multiplyMatrices(cam, obj.matrixWorld).elements, wm = obj.matrixWorld.elements;
      if ((nv + v.length / 11 + 4) * 7 > out.length) {
        let tmp = new Float32Array(out.length * 2 + v.length);
        tmp.set(out);
        out = tmp;
      }
      if (ni + idx.length > indices.length) {
        let tmp = new Uint32Array(indices.length * 2 + idx.length);
        tmp.set(indices);
        indices = tmp;
      }
      if (ns + sh.length > shadows.length) {
        let tmp = new Uint32Array(shadows.length * 2 + sh.length);
        tmp.set(shadows);
        shadows = tmp;
      }
      for (let i = 0; i < idx.length; i++) indices[ni++] = nv + idx[i];
      for (let i = 0; i < sh.length; i++) shadows[ns++] = nv + sh[i];
      for (let i = 0; i < v.length; i += 11) {
        const x = v[i], y = v[i + 1], z = v[i + 2], k = nv++ * 7;
        out[k] = m[0] * x + m[4] * y + m[8] * z + m[12];
        out[k + 1] = m[1] * x + m[5] * y + m[9] * z + m[13];
        const d = out[k + 2] = m[3] * x + m[7] * y + m[11] * z + m[15];
        let r2 = v[i + 6], g = v[i + 7], b = v[i + 8], spec = v[i + 9];
        if (spec >= 0) {
          const u = v[i + 3], a = v[i + 4], w = v[i + 5], nx = wm[0] * u + wm[4] * a + wm[8] * w, ny = wm[1] * u + wm[5] * a + wm[9] * w, nz = wm[2] * u + wm[6] * a + wm[10] * w;
          const sun = Math.max(0, nx * 0.46 + ny * 0.81 - nz * 0.36), l = 0.75 + 0.16 * ny + 0.32 * sun;
          let shine = 0, rim2 = 0;
          if (spec > 1e-3 && d < 32) {
            const ex = eye.x - (wm[0] * x + wm[4] * y + wm[8] * z + wm[12]), ey = eye.y - (wm[1] * x + wm[5] * y + wm[9] * z + wm[13]), ez = eye.z - (wm[2] * x + wm[6] * y + wm[10] * z + wm[14]);
            const inv = 1 / Math.sqrt(ex * ex + ey * ey + ez * ez + 1e-5), facing = Math.abs((ex * nx + ey * ny + ez * nz) * inv);
            const refl = 2 * sun * facing - (ex * 0.46 + ey * 0.81 - ez * 0.36) * inv;
            const edge = Math.max(0, 1 - facing);
            rim2 = edge * edge * (0.4 + Math.max(0, ny)) * (25 + spec * 85);
            shine = 255 * spec * (refl > 0.72 ? Math.pow(Math.min(1, refl), 22) : 0) + rim2;
          }
          r2 = r2 * l + shine;
          g = g * (l + 0.015) + shine + rim2 * 0.13;
          b = b * (0.91 + 0.11 * ny + 0.12 * sun) + shine + rim2 * 0.32 + 4;
        }
        if (night2) {
          let height = wm[1] * x + wm[5] * y + wm[9] * z + wm[13];
          if (spec >= 0) {
            r2 *= 0.79;
            g *= 0.79;
            b *= 0.98;
          }
          if (spec < -1.15) {
            let dx = wm[0] * x + wm[4] * y + wm[8] * z + wm[12] - beam[0], dz = wm[2] * x + wm[6] * y + wm[10] * z + wm[14] - beam[1];
            let along2 = dx * beam[2] + dz * beam[3], side = Math.abs(dx * beam[3] - dz * beam[2]);
            let lit = clamp((along2 - 1) / 2) * clamp((24 - along2) / 18) * clamp(1.3 - Math.abs(side - 1) / (0.95 + Math.max(along2, 0) * 0.35));
            let grit = 10 * Math.sin(dx * 133 + dz * 828);
            r2 += lit * 83 + grit;
            g += lit * 81 + grit;
            b += lit * 61 + grit;
          }
          let mist = 1 - Math.exp(-Math.max(0, d - 6) * 0.023), fall = clamp(height / 14);
          r2 += (62 - 22 * fall - r2) * mist + flash2 * 68 * (0.34 + mist);
          g += (83 - 56 * fall - g) * mist + flash2 * 109 * (0.34 + mist);
          b += (128 - 48 * fall - b) * mist + flash2 * 157 * (0.34 + mist);
        }
        let fog = night2 ? 0 : clamp((d - 20) / 210);
        fog *= 1.28 - 0.38 * fog;
        if (mountain2) fog = Math.min(0.92, 1 - Math.exp(-Math.max(0, d - 24) * 45e-4));
        out[k + 3] = clamp(r2 + (sky[2][0] - r2) * fog, 0, 255);
        out[k + 4] = clamp(g + (sky[2][1] - g) * fog, 0, 255);
        out[k + 5] = clamp(b + (sky[2][2] - b) * fog, 0, 255);
        out[k + 6] = v[i + 10];
      }
    });
    {
      depth.fill(0);
      soft(nv, indices, ni, shadows, ns);
      ctx.putImageData(img, 0, 0);
    }
  }
  function soft(nv, idx, ni, sh, ns) {
    const v = out;
    function project(k2) {
      let iz = 1 / v[k2 + 2];
      v[k2] = (1 + v[k2] * iz) * W2 * 0.5;
      v[k2 + 1] = (1 - v[k2 + 1] * iz) * H2 * 0.5;
      v[k2 + 2] = iz;
    }
    for (let i = 0; i < nv * 7; i += 7) if (v[i + 2] >= 0.05) project(i);
    else v[i + 2] -= 1;
    function intersect(i, j, k2) {
      const iz = v[i + 2], z = 1 / iz, t = (0.05 - z) / (v[j + 2] + 1 - z);
      v[k2] = (v[i] / W2 * 2 - 1) * z * (1 - t) + v[j] * t;
      v[k2 + 1] = (1 - v[i + 1] / H2 * 2) * z * (1 - t) + v[j + 1] * t;
      v[k2 + 2] = 0.05;
      for (let l = 3; l < 7; l++) v[k2 + l] = v[i + l] * (1 - t) + v[j + l] * t;
      project(k2);
      return k2;
    }
    function triangle(a, b, c, blend) {
      if (v[b + 1] < v[a + 1]) {
        let t = a;
        a = b;
        b = t;
      }
      if (v[c + 1] < v[a + 1]) {
        let t = a;
        a = c;
        c = t;
      }
      if (v[c + 1] < v[b + 1]) {
        let t = b;
        b = c;
        c = t;
      }
      const x = v[a], y = v[a + 1], dx = v[c] - x, dy = v[c + 1] - y, bx = v[b] - x, by = v[b + 1] - y;
      const first2 = Math.max(0, Math.ceil(y - 0.5)), last2 = Math.min(H2, Math.ceil(v[c + 1] - 0.5));
      if (first2 >= last2 || Math.max(x, v[b], v[c]) < 0 || Math.min(x, v[b], v[c]) >= W2) return;
      const det = bx * dy - by * dx;
      if (Math.abs(det) < 1e-4) return;
      const X = dy / det, Y = -by / det, U = -dx / det, L = bx / det;
      const dz = v[b + 2] - v[a + 2], ez = v[c + 2] - v[a + 2], dr = v[b + 3] - v[a + 3], er = v[c + 3] - v[a + 3], dg = v[b + 4] - v[a + 4], eg = v[c + 4] - v[a + 4], db = v[b + 5] - v[a + 5], eb = v[c + 5] - v[a + 5], da = v[b + 6] - v[a + 6], ea = v[c + 6] - v[a + 6];
      const iz = dz * X + ez * Y, ir = dr * X + er * Y, ig = dg * X + eg * Y, ib = db * X + eb * Y, ia = da * X + ea * Y;
      for (let row2 = first2; row2 < last2; row2++) {
        let h = row2 + 0.5 - y, x0 = x + h * dx / dy, x1 = h < by ? x + h * bx / by : v[b] + (h - by) * (dx - bx) / (dy - by);
        let start = Math.max(0, Math.ceil(Math.min(x0, x1) - 0.5)), end = Math.min(W2, Math.ceil(Math.max(x0, x1) - 0.5));
        if (end <= start) continue;
        const f = (start + 0.5 - x) * X + h * U, s = (start + 0.5 - x) * Y + h * L;
        let z = v[a + 2] + dz * f + ez * s, r2 = v[a + 3] + dr * f + er * s, g = v[a + 4] + dg * f + eg * s, bl = v[a + 5] + db * f + eb * s, alpha = v[a + 6] + da * f + ea * s;
        let i = row2 * W2 + start, stop = row2 * W2 + end;
        if (blend) {
          for (; i < stop; i++, z += iz, alpha += ia) if (z > depth[i]) {
            const col = pixels[i], m = 1 - alpha;
            pixels[i] = 4278190080 | (col & 255) * m + 16 * alpha | (col >> 8 & 255) * m + 19 * alpha << 8 | (col >> 16 & 255) * m + 49 * alpha << 16;
          }
        } else for (; i < stop; i++, z += iz, r2 += ir, g += ig, bl += ib) if (z > depth[i]) {
          depth[i] = z;
          pixels[i] = 4278190080 | r2 | g << 8 | bl << 16;
        }
      }
    }
    const k = nv * 7;
    for (let pass = 0; pass < 2; pass++) {
      let arr = pass ? sh : idx, N = pass ? ns : ni;
      for (let i = 0; i < N; i += 3) {
        let a = arr[i] * 7, b = arr[i + 1] * 7, c = arr[i + 2] * 7;
        let mask = (v[a + 2] > 0 ? 1 : 0) | (v[b + 2] > 0 ? 2 : 0) | (v[c + 2] > 0 ? 4 : 0);
        if (mask === 7) {
          triangle(a, b, c, pass);
          continue;
        }
        if (!mask) continue;
        if (mask === 2 || mask === 5) {
          let t = b;
          b = a;
          a = t;
        }
        if (mask === 4 || mask === 3) {
          let t = c;
          c = a;
          a = t;
        }
        if (v[a + 2] > 0) triangle(a, intersect(a, b, k), intersect(a, c, k + 7), pass);
        else {
          intersect(b, a, k);
          intersect(c, a, k + 7);
          triangle(k, b, c, pass);
          triangle(k, c, k + 7, pass);
        }
      }
    }
  }
  return { draw, resize, hardware: !!gpu };
}

// docs/haunts.js
var beats = [[38, "bones", 1], [94, "wolf", -1], [194, "zombie", 1], [241, "vampire", -1], [305, "ogre", 1], [367, "wolf", 1], [466, "bones", -1], [492, "guardian", 1], [525, "vampire", 1], [585, "zombie", -1], [628, "wolf", -1], [725, "ogre", -1], [782, "vampire", 1], [837, "bones", 1], [894, "wolf", 1]];
var kinds = {
  bones: ["Skeleton", 2.58, 0.9],
  wolf: ["Werewolf", 2.84, 1.04],
  zombie: ["Zombie", 2.66, 0.96],
  ogre: ["Ogre", 3.16, 1.14],
  vampire: ["Vampire", 2.71, 1],
  guardian: ["Guardian", 3.43, 1.17]
};
var attacks = beats.map(([s, kind, side]) => {
  const [label, radius, force] = kinds[kind];
  return { s, kind, side, label, radius, force, gate: s + (kind === "wolf" ? 33 : 0), x: side * (kind === "wolf" ? 1.91 : kind === "guardian" ? 2.51 : 2.05) };
});
function lunge(d, runner, side) {
  const u = clamp((d + 25) / (runner ? 69 : 29));
  const reach = runner ? Math.sin(u * PI) ** 2 : clamp((d + 23) / 15) * clamp((6 - d) / 5);
  const lead = runner ? 2.1 + 8.7 * Math.sin(PI * u) - 8 * clamp((u - 0.61) * 3.21) : -d;
  const x = side * (runner ? 6.71 - 4.8 * clamp(u * 2.4) * clamp((1 - u) * 6.3) : 7.29 - 5.24 * reach);
  return { lead, u, x, reach };
}
function threat(s, range) {
  for (const attack of attacks) {
    const d = attack.gate - s;
    if (d >= 0 && d <= range) return attack;
  }
}
function monsterStrike(q2, level2) {
  const attack = threat(q2.s, 1.95);
  if (!attack || q2.struck === attack.gate) return;
  q2.struck = attack.gate;
  const { x, side, radius, force, label, kind } = attack;
  const pan = clamp((x - q2.x) * 0.24, -0.94, 0.94), offset = q2.x - x, near = Math.abs(offset);
  if (near > radius) return { sound: ["boost", pan, 0.24, 1.18], dodged: true, near: near < radius + 0.82 };
  const direct = clamp(1 - near / radius);
  const strength = (0.7 + 0.3 * direct) * force;
  const dir = Math.abs(offset) < 0.4 ? -side : Math.sign(offset);
  const loss = clamp([0.31, 0.46, 0.56][level2] * strength, 0.17, 0.61);
  const before = q2.speed;
  q2.speed *= 1 - loss;
  q2.boost = 0;
  q2.drag = [0.47, 0.68, 0.89][level2] * strength;
  q2.bounce = [0.22, 0.275, 0.32][level2] * strength;
  q2.side = dir * (3.85 + level2 * 0.57 + strength * 1.33);
  q2.yaw = clamp(q2.yaw * 0.34 + dir * (0.12 + strength * 0.12), -0.5, 0.5);
  q2.hit = 0.36;
  q2.jolt = dir * strength;
  q2.shock = 0.35;
  return { sound: ["snarl", pan, 0.94, kind === "wolf" ? 0.72 : 0.94], label, loss: Math.round((before - q2.speed) * 2.237), dir };
}

// docs/track.js
var day = new T.CatmullRomCurve3([[0, 0], [0, -38], [19, -76], [57, -89], [96, -73], [135, -69], [173, -85], [210, -75], [228, -40], [215, 0], [169, 15], [137, 51], [91, 79], [42, 81], [7, 57], [0, 29]].map(([x, z]) => V(x, 0, z)), true);
var dark = new T.CatmullRomCurve3([[0, 0], [0, -52], [-26, -104], [10, -143], [57, -115], [77, -64], [113, -45], [153, -74], [158, -132], [203, -147], [246, -104], [226, -55], [191, -15], [207, 33], [174, 76], [122, 58], [91, 39], [60, 52], [27, 66], [3, 50], [0, 26]].map(([x, z]) => V(x, 0, z)), true);
var curves = courses.map(({ path: path3 }, id) => path3 ? new T.CatmullRomCurve3(path3.map(([x, n, h = 0]) => V(x, h, -n)), true) : id === 5 ? day : dark);
var length;
var current;
var wrap = (s) => (s % length + length) % length;
var count = 2048;
var paths = /* @__PURE__ */ new Map();
var path;
var turns;
var banks;
var slopes;
var lip;
function altitude(s) {
  const u = wrap(s) / length * count, i = Math.floor(u);
  return path[i % count].y * (1 - u + i) + path[(i + 1) % count].y * (u - i);
}
function grade(s) {
  return sample(s, slopes);
}
function banking(s) {
  return sample(s, banks);
}
function chooseTrack(id) {
  current = typeof id === "boolean" ? id ? 6 : 5 : id;
  const curve = curves[current];
  curve.arcLengthDivisions = 2e3;
  length = curve.getLength();
  if (!paths.has(curve)) {
    path = Array.from({ length: count }, (_, i) => curve.getPointAt(i / count));
    lip = Infinity;
    if (current === SUMMIT) {
      const launch2 = path.findIndex((p) => Math.abs(p.x - 252) < 1 && Math.abs(p.z + 4) < 0.45);
      if (launch2 < 0) throw new Error("Ramp station missing");
      lip = launch2 * length / count;
      for (let i = -36; i <= 36; i++) {
        const d = i * length / count;
        const u = clamp(1 - Math.abs(d) / 15);
        path[launch2 + i].y += 2.8 * (d <= 0 ? u * u : u * u * (3 - 2 * u));
      }
    }
    const tangents = path.map((_, i) => point(length * i / count + 1).sub(point(length * i / count - 1)).normalize());
    slopes = tangents.map((p) => p.y);
    const step = Math.round(3 * count / length);
    turns = tangents.map((_, i) => {
      const a = tangents[(i + count - step) % count], b = tangents[(i + step) % count];
      return (a.x * b.z - a.z * b.x) * count / (2 * step * length);
    });
    banks = turns.map((_, i) => {
      const d = Math.min(i, count - i) * length / count;
      const roll = (turns[i] + turns[(i + 16) % count] + turns[(i + count - 16) % count]) / 3;
      if (current === SUMMIT) {
        const bowl2 = path[i].z < -65 && path[i].x < 145;
        const maxAngle = bowl2 ? 0.52 : 0.32;
        return -clamp(roll * (bowl2 ? 15.8 : 9), -maxAngle, maxAngle) * clamp((d - 43) / 24);
      }
      return -clamp(roll * (courses[current]?.banks || 0), -0.245, 0.245) * clamp((d - 32) / 21) * (1 - clamp((27 - fordDistance(i / count * length)) / 12));
    });
    paths.set(curve, { path, turns, banks, slopes, lip });
  } else ({ path, turns, banks, slopes, lip } = paths.get(curve));
}
function fordDistance(s) {
  return Math.abs(s - (courses[current]?.ford ?? -1) * length);
}
function depthAt(s, x) {
  const wet = clamp((12 - fordDistance(s)) / 4);
  return wet * (0.56 + (current === 4 ? -x : x) * 0.056);
}
chooseTrack(false);
function point(s) {
  let u = wrap(s) / length * count, i = Math.floor(u);
  return path[i % count].clone().lerp(path[(i + 1) % count], u - i);
}
function sample(s, a) {
  let u = wrap(s) / length * count, i = Math.floor(u);
  return a[i % count] * (1 - u + i) + a[(i + 1) % count] * (u - i);
}
function bend(s) {
  return sample(s, turns);
}
function frame(s) {
  const pos = point(s), dir = point(s + 1).sub(point(s - 1)).normalize(), bank = sample(s, banks);
  const right = V(-dir.z, 0, dir.x).normalize().applyAxisAngle(dir, -bank), up = right.clone().cross(dir);
  return { pos, dir, right, up, bank, pitch: Math.asin(dir.y), yaw: Math.atan2(-dir.x, -dir.z), at: (x, h = 0) => pos.clone().addScaledVector(right, x).addScaledVector(up, h) };
}
function pose(obj, f, x, height, yaw = 0, roll = 0) {
  obj.position.copy(f.at(x, height));
  obj.rotation.set(f.pitch, f.yaw, f.bank, "YXZ");
  obj.rotateY(-yaw);
  obj.rotateZ(roll);
}
var scarlet = 16199996;
var white = 16775657;
var navy = 1451855;
var gold = 16760088;
var teal = 572600;
var seed = 43242;
var rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
var pick = (arr) => arr[Math.floor(rand() * arr.length)];
function along(p, s, x = 0, y = 0) {
  const f = frame(s), q2 = group(p, ...f.at(x, y).toArray());
  q2.rotation.set(f.pitch, f.yaw, f.bank, "YXZ");
  return q2;
}
function d2(x, z) {
  let best = 1e8;
  for (let i = 0; i < count; i += 8) best = Math.min(best, (path[i].x - x) ** 2 + (path[i].z - z) ** 2);
  return best;
}
function course(scene2) {
  const N = 2 * Math.round(length / 3.6), size2 = length / N;
  let g;
  for (let i = 0; i < N; i++) {
    let band = function(x, dx, h, h2, c) {
      quad(g, c, a.at(x, h).toArray(), a.at(dx, h2).toArray(), b.at(dx, h2).toArray(), b.at(x, h).toArray());
    };
    if (i % 16 === 0) g = group(scene2);
    const a = frame(i * size2), b = frame((i + 1) * size2);
    band(-6, 6, 0, 0, 6645626);
    for (let s of [-1, 1]) {
      band(5.56 * s, 5.75 * s, 9e-3, 9e-3, white);
      band(5.75 * s, 6 * s, 9e-3, 9e-3, 4672352);
      const col = i % 2 === 0 ? scarlet : white;
      band(6 * s, 6.59 * s, 0, 0.085, col);
      band(6.59 * s, 6.75 * s, 0.085, 0, i % 2 ? 13158079 : 12129080);
      band(6.75 * s, 8.4 * s, 0, 0, i % 6 < 3 ? 10082627 : 9425210);
      band(8.15 * s, 8.22 * s, 2e-3, 2e-3, 6589495);
      band(8.2 * s, 8.2 * s, -0.02, 0.145, 4019316);
      band(8.2 * s, 8.2 * s, 0.145, 0.648, i % 8 < 4 ? 16073029 : 15922414);
      band(8.2 * s, 8.2 * s, 0.646, 0.755, i % 8 < 4 ? 16738660 : 16777215);
      band(8.2 * s, 8.62 * s, 0.755, 0.755, i % 8 < 4 ? 16745330 : 16777215);
      band(8.62 * s, 8.62 * s, 0, 0.755, i % 8 < 4 ? 13183553 : 13557473);
      if (i % 4 === 0) box(along(g, i * size2, s * 8.183), navy, 0, 0.39, 0, 0.04, 0.72, 0.08);
      if (i % 3 === 0) {
        let y = along(g, i * size2, s * 5.14, 0.012);
        box(y, 14213087, 0, 0, 0, 0.16, 6e-3, 1.56, 0, -1);
      }
    }
    if (i % 16 === 15 || i === N - 1) batch(g);
  }
  let base = group(scene2);
  for (let x = -160; x < 390; x += 20) for (let z = -235; z < 235; z += 20)
    quad(base, 8965440, [x, -0.04, z], [x + 20, -0.04, z], [x + 20, -0.04, z + 20], [x, -0.04, z + 20]);
  batch(base);
  gantry(scene2);
}
function gantry(scene2) {
  let start = along(scene2, 14);
  for (let i = 0; i < 20; i++) for (let j = 0; j < 3; j++) box(start, (i + j) % 2 ? white : 2106688, -5.51 + i * 0.58, 0.016, (j - 1) * 0.58, 0.582, 8e-3, 0.582, 0, -1);
  for (let s of [-1, 1]) {
    box(start, navy, 7.38 * s, 3, 0, 0.75, 6, 1.03);
    box(start, scarlet, 7.38 * s, 2.1, 0, 0.81, 3.93, 1.08);
    for (let i = 0; i < 3; i++) box(start, white, s * 7.38, 1.12 + i * 0.4, 0, 0.83, 0.17, 1.11);
    rod(start, navy, [s * 7.38, 3.77, 0], [s * 5.11, 5.87, 0], 0.24);
    ball(start, gold, s * 7.38, 6.63, 0, 0.3, 0.3, 0.3, 0.15);
  }
  box(start, navy, 0, 5.834, 0, 15.7, 1.56, 1.17, 0.18);
  box(start, scarlet, 0, 6.588, 0, 15.5, 0.127, 1.2, 0.051);
  for (let side of [-1, 1]) {
    const face = group(start);
    if (side < 0) face.rotation.y = PI;
    for (let s of [-1, 1]) for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) {
      box(face, (i + j) % 2 ? white : navy, (3.81 + i * 0.457) * s, 5.86 + (j - 1) * 0.417, 0.597, 0.46, 0.42, 0.04, 0, -1);
    }
    const letters = { N: [[0, 0, 0, 1], [0, 1, 0.64, 0], [0.64, 0, 0.64, 1]], E: [[0, 0, 0, 1], [0, 0, 0.61, 0], [0, 0.5, 0.46, 0.5], [0, 1, 0.61, 1]], D: [[0, 0, 0, 1], [0, 1, 0.43, 1], [0.43, 1, 0.66, 0.76], [0.66, 0.76, 0.66, 0.24], [0.66, 0.24, 0.43, 0], [0.43, 0, 0, 0]], "'": [[0.1, 1, 0.03, 0.74]], S: [[0.6, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 0.6, 0.5], [0.6, 0.5, 0.6, 0], [0.6, 0, 0, 0]], C: [[0.64, 1, 0, 1], [0, 1, 0, 0], [0, 0, 0.64, 0]], A: [[0, 0, 0.31, 1], [0.31, 1, 0.62, 0], [0.1, 0.34, 0.52, 0.34]], R: [[0, 0, 0, 1], [0, 1, 0.6, 1], [0.6, 1, 0.6, 0.51], [0.6, 0.51, 0, 0.51], [0.28, 0.51, 0.64, 0]] };
    let x = -3.36;
    for (let ch of "NED'S CAR") {
      for (let [a, b, c, d] of letters[ch] || []) {
        let w = Math.hypot(c - a, d - b);
        box(face, x < 0.5 ? white : gold, x + (a + c) / 2, 5.35 + (b + d) / 2, 0.62, w + 0.148, 0.18, 0.081, 0, -1).rotation.z = Math.atan2(d - b, c - a);
      }
      x += ch === "'" ? 0.29 : ch === " " ? 0.31 : 0.899;
    }
  }
  batch(start);
  for (let s = 28; s < length; s += 10) {
    let turn = bend(s);
    if (Math.abs(turn) < 0.016) continue;
    let sign = Math.sign(turn), q2 = along(scene2, s, -sign * 8.58);
    q2.rotateY(sign * 0.99);
    box(q2, navy, 0, 1.42, 0, 2.82, 1.34, 0.149, 0.052);
    for (let k of [-1, 1]) {
      box(q2, navy, k * 0.94, 0.78, 0, 0.1, 1.54, 0.12);
      for (let t of [-1, 1]) box(q2, gold, k * 0.64, t * 0.245 + 1.42, 0.09, 0.72, 0.241, 0.023, 0, -1).rotation.z = -t * sign * 0.742;
    }
    batch(q2);
  }
}
function pine(g, x, z, h) {
  let q2 = group(g, x, 0, z), col = pick([[555363, 695655, 3390050], [1668176, 3253076, 9095990], [615768, 1083748, 1092732]]);
  cyl(q2, 7685688, 0, 0.16 * h, 0, h * 0.047, h * 0.32, h * 0.04, 7, 0);
  for (let j = 0; j < 3; j++) cyl(q2, col[j], 0, (0.415 + j * 0.18) * h, 0, (0.24 - 0.036 * j) * h, (0.46 - 5e-3 * j) * h, 0.01 * h, 9, 0);
  shade(q2, 0, 2e-3, 0, h * 0.345, h * 0.27, 0.28);
}
function broad(g, x, z, h) {
  let q2 = group(g, x, 0, z);
  cyl(q2, 8865324, 0, 0.32 * h, 0, h * 0.064, 0.64 * h, 0.04 * h, 8, 0);
  let pal = pick([[2527044, 6339377, 10015269], [1155954, 5160776, 10279475], [16741171, 16752915, 16762900]]);
  for (let i = 0; i < 4; i++) ball(q2, pal[i === 3 ? 2 : i % 2], Math.sin(i * 2.1) * 0.205 * h, (i === 3 ? 0.793 : 0.603) * h, Math.cos(i * 2.1) * 0.162 * h, 0.263 * h, 0.268 * h, 0.255 * h, 0, 9);
  shade(q2, -0.3, 3e-3, 0.18, h * 0.51, h * 0.47, 0.33);
}
function balloon(g, x, y, z, size2, c) {
  let q2 = group(g, x, y, z);
  const levels = [[0, 0.165], [0.22, 0.23], [0.62, 0.57], [1.03, 0.77], [1.39, 0.795], [1.69, 0.662], [1.92, 0.394], [2, 0]];
  for (let j = 0; j < 16; j++) {
    let a = j * TAU / 16, b = (j + 1) * TAU / 16;
    let v = [], idx = [];
    for (let i = 0; i < levels.length; i++) {
      let [h, r2] = levels[i];
      v.push([r2 * Math.sin(a), h, r2 * Math.cos(a)], [r2 * Math.sin(b), h, r2 * Math.cos(b)]);
      let k = 2 * i;
      if (i) idx.push(k - 2, k - 1, k, k, k - 1, k + 1);
    }
    faces(q2, j % 2 ? c : white, v, idx, 0.01);
  }
  cyl(q2, gold, 0, 0.202, 0, 0.19, 0.134, 0.268, 16);
  for (let i of [-1, 1]) rod(q2, navy, [i * 0.145, 0.104, 0], [i * 0.09, -0.359, 0], 0.012, 0, 5);
  box(q2, 10376756, 0, -0.409, 0, 0.295, 0.209, 0.275);
  box(q2, 14518583, 0, -0.32, 0, 0.316, 0.061, 0.298);
  q2.scale.setScalar(size2);
}
function mountain(g, x, z, h, w) {
  let q2 = group(g, x, 0, z), n = 12, rings = [[], [], [], []];
  for (let i = 0; i < n; i++) {
    let a = i * TAU / n, r2 = w * (0.8 + 0.22 * rand()), y = 0.51 + rand() * 0.27;
    for (let k = 0; k < 4; k++) {
      let f = [0, y, 0.92 + rand() * 0.062, 1][k], rad = r2 * (1.1 - f);
      rings[k].push([Math.sin(a) * rad + h * 0.16 * f, h * f, Math.cos(a) * rad]);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
    let l = (i + 1) % n;
    quad(q2, j ? i % 3 === 0 ? 13888511 : white : pick([5472196, 3374011, 7120102, 5606343]), rings[j][i], rings[j][l], rings[j + 1][l], rings[j + 1][i]);
  }
  cyl(q2, white, h * 0.16, h, 0, w * 0.114, 0.045, w * 0.114, 12);
}
function pennants(scene2, s) {
  let q2 = along(scene2, s);
  for (let i of [-1, 1]) {
    cyl(q2, navy, 8.68 * i, 3.52, 0, 0.066, 7.05, 0.05, 8);
    ball(q2, gold, 8.68 * i, 7.08, 0, 0.13, 0.13, 0.13);
  }
  let height = (x) => 5.79 + 0.015 * x * x;
  for (let j = 0; j < 24; j++) {
    let x = -8.68 + j * 17.36 / 24, a = x + 17.36 / 24, y = height(x);
    rod(q2, navy, [x, y, 0], [a, height(a), 0], 0.018, 0, 5);
    faces(q2, [scarlet, gold, white, teal][j % 4], [[x + 0.036, y, 0], [a - 0.036, height(a), 0], [x + 0.362, y - 0.897, -0.069]], [0, 1, 2]);
  }
  batch(q2);
}
function flag(scene2, s, side, c) {
  let q2 = along(scene2, s, side * 9.53);
  q2.rotation.y += side * 0.61;
  cyl(q2, navy, 0, 2.378, 0, 0.049, 4.756, 0.036, 8);
  for (let j = 0; j < 5; j++) {
    let x = j * 0.291;
    quad(q2, c, [x, 1.52, 0.071 * Math.sin(j)], [x + 0.294, 1.52, 0.071 * Math.sin(j + 1)], [x + 0.294, 4.62, 0.071 * Math.sin(j + 1)], [x, 4.62, 0.071 * Math.sin(j)]);
  }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2 === 0) box(q2, white, 0.184 + i * 0.363, 1.705 + j * 0.363, 0, 0.364, 0.364, 0.16, 0, -1);
  for (let i of [-1, 1]) box(q2, white, 0.726 + 0.171 * i, 3.348, 0.026, 0.566, 0.203, 0.147, 0, -1).rotation.z = -i * 0.77;
  batch(q2);
}
function windmill(scene2, x, z, angle) {
  let q2 = group(scene2, x, 0, z);
  q2.rotation.y = angle;
  cyl(q2, white, 0, 4, 0, 2.72, 8, 1.72, 16);
  cyl(q2, scarlet, 0, 9.18, 0, 2.31, 2.84, 0.15, 16);
  for (let i = 0; i < 8; i++) {
    let u = group(q2);
    u.rotation.y = TAU * i / 8;
    box(u, navy, 0, 4, 2.147, 0.64, 1.31, 0.23);
  }
  shade(q2, 0, 2e-3, 0, 4, 4, 0.33);
  batch(q2);
  const hub = group(q2, 0, 7.557, 2.62);
  for (let i = 0; i < 4; i++) {
    let u = group(hub);
    u.rotation.z = i * PI / 2;
    box(u, 7357489, 0, 2.84, 0, 0.197, 5.68, 0.15);
    box(u, white, 0.525, 3.666, 0, 1.046, 4, 0.116);
    box(u, scarlet, 0.525, 5.49, 0, 1.059, 0.37, 0.145);
  }
  ball(hub, gold, 0, 0, 0, 0.59, 0.59, 0.49);
  batch(hub);
  return hub;
}
function buildTrack(scene2) {
  course(scene2);
  for (let i = 0; i < 24; i++) {
    let a = i * TAU / 24, g = group(scene2), x = Math.cos(a), z = Math.sin(a);
    let r2 = 230 + rand() * 36;
    mountain(g, 104 + x * r2, z * r2, 29 + rand() * 41, 42 + rand() * 41);
    for (let j = 0; j < 3; j++) {
      let d = 182 + rand() * 26;
      ball(g, pick([4633971, 5619008, 2138986]), 110 + x * d + rand() * 7, -5, z * d + rand() * 8, 34, 13 + rand() * 18, 38, 0, 14);
    }
    batch(g);
    let sky = group(scene2, 108 + x * 174, 20 + rand() * 25, z * 174);
    sky.rotation.y = -a + PI / 2;
    for (let j = -2; j <= 2; j++) ball(sky, 16777215, j * 7, j === 0 ? 4 : 0, rand() * 2, 7 + rand() * 7, 4 + rand() * 9, 9, -1, 14);
    batch(sky);
  }
  for (let [x, y, z, r2, c] of [[53, 10, 58, 3.26, scarlet], [73, 13, 39, 4.64, gold], [-39, 14, -63, 5, scarlet], [69, 16, -134, 7, teal], [249, 10, 39, 5, scarlet], [124, 11, 16, 4, gold], [160, 14, -25, 4.2, scarlet]]) {
    let g = group(scene2);
    balloon(g, x, y, z, r2, c);
    batch(g);
  }
  for (let i = 0; i < 60; i++) {
    let g = group(scene2);
    g.range = 164;
    let cx = -60 + i % 10 * 38, cz = -112 + Math.floor(i / 10) * 41;
    for (let j = 0; j < 16; j++) {
      let x = cx + rand() * 38, z = cz + rand() * 41;
      let d = d2(x, z);
      if (d < 150) continue;
      if (d > 800 && j % 6 === 0) ball(g, pick([7915575, 7324482, 3713888]), x, -1, z, 13, 4 + rand() * 7, 14, 0, 12);
      else (j % 5 === 1 ? broad : pine)(g, x, z, (3.74 + rand() * 6) * (x > 0 && x < 30 && z > 0 && z < 40 ? 0.51 : 1));
    }
    batch(g);
  }
  for (let i = 0; i < length; i += 21) {
    let g = group(scene2);
    g.range = 71;
    for (let s of [-1, 1]) {
      for (let j = 0; j < 10; j++) {
        let f = frame(i + rand() * 21), { x, z } = f.at(s * (9.55 + rand() * 4)), h = 0.49 + rand() * 1.35;
        ball(g, pick([2008403, 7850020, 4436017, 10016053]), x, 0.065, z, h, h * 0.79, h, 0, 8);
      }
      for (let j = 0; j < 30; j++) {
        let f = frame(i + rand() * 21), { x, z } = f.at(s * (6.91 + rand() * 1.08)), h = 0.09 + rand() * 0.17;
        let c = pick([white, gold, 16746125, 16768566]);
        faces(g, c, [[x - h * 0.52, h, z], [x, h * 0.35, z - h * 0.43], [x + h * 0.52, h, z], [x, h * 1.48, z], [x, h, z + h * 0.45]], [0, 1, 3, 3, 1, 2, 0, 4, 3, 3, 4, 2, 0, 1, 4, 4, 1, 2]);
      }
    }
    batch(g);
  }
  for (let s of [0, 38, 145, 275, 390, 545, length - 33]) for (let j = 0; j < 3; j++) for (let t of [-1, 1]) flag(scene2, s + 7 * j, t, [scarlet, gold, teal][j]);
  for (let s of [55, 222, 351, 518, length - 32]) pennants(scene2, s);
  return [windmill(scene2, 34, -31, -1.45), windmill(scene2, 184, -9, 2.73), windmill(scene2, 58, 49, 0.7)];
}

// docs/drive.js
function fresh() {
  return { air: 0, vy: 0, landing: 0, s: 0, x: 0, side: 0, speed: 0, steer: 0, yaw: 0, bounce: 0, lap: 1, dist: 0, spin: 0, slide: 0, boost: 0, oil: 0, grit: 0, throttle: 0, hit: 0, drag: 0, jolt: 0, shock: 0, spinLock: 0, used: /* @__PURE__ */ new Set() };
}
function boostStrip(scene2, { s, x, lanes }) {
  const p = group(scene2), width = lanes * 1.35;
  const at = (u, v, h) => frame(s + v).at(x + u, h).toArray();
  function band(c, l, r2, a, b, h) {
    quad(p, c, at(l, a, h), at(r2, a, h), at(r2, b, h), at(l, b, h)).gloss = -1;
  }
  for (let i = 0; i < 8; i++) {
    const a = (i - 4) * 0.65, b = a + 0.65;
    band(734032, -width, width, a, b, 0.062);
    for (let j = 0; j <= lanes; j++) {
      const edge = j * 2.7 - width;
      band(718078, edge - 0.055, edge + 0.055, a, b, 0.09);
    }
  }
  for (let j = 0; j < lanes; j++) {
    const u = j * 2.7 - width + 1.35;
    for (let v of [-1.66, -0.05, 1.56]) for (let k of [-1, 1]) {
      const edge = u + k * 1.13;
      quad(
        p,
        v > 1 ? 15728639 : 6750207,
        at(edge, v - 0.59, 0.11),
        at(u, v + 0.17, 0.11),
        at(u, v + 0.69, 0.11),
        at(edge, v - 0.07, 0.11)
      ).gloss = -1;
    }
  }
  batch(p).range = 190;
}
function summitPads() {
  const strip = (s, x, lanes) => ({ type: "boost", s, x, lanes, span: 1.35 * lanes + 0.45 });
  return [
    { type: "boost", s: 57, x: 0 },
    { type: "gravel", s: 115, x: -2.9 },
    strip(148, 0, 3),
    strip(208, 0.75, 2),
    strip(289, 0, 3),
    strip(349, -0.75, 2),
    { type: "boost", s: 405, x: -2.28 },
    strip(444, -1.3, 2),
    { type: "gravel", s: 463, x: 2.42 },
    { type: "gravel", s: 579, x: -2.9 },
    { ...strip(lip - 21, 0, 5), launchPad: true },
    { type: "gravel", s: 927, x: 2.42 },
    { type: "boost", s: 985, x: 0 },
    { type: "boost", s: 1101, x: 2.3 },
    { type: "oil", s: 1159, x: 2.7 },
    strip(1174, -1.2, 2),
    { type: "boost", s: 1217, x: 0 },
    { type: "oil", s: 1275, x: -2.4 }
  ];
}
function regularPads() {
  const list = [];
  let index = 0;
  for (let s = 57; s < length - 34; s += 58) {
    let type = ["boost", "gravel", "boost", "oil", "boost", "oil", "boost", "gravel"][index % 8], x = [0, -2.9, 2.3, 2.7, 0, -2.4, -2.28, 2.42][index % 8];
    index++;
    if (fordDistance(s) >= 16) list.push({ type, x, s });
  }
  return list;
}
function pads(scene2, boosts2 = true) {
  const layout = current === SUMMIT ? summitPads() : regularPads();
  const list = boosts2 ? layout : layout.filter((p) => p.type !== "boost");
  if (!scene2) return list;
  for (const item of list) {
    if (item.lanes) {
      boostStrip(scene2, item);
      continue;
    }
    const { s, x, type } = item;
    let p = along(scene2, s, x, 0.058);
    if (type === "boost") {
      box(p, 676733, 0, 0, 0, 3.34, 0.042, 4.5, 0, -1);
      for (let i of [-1, 1]) {
        box(p, 1111039, i * 1.602, 0.031, 0, 0.117, 0.029, 4.46, 0, -1);
        for (let z of [-1.34, 0, 1.34]) box(p, 8388602, i * 0.63, 0.036, z, 1.62, 0.01, 0.422, 0, -1).rotation.y = -i * 0.522;
      }
    } else if (type === "oil") {
      for (let j = 0; j < 5; j++) {
        let a = j * TAU / 5;
        ball(p, 788254, 0.66 * Math.sin(a), 0.012, 0.92 * Math.cos(a), 1.213, 0.024, 1.43, 0, 14);
      }
      for (let j = 0; j < 3; j++) ring(p, [12799721, 8012174, 4890018][j], j * 0.12, 0.055, 0.27, 0.44 + j * 0.397, 0.052, -1, 20).rotation.x = PI / 2;
      ball(p, 12032724, -0.516, 0.068, -0.32, 0.416, 0.012, 0.082, -1, 10);
    } else {
      box(p, 10183233, 0, 0.015, 0, 3.56, 0.05, 4.57, 0, -1);
      for (let i = 0; i < 75; i++) ball(p, [16435826, 11168068, 7685422, 13211762][i % 4], Math.sin(71 * i) * 1.612, 0.058, Math.cos(4 * i) * 2.21, 0.121, 0.059, 0.179, 0.02, 5);
    }
    batch(p);
    p.range = 130;
  }
  return list;
}
var limitedBend = (s, night2) => night2 ? 6.38 : 6.92 - 1.35 * clamp(1 - Math.max(0, Math.abs(s - 14) - 3) / 10);
function limitAt(s, night2) {
  return limitedBend(s, night2);
}
function turnLoss(loss) {
  return current === SUMMIT ? loss * 0.75 : loss;
}
function advance(q2, input, dt, mode2 = 0, night2 = false, gas = false, brake = false, items2 = [], reverse = false) {
  let hit = false, effect = "", crash = false, scare;
  const before = q2.lap, pro = mode2 === 2, easy = mode2 === 0;
  for (let t = dt; t > 0; t -= 1 / 90) {
    const h = Math.min(t, 1 / 90), curve = bend(q2.s), turn = bend(q2.s + 6), ahead = bend(q2.s + 17);
    const summit2 = current === SUMMIT, airborne = q2.air > 0;
    const incline = summit2 ? grade(q2.s) : 0, bank = summit2 ? banking(q2.s) : 0;
    const slope = incline > 0 && Math.abs(q2.s - lip) > 20 ? incline * 0.78 : incline;
    const support = Math.max(0, -Math.sign(curve) * Math.sin(bank));
    for (let k of ["landing", "boost", "grit", "oil", "spin", "bounce", "hit", "spinLock", "shock", "drag"]) q2[k] = Math.max(0, q2[k] - h);
    const cap = [17.6, 23, 31][mode2] + (night2 ? 5.5 : 0);
    let target = q2.bot ? q2.bot.targetSpeed : cap - turnLoss(Math.min(easy ? 8 : 4, Math.max(Math.abs(ahead), Math.abs(turn)) * 165));
    if (q2.boost > 0) target = (q2.bot ? q2.bot.targetSpeed : cap) + 9;
    if (q2.grit) target *= 0.58;
    if (q2.drag) target = Math.min(target, q2.speed + 1);
    const water2 = depthAt(q2.s, q2.x);
    if (water2 > 0.1 && !q2.wet) effect = "splash";
    q2.wet = water2 > 0.1;
    const backing = reverse && pro && !q2.bot;
    const pedal = brake && !easy && !q2.bot;
    q2.throttle = pedal || q2.spin ? 0 : !easy && !gas && !q2.boost && !q2.bot ? 0 : 1;
    if (airborne) {
      q2.throttle = 0;
      q2.speed *= Math.exp(-0.014 * h);
    } else if (backing) {
      q2.boost = q2.spin = q2.bounce = 0;
      q2.speed = Math.max(-6, q2.speed - 18 * h);
      q2.yaw *= Math.exp(-3 * h);
    } else if (q2.speed < 0) q2.speed = Math.min(0, q2.speed + 14 * h);
    else if (q2.spin) q2.speed = Math.max(1, q2.speed - h * 14);
    else if (pedal) q2.speed = Math.max(0, q2.speed - 17 * h);
    else if (!easy && !q2.throttle) q2.speed = Math.max(0, q2.speed - (1.8 + 0.13 * q2.speed) * h);
    else {
      const cruise = (pro && !q2.bot && !q2.boost && !q2.grit && !q2.drag ? cap : target) - slope * (pro ? 11 : 8);
      const decel = summit2 && !q2.grit && !q2.drag ? 9 : 15;
      q2.speed += clamp((cruise - q2.speed) * 1.42, -decel, q2.boost ? 21 : q2.bot ? q2.bot.accel : pro ? 9 : 7.5) * h;
    }
    if (!airborne && summit2 && !pedal && !backing && !q2.spin && q2.speed >= 0)
      q2.speed = Math.max(0, q2.speed - 9.81 * slope * h);
    if (water2) q2.speed *= Math.exp(-1.23 * water2 * h);
    q2.steer += (input - q2.steer) * (1 - Math.exp(-(q2.oil ? 3.6 : 10) * h));
    let edge = clamp((Math.abs(q2.x) - 4.33) / 2.5);
    let push = (easy ? 7.45 : 9.16) * q2.steer - (easy ? 1.06 : 0.52) * q2.x - (easy ? 65 : 104) * turn;
    push -= Math.sign(q2.x) * edge * (easy ? 1.5 : 1);
    let friction = q2.oil ? 0.23 : q2.grit ? 0.61 : 1;
    push += Math.sign(curve) * support * 2.4;
    let demand = q2.speed * q2.speed * (Math.abs(curve) * 0.64 + Math.abs(q2.steer) * 0.021) - 9.81 * support;
    q2.slide = clamp((demand / friction - 13) / 13);
    if (airborne) {
      q2.slide = 0;
      q2.side *= Math.exp(-0.96 * h);
      q2.yaw *= Math.exp(-1.1 * h);
    } else if (q2.bot) {
      const requested = clamp((q2.bot.lane - q2.x) * 1.92, -5.25, 5.25);
      if (!q2.bounce) q2.side += (requested - q2.side) * (1 - Math.exp(-5.2 * friction * h));
      q2.yaw += (Math.atan2(q2.side, Math.max(6, q2.speed)) - q2.yaw) * (1 - Math.exp(-6 * h));
    } else if (pro) {
      let steering2 = q2.steer * (0.066 / (1 + q2.speed * 0.023));
      let grip = (17 * friction + 9.81 * support) / Math.max(1, q2.speed * q2.speed);
      let yawRate = (clamp(steering2, -grip, grip) - curve / (1 - curve * q2.x)) * q2.speed;
      if (!q2.spin && !q2.bounce) q2.yaw = clamp(q2.yaw + (yawRate - 0.57 * q2.yaw) * h, -0.96, 0.96);
      if (!q2.spinLock && !q2.spin && q2.slide > 0.88 && q2.speed > 16 && (Math.abs(q2.steer) > 0.51 || Math.abs(q2.yaw) > 0.44 || q2.oil)) {
        q2.spin = 1.12;
        q2.spinLock = 2.52;
        q2.boost = 0;
        q2.speed *= 0.76;
        q2.hit = 0.46;
        crash = true;
      }
      if (q2.spin) q2.yaw *= Math.exp(-5 * h);
      if (!q2.bounce) q2.side += (Math.sin(q2.yaw) * q2.speed - q2.side) * (1 - Math.exp(-8 * friction * h));
    } else {
      if (!q2.bounce) q2.side += (push * (q2.speed / 17.7) - q2.side) * (1 - Math.exp(-4.62 * friction * h));
      q2.yaw += (Math.atan2(q2.side, Math.max(q2.speed, 6)) - q2.yaw) * (1 - Math.exp(-6 * h));
    }
    q2.x += q2.side * h;
    const limit = limitAt(q2.s, night2);
    if (Math.abs(q2.x) > limit) {
      q2.x = Math.sign(q2.x) * (limit - 0.01);
      q2.side = -Math.sign(q2.x) * 4.65;
      q2.bounce = 0.36;
      if (!airborne) q2.speed *= easy ? 0.82 : pro ? 0.45 : 0.64;
      hit = true;
      if (!easy) {
        q2.hit = 0.33;
        q2.boost = 0;
        q2.yaw = -Math.sign(q2.x) * 0.18;
      }
      if (!airborne && pro && !q2.bot && !backing && q2.steer * Math.sign(q2.x) > 0.35) {
        q2.speed = q2.side = q2.bounce = 0;
        q2.yaw = 0;
        q2.x = Math.sign(q2.x) * limit;
      }
    }
    const oldS = q2.s;
    const ds = h * q2.speed * Math.cos(q2.yaw) / clamp(1 - curve * q2.x, 0.76, 1.24);
    q2.dist += ds;
    q2.s = wrap(q2.s + ds);
    q2.lap = 1 + Math.max(0, Math.floor((q2.dist - 14) / length));
    if (summit2) {
      const takeoff = oldS < lip && q2.s >= lip && ds > 0 && q2.speed > 7 && !q2.spin;
      if (takeoff) {
        q2.vy = Math.min(10.7, q2.speed * 0.317 + 0.46);
        q2.airY = altitude(lip);
        q2.boost = 0;
        q2.side *= 0.48;
        q2.yaw *= 0.68;
      }
      if (airborne || takeoff) {
        const flight = takeoff ? h * (q2.s - lip) / ds : h;
        q2.airY += q2.vy * flight - 6.75 * flight * flight;
        q2.vy -= 13.5 * flight;
        q2.air = Math.max(takeoff ? 1e-3 : 0, q2.airY - altitude(q2.s));
        if (!q2.air) {
          const kick = Math.abs(q2.x) > 2 ? -Math.sign(q2.x) : Math.sign(q2.steer || 1);
          q2.landing = 0.48;
          q2.vy = 0;
          q2.side = kick * 1.53;
          q2.yaw = kick * 0.071;
          q2.bounce = 0.11;
          q2.speed *= 0.963;
          effect = "touchdown";
        }
      }
    }
    if (!backing && !q2.air) for (let item of items2) {
      if (Math.abs(q2.s - item.s) > 2.24 || Math.abs(q2.x - item.x) > (item.span ?? 2.04)) continue;
      if (q2.used.has(item)) continue;
      q2.used.add(item);
      effect = item.type;
      if (effect === "boost") {
        q2.boost = 2.16;
        q2.grit = q2.oil = q2.drag = 0;
      } else if (effect === "oil") {
        q2.oil = easy ? 0.83 : 1.38;
        q2.boost = 0;
        q2.speed *= 0.78;
        q2.side += Math.sign(q2.x || 1) * 2.57;
      } else {
        q2.grit = 1.41;
        q2.boost = 0;
        q2.speed *= 0.64;
      }
    }
    if (night2) scare = monsterStrike(q2, mode2) || scare;
    if (q2.lap > before && q2.used.size) q2.used.clear();
  }
  return { hit, lap: q2.lap !== before, effect, crash, scare };
}
function newMotion() {
  let pitch = 0;
  let samples = 0, zero = null, current2 = null, last2 = 0, source = "", filtered = 0, active = false;
  const delta = (x) => Math.atan2(Math.sin(x), Math.cos(x));
  function receive(x, y, kind, time, z = 0) {
    if (!active || !Number.isFinite(x + y) || Math.hypot(x, y) < 0.19) return;
    if (kind !== source) {
      if (source && time - last2 < 700) return;
      source = kind;
      zero = null;
      samples = 0;
      current2 = null;
      filtered = 0;
    }
    pitch += (Math.atan2(Math.abs(z), Math.hypot(x, y)) * 180 / PI - pitch) * (samples ? 0.23 : 1);
    let a = Math.atan2(x, y);
    if (current2 === null) current2 = a;
    current2 += delta(a - current2) * clamp((time - last2) / 85, 0.12, 1);
    last2 = time;
    if (zero === null) zero = current2;
    if (samples < 8) {
      samples++;
      zero += delta(current2 - zero) / samples;
    }
    let deflection = -delta(current2 - zero) * 180 / PI;
    filtered = Math.sign(deflection) * clamp((Math.abs(deflection) - 2.1) / 22);
  }
  function listenMotion(e) {
    let g = e.accelerationIncludingGravity;
    if (g && g.x != null && g.y != null) receive(g.x / 9.81, g.y / 9.81, "motion", performance.now(), (g.z || 0) / 9.81);
  }
  function listenOrientation(e) {
    if (e.gamma == null || e.beta == null) return;
    const b = e.beta * PI / 180, a = e.gamma * PI / 180;
    receive(-Math.cos(b) * Math.sin(a), Math.sin(b), "orientation", performance.now(), Math.cos(b) * Math.cos(a));
  }
  function reset2() {
    samples = 0;
    zero = null;
    filtered = 0;
    current2 = null;
    source = "";
    last2 = 0;
  }
  function stop() {
    active = false;
    reset2();
    window.removeEventListener("devicemotion", listenMotion);
    window.removeEventListener("deviceorientation", listenOrientation);
  }
  async function start() {
    stop();
    active = true;
    const api = [window.DeviceMotionEvent, window.DeviceOrientationEvent].find((a) => a?.requestPermission);
    if (api) try {
      if (await api.requestPermission() !== "granted") {
        stop();
        return false;
      }
    } catch {
      stop();
      return false;
    }
    if (!active) return false;
    window.addEventListener("devicemotion", listenMotion);
    window.addEventListener("deviceorientation", listenOrientation);
    return true;
  }
  return { start, stop, reset: reset2, receive, get ready() {
    return samples >= 4 && performance.now() - last2 < 1200;
  }, get power() {
    return this.ready ? pitch > 31 ? 1 : pitch < 14 ? -1 : 0 : 0;
  }, get value() {
    return this.ready ? filtered : 0;
  } };
}

// docs/race.js
var GRID = [
  { name: "Pip", paint: 53162, trim: 16449382, fur: 15307842, offset: 11.1, lane: -2.23, pace: 0.962 },
  { name: "Bolt", paint: 16726087, trim: 16770435, fur: 8821692, offset: 9.6, lane: 2.28, pace: 1.007 },
  { name: "Dash", paint: 2263295, trim: 11141103, fur: 16760478, offset: 5.9, lane: -2.58, pace: 0.993 },
  { name: "Mochi", paint: 16755986, trim: 16008319, fur: 16773325, offset: 4.36, lane: 2.43, pace: 0.937 }
];
var LINE = 14;
var LAPS = 3;
var gap = (from, to) => wrap(to - from + length / 2) - length / 2;
var aheadOf = (a, b) => !!a.dnf !== !!b.dnf ? !a.dnf : a.finish != null ? b.finish == null || a.finish < b.finish : b.finish == null && a.dist > b.dist;
function placeNo(n) {
  return n + (["", "st", "nd", "rd"][n] || "th");
}
function timeString(ms) {
  if (ms == null) return "\u2013";
  let t = Math.max(0, Math.round(ms)), m = Math.floor(t / 6e4);
  return m + ":" + String(Math.floor(t / 1e3) % 60).padStart(2, "0") + "." + String(t % 1e3).padStart(3, "0");
}
function startRun(player, type, level2, night2, items2, phase = 0, count3 = LAPS) {
  const field = [player];
  if (type === "race") GRID.forEach((g, id) => {
    let q2 = fresh();
    q2.bot = { ...g, id, phase: phase * (id % 2 ? 1 : -1), targetSpeed: 0, accel: 6.6 + 0.31 * id + (level2 === 2 ? 1.18 : 0), move: 0 };
    q2.dist = q2.s = g.offset;
    q2.x = g.lane;
    field.push(q2);
  });
  return {
    type,
    count: count3,
    field,
    level: level2,
    night: night2,
    items: items2,
    elapsed: 0,
    carry: 0,
    laps: [],
    lineTime: type === "trial" ? null : 0,
    lastSplit: 0,
    parked: [0, 0],
    done: false,
    contacts: [],
    finishLine: LINE + count3 * length,
    place: field.length,
    planIn: 0
  };
}
function plan(run2, q2) {
  const { night: night2, level: level2, field, items: items2, elapsed } = run2, b = q2.bot;
  const { id, phase } = b;
  let corner = bend(q2.s + 10), turn = Math.max(Math.abs(corner), Math.abs(bend(q2.s + 21)));
  const cap = [17.6, 23, 31][level2] + (night2 ? 5.5 : 0);
  const curveSpeed = level2 === 2 ? Math.min(cap, Math.sqrt(14 / Math.max(1e-3, turn))) : cap - turnLoss(Math.min(level2 === 0 ? 8 : 5, turn * 164));
  let pace = b.pace + [-0.069, -0.081, -0.18][level2] + Math.sin(elapsed * 0.52 + id * 2.2 + phase) * 0.059;
  const lead = q2.dist - field[0].dist;
  if (level2 < 2) pace -= clamp((lead - 4) * 4e-3, -0.074, 0.078);
  if (level2 === 2) pace -= (id - 0.8) * 0.024;
  if (!night2 && level2 === 2) pace -= 0.012;
  let lane = (id % 2 ? 1 : -1) * (1.55 + 0.69 * Math.cos(elapsed * 0.87 + id + phase)) + 1.43 * Math.sin(elapsed * 0.36 + id * 3 + phase);
  lane += clamp(corner * 38, -1.44, 1.44);
  if (q2.dist < 25) lane = GRID[id].lane;
  for (let item of items2) {
    let d = wrap(item.s - q2.s);
    if (d > 25 || q2.used.has(item)) continue;
    if (item.launchPad || item.lanes && Math.abs(q2.x - item.x) < item.span - 0.5) continue;
    if (item.type === "boost") {
      if ((id + Math.round(item.s / 58) + q2.lap) % 4 !== 0) lane = item.x + (id % 2 ? 0.69 : -0.69);
    } else if (Math.abs(lane - item.x) < 2.19) lane = item.x - Math.sign(item.x) * 2.82;
  }
  if (night2) {
    const danger = threat(q2.s, 15 + level2 * 3 + id * 1.9);
    if (danger && (danger.gate + id + q2.lap) % 4 !== 0 && Math.abs(lane - danger.x) < danger.radius + 0.4)
      lane = danger.x - danger.side * (danger.radius + 1.47);
  }
  let closest = 12, leader;
  for (let other of field) {
    if (other === q2 || other.finish != null) continue;
    const d = gap(q2.s, other.s);
    if (d > 0.15 && d < closest && Math.abs(other.x - q2.x) < 2.14) {
      closest = d;
      leader = other;
    }
  }
  if (leader) {
    if (!b.move || elapsed > b.until) {
      b.move = leader.x > 1 ? -1 : leader.x < -1 ? 1 : q2.x > leader.x ? 1 : -1;
      b.until = elapsed + 1.19;
    }
    b.line = clamp(leader.x + b.move * 2.93, -4.93, 4.93);
    if (closest < 4.8 && q2.speed > leader.speed) pace *= 0.91;
  }
  if (elapsed < b.until) lane = b.line;
  b.lane = clamp(lane, -5.26, 5.26);
  b.targetSpeed = curveSpeed * pace;
}
function contact(a, b, night2, cool = false) {
  if (Math.abs(a.air - b.air) > 1.64) return false;
  const dz = gap(a.s, b.s), dx = b.x - a.x;
  const overlap = 2.12 - Math.abs(dx), depth = 2.98 - Math.abs(dz);
  if (depth <= 0 || overlap <= 0) return false;
  const sign = Math.sign(dx) || Math.sign(a.side - b.side) || 1;
  const lead = dz >= 0 ? b : a, trail = lead === b ? a : b;
  const closing = Math.max(0, trail.speed - lead.speed);
  const lateral = Math.max(0, (a.side - b.side) * sign);
  const rear = depth < overlap * 1.1 && Math.abs(dx) < 1.64;
  const impact = rear ? clamp(closing / 10) : clamp((lateral + closing * 0.21) / 7);
  const left = sign > 0 ? a : b, right = left === a ? b : a;
  const roomLeft = Math.max(0, left.x + limitAt(left.s, night2) - 0.01);
  const roomRight = Math.max(0, limitAt(right.s, night2) - right.x - 0.01);
  const spread = rear ? Math.min(0.022, overlap) : overlap;
  const shiftL = Math.min(roomLeft, Math.max(spread * 0.5, spread - roomRight));
  left.x -= shiftL;
  right.x += Math.min(roomRight, spread - shiftL);
  if (rear) {
    if (!cool) {
      const impulse = Math.min(9, closing * 0.57 + 0.31);
      trail.speed = Math.max(0, trail.speed - impulse - 0.46 - impact * 0.52);
      lead.speed += impulse * 0.73;
    }
    if (depth > 0.13) trail.speed = Math.min(trail.speed, lead.speed * 0.965);
  }
  if (cool) {
    if (!rear && lateral > 0) {
      left.side -= lateral * 0.52;
      right.side += lateral * 0.52;
    }
    return false;
  }
  const common = clamp((left.side + right.side) * 0.46, -3.25, 3.25);
  const kick = rear ? 0.76 + impact * 1.8 + Math.abs(dx) * 0.63 : 1.44 + 3.45 * impact;
  for (const [q2, dir, other] of [[left, -1, right], [right, 1, left]]) {
    const braced = clamp(-dir * q2.side / 6);
    const weight = (q2.boost ? 0.76 : 1) * (other.boost ? 1.22 : 1);
    const force = clamp((0.3 + impact * 0.8) * weight, 0.22, 1.25);
    q2.side = clamp(common + dir * kick * weight, -7.7, 7.7);
    q2.yaw = clamp(q2.yaw * 0.68 + dir * force * (rear ? 0.105 : 0.215), -0.66, 0.66);
    q2.bounce = Math.max(q2.bounce, (rear ? 0.105 : 0.14) + force * 0.154);
    q2.jolt = dir * force;
    q2.shock = 0.27;
    q2.hit = Math.max(q2.hit, 0.09 + 0.12 * force);
    if (!rear) q2.speed *= 1 - clamp((0.026 + force * 0.109) * (1 - braced * 0.48) * weight, 0.012, 0.22);
  }
  return true;
}
var CELEBRATION = 6.5;
function park(run2, car) {
  let lane = car.x < 0 ? 0 : 1, other = 1 - lane;
  if (run2.parked[lane] > run2.parked[other] && (Math.abs(car.x) < 1.5 || run2.parked[lane] >= 3)) lane = other;
  const row2 = run2.parked[lane]++, side = lane === 0 ? -1 : 1;
  const travel = (run2.field.length > 6 ? 20.5 : 16.4) - row2 * 4.75 - (lane ? 0.61 : 0);
  car.roll = {
    x: car.x,
    yaw: car.yaw,
    speed: car.speed,
    side,
    travel,
    span: clamp(1.98 * travel / Math.max(1, car.speed), 0.92, 2.18)
  };
  car.grit = car.hit = car.shock = car.oil = car.boost = car.drag = car.spin = car.throttle = car.slide = 0;
}
function rollOut(car, time) {
  const r2 = car.roll;
  if (!r2 || r2.stopped) return;
  const u = clamp((time - car.finish) / r2.span);
  const tangent = clamp(r2.speed * r2.span / r2.travel, 0.5, 2.7);
  const f = u * (tangent + u * (3 - 2 * tangent + u * (tangent - 2)));
  const df = (1 - u) * (tangent + (6 - 3 * tangent) * u);
  const v = clamp(f * 1.32), lane = v * v * (3 - 2 * v);
  const dx = r2.side * 4.04 - r2.x;
  car.s = LINE + r2.travel * f;
  car.x = r2.x + dx * lane;
  car.yaw = r2.yaw * (1 - lane) + Math.atan2(dx * 6 * v * (1 - v) * 1.32, r2.travel) - r2.side * 0.105 * lane;
  car.steer = clamp(car.yaw * 1.4, -1, 1) * (1 - u);
  car.speed = Math.max(0, df * r2.travel / r2.span);
  car.side = 0;
  r2.stopped = u >= 1;
}
function raceStep(run2, dt, controls, events) {
  const { field, level: level2, night: night2, items: items2 } = run2, player = field[0], from = run2.elapsed;
  run2.elapsed += dt;
  if (run2.planIn <= 0) {
    for (let car of field) if (car.bot && car.finish == null) plan(run2, car);
    run2.planIn = 0.092;
  }
  run2.planIn -= dt;
  for (let car of field) {
    if (car.finish != null) continue;
    const ai = car.bot, prev = car.dist;
    const e = advance(
      car,
      ai ? clamp((ai.lane - car.x) * 0.43, -1, 1) : controls.input,
      dt,
      level2,
      night2,
      ai ? true : controls.gas,
      ai ? false : controls.brake,
      items2,
      !ai && controls.reverse
    );
    const crossing = (at) => from + dt * (at - prev) / (car.dist - prev);
    if (!ai) {
      events.hit ||= e.hit;
      events.crash ||= e.crash;
      events.effect ||= e.effect;
      events.scare ||= e.scare;
      if (run2.lineTime == null && prev < LINE && car.dist >= LINE) run2.lineTime = crossing(LINE);
      const gate2 = LINE + (run2.laps.length + 1) * length;
      if (prev < gate2 && car.dist >= gate2) {
        const ms = Math.round((crossing(gate2) - run2.lineTime) * 1e3);
        run2.laps.push(ms - run2.lastSplit);
        run2.lastSplit = ms;
        events.lap = true;
      }
    }
    if (car.dist >= run2.finishLine) {
      car.finish = crossing(run2.finishLine);
      if (car === player) run2.done = true;
    }
  }
  if (field.some((c) => c.finish != null && !c.roll)) {
    for (const c of field.filter((c2) => c2.finish != null && !c2.roll).sort((a, b) => a.finish - b.finish)) park(run2, c);
  }
  for (const car of field) if (car.roll) rollOut(car, run2.elapsed);
  for (let i = 0; i < field.length; i++) for (let j = i + 1; j < field.length; j++) {
    const a = field[i], b = field[j], key2 = i * field.length + j;
    if (a.finish != null || b.finish != null) continue;
    if (contact(a, b, night2, run2.contacts[key2] > from)) {
      run2.contacts[key2] = from + 0.54;
      if (!i) {
        events.bump = b.x > a.x ? 1 : -1;
        events.intensity = Math.abs(a.jolt);
      }
    }
  }
  run2.place = 1 + field.slice(1).filter((c) => aheadOf(c, player)).length;
}
function stepRun(run2, seconds, input, gas, brake, reverse) {
  const events = {};
  if (run2.done) return events;
  if (run2.type === "practice") {
    run2.elapsed += seconds;
    return advance(run2.field[0], input, seconds, run2.level, run2.night, gas, brake, run2.items, reverse);
  }
  const controls = { input, gas, brake, reverse };
  const step = 1 / 120;
  run2.carry += seconds;
  while (run2.carry + 1e-10 >= step && !run2.done) {
    raceStep(run2, step, controls, events);
    run2.carry -= step;
  }
  return events;
}
function stepFinish(run2, seconds) {
  if (!run2.done) return;
  const post = run2.post ??= { ...run2, carry: 0 };
  const h = 1 / 120;
  post.carry += seconds;
  while (post.carry + 1e-10 >= h) {
    raceStep(post, h, {}, {});
    post.carry -= h;
  }
}
function liveLap(run2) {
  if (!run2 || run2.lineTime == null || run2.done) return 0;
  return Math.max(0, Math.round((run2.elapsed - run2.lineTime) * 1e3) - run2.lastSplit);
}
function finishOrder(run2) {
  return run2.field.slice().sort((a, b) => aheadOf(a, b) ? -1 : aheadOf(b, a) ? 1 : 0).map((car) => ({
    bot: car.bot,
    dnf: car.dnf,
    ms: car.finish != null ? Math.round(car.finish * 1e3) : null,
    remaining: Math.max(0, Math.ceil(run2.finishLine - car.dist))
  }));
}

// docs/net.js
var fields = "dist s x side speed steer yaw lap spin boost grit hit oil throttle slide bounce jolt shock air vy landing".split(" ");
var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
var validCode = (s) => typeof s === "string" && s.length === 6 && (/^[0-9]{6}$/.test(s) || [...s].every((c) => alphabet.includes(c)));
var difficulty = ["Beginner", "Intermediate", "Advanced"];

// docs/online.js
var eventTitle = (g) => courses[trackId(g.track, g.night)].name + "  \xB7  " + difficulty[g.level] + "  \xB7  " + (g.count || 3) + " lap" + (g.count === 1 ? "" : "s");
var $ = (id) => document.getElementById(id);
var local = ["127.0.0.1", "localhost"].includes(location.hostname);
var enabled = local || location.origin === "https://timsayer.github.io";
var resultText = (game) => ["Ned\u2019s Car \xB7 " + eventTitle(game), ...game.rows.map(({ name, laps }, i) => {
  const total = laps.length === (game.count || 3) ? timeString(laps.reduce((a, b) => a + b, 0)) : "DNF";
  return i + 1 + ". " + name + "  " + total + "  (" + laps.map(timeString).join(" / ") + ")";
})].join("\n");
var service = local ? "http://127.0.0.1:8877" : "https://neds-car-racing.tim-sayer.workers.dev";
var url = (key2) => location.origin + location.pathname + "#" + key2;
var show = (id, text) => $(id).textContent = text;
var notice = (s) => show("networkStatus", s);
var read = (k, session = false) => {
  try {
    return (session ? sessionStorage : localStorage).getItem("kart." + k) || "";
  } catch {
    return "";
  }
};
var save = (k, s, session = false) => {
  try {
    (session ? sessionStorage : localStorage).setItem("kart." + k, s);
  } catch {
  }
};
var waitFor = (ms) => AbortSignal.timeout(ms);
var copy = async (link, button, label) => {
  try {
    await navigator.clipboard.writeText(link);
    button.textContent = "Copied!";
    setTimeout(() => button.textContent = label, 1700);
  } catch {
    window.prompt("Copy to share", link);
  }
};
function clearHash() {
  history.replaceState(null, "", location.pathname + location.search);
}
function friends(api) {
  let room, me, code = "", name = "", ticket = "", socket, starting = false, run2, latest, events = {}, at = 0, sent = 0, attempts = 0, timer, session = 0, received = 0;
  const post = async (path3, body) => await (await fetch(service + "/" + path3, { method: "POST", body, signal: waitFor(15e3) })).json();
  const send = (m) => {
    if (socket?.readyState === 1 && socket.bufferedAmount < 4e3) socket.send(JSON.stringify(m));
  };
  function panel(page) {
    $("social").hidden = !page;
    $("home").inert = !!page;
    document.querySelector("nav").inert = !!page;
    for (const id of ["connect", "lobby", "archive"]) $(id).hidden = id !== page;
    show("socialTitle", page === "lobby" ? "STARTING GRID" : page === "archive" ? "RACE RESULTS" : "RACE FRIENDS");
    notice("");
  }
  function open() {
    api.host();
    panel("connect");
    const { night: night2, level: level2 } = api.settings();
    show("socialTrack", "2\u20138 drivers  /  All circuits open");
    $("lastRace").hidden = !read("result");
    $("tag").value = driver.name || nick(read("tag"));
    $("joinCode").value = code;
    busy(false);
  }
  function busy(v) {
    starting = v;
    $("hostRace").disabled = $("joinRace").disabled = v;
  }
  function stop() {
    session++;
    clearTimeout(timer);
    clearInterval(received);
    send({ t: "leave" });
    socket?.close();
    socket = null;
    if (code) save(code, "", true);
    clearHash();
    code = name = ticket = "";
    room = run2 = latest = null;
    events = {};
    attempts = 0;
    panel(null);
    busy(false);
    document.body.classList.remove("connected");
  }
  function fail(msg) {
    const prev = code;
    stop();
    api.exit();
    open();
    $("joinCode").value = prev;
    notice(msg);
  }
  function roster(m) {
    panel("lobby");
    room = m;
    me = m.me;
    if (m.track === SUMMIT) api.preload(m.track);
    show("roomCode", code);
    show("socialTrack", eventTitle(m) + (m.boosts ? "  \xB7  Boosts" : "  \xB7  No boosts"));
    const seats = $("players");
    seats.replaceChildren();
    m.seats.forEach((p, i) => {
      const el = document.createElement("span"), tag = document.createElement("b"), status = document.createElement("small");
      tag.style.color = i === me ? "#fff" : "#" + (GRID[i]?.paint ?? paint[i]).toString(16).padStart(6, "0");
      tag.textContent = p.name + (i === me ? " \xB7 You" : "");
      status.textContent = !p.online ? "Offline" : i === m.host ? "Host" : p.ready ? "Ready" : "Waiting";
      el.append(tag, status);
      seats.append(el);
    });
    const host = m.host === me, ready2 = m.seats.every((p, i) => p.online && (i === me || p.ready));
    $("readyBtn").disabled = host && (m.seats.length < 2 || !ready2);
    show("readyBtn", host ? "Start race" : m.seats[me].ready ? "Cancel ready" : "Ready");
    notice(host ? m.seats.length < 2 ? "Share the link or code with a friend." : ready2 ? "All set. Hold your device sideways." : "Waiting for everyone to tap Ready." : "The host starts the race. Hold your device sideways.");
  }
  function start(m) {
    me = m.me;
    panel(null);
    document.body.classList.add("connected");
    if (run2) return;
    const field = m.names.map((tag, i) => Object.assign(fresh(), {
      x: i % 2 ? 2.2 : -2.2,
      dist: 9 - 5 * (i >> 1),
      s: 9 - 5 * (i >> 1),
      design: m.designs?.[i],
      slot: i,
      bot: i === me ? null : { name: tag, id: i, paint: paint[m.designs?.[i]?.[2] ?? i] }
    }));
    const player = field.splice(me, 1)[0];
    field.unshift(player);
    api.select(m.track, m.level, m.boosts);
    run2 = {
      online: true,
      count: m.count,
      track: m.track,
      name: m.names[me],
      type: "race",
      night: m.night,
      level: m.level,
      field,
      elapsed: 0,
      place: me + 1,
      laps: [],
      lineTime: 0,
      lastSplit: 0,
      finishLine: LINE + length * m.count,
      waitingUntil: performance.now() + m.wait
    };
    api.start(run2);
  }
  function got(m) {
    if (m.t === "seat") {
      attempts = 0;
      lastSteer = void 0;
      ticket = m.ticket;
      name = m.name;
      save(code, ticket, true);
      save("tag", name);
      history.replaceState(null, "", "#race=" + code);
      return;
    }
    if (m.t === "room") return roster(m);
    if (m.t === "grid") return start(m);
    if (!run2 || !m.cars) return;
    latest = m;
    at = performance.now();
    Object.assign(events, m.events);
    if (m.t === "result") {
      run2.final = m.game;
      run2.key = m.key;
      save("recent", JSON.stringify({ ...m.game, at: Date.now() }));
      save("result", m.key || "local");
    }
    if (run2.done) {
      apply(1);
      api.update(run2);
    }
  }
  function connect() {
    const ws = socket = new WebSocket(service.replace(/^http/, "ws") + "/" + code);
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (socket === ws && !attempts && starting) ws.close();
    }, 1e4);
    ws.onopen = () => {
      if (socket === ws) send({ t: "join", name, ticket, ...api.settings() });
    };
    ws.onmessage = (e) => {
      if (socket !== ws) return;
      clearTimeout(timer);
      busy(false);
      got(JSON.parse(e.data));
    };
    ws.onclose = (e) => {
      if (socket !== ws || run2?.final) return;
      if (e.code === 4e3) return fail(e.reason || "Room closed");
      if (!ticket || attempts++ >= 5) return fail("Room unavailable. Check the code and try again.");
      if (run2) api.note("Reconnecting\u2026", 1800);
      else notice("Reconnecting\u2026");
      timer = setTimeout(connect, 900 + attempts * 230);
    };
  }
  async function join(create) {
    if (starting) return;
    name = nick($("tag").value);
    setName(name);
    if (!name) {
      notice("Choose a made-up racing tag.");
      $("tag").focus();
      return;
    }
    code = create ? "" : $("joinCode").value.trim().toUpperCase();
    if (!create && !validCode(code)) {
      notice("Enter the six-character room code.");
      return;
    }
    const id = ++session;
    busy(true);
    notice(create ? "Creating a room\u2026" : "Joining your friends\u2026");
    try {
      await api.prepare();
      if (id !== session) return;
      if (create) {
        const m = await post("create");
        if (id !== session) return;
        if (!validCode(m.code) || !m.ticket) throw Error();
        code = m.code;
        ticket = m.ticket;
      } else ticket = read(code, true);
      connect();
      received = setInterval(() => {
        if (run2 && latest && !run2.final && at && performance.now() - at > 5e3 && socket?.readyState === 1) {
          at = performance.now();
          socket.close();
        }
      }, 2e3);
    } catch {
      if (id === session) fail("Could not reach the race server. Please try again.");
    }
  }
  function apply(dt) {
    if (!latest || !run2) return;
    const age = Math.min(0.1, (performance.now() - at) / 1e3);
    const k = 1 - Math.exp(-Math.max(0, dt) * 32);
    for (const q2 of run2.field) {
      const snap = latest.cars[q2.slot], v = snap.v;
      const oldX = q2.x, oldS = q2.s, oldYaw = q2.yaw, oldAir = q2.air;
      fields.forEach((key2, i) => q2[key2] = v[i] ?? 0);
      q2.finish = snap.finish;
      q2.roll = snap.roll;
      q2.dnf = snap.dnf;
      if (!snap.dnf && !snap.finish) {
        const gap2 = wrap(q2.s + q2.speed * age - oldS + length / 2) - length / 2;
        if (Math.abs(gap2) < 5 && k < 1) {
          if (q2.air > 0 && oldAir > 0) q2.air = Math.max(0, oldAir + (q2.air + q2.vy * age - oldAir) * k);
          q2.s = wrap(oldS + gap2 * k);
          q2.x = oldX + (q2.x + q2.side * age - oldX) * k;
          q2.yaw = oldYaw + (q2.yaw - oldYaw) * k;
        }
      }
    }
    const mine = latest.cars[me];
    run2.place = mine.pos;
    run2.laps = mine.laps;
    run2.lastSplit = mine.laps.reduce((s, x) => s + x, 0);
    run2.elapsed = mine.finish ?? latest.time;
    run2.done = mine.finish != null;
    if (mine.dnf && !run2.retired) {
      run2.retired = true;
      queueMicrotask(() => {
        if (run2?.retired) fail("You disconnected from this race.");
      });
    }
  }
  let lastSteer, lastGas, lastBrake;
  let lastReverse, lastAuto;
  function step(dt, steer, gas, brake, reverse = false, auto = false) {
    const now = performance.now(), value = Math.round(steer * 1e3) / 1e3;
    if (now - sent >= 48 && (value !== lastSteer || gas !== lastGas || brake !== lastBrake || reverse !== lastReverse || auto !== lastAuto || now - sent >= 320)) {
      send({ t: "input", steer: value, gas, brake, reverse, auto });
      lastReverse = reverse;
      lastAuto = auto;
      sent = now;
      lastSteer = value;
      lastGas = gas;
      lastBrake = brake;
    }
    apply(dt);
    const e = events;
    events = {};
    return e;
  }
  async function results2(key2) {
    panel("archive");
    show("socialTrack", "Friends");
    $("archive").replaceChildren();
    notice("Loading results\u2026");
    const id = session;
    try {
      let data;
      if (key2 !== "local") try {
        data = await post("scores", key2);
      } catch {
      }
      if (!data?.ok && key2 === read("result") && read("recent")) data = { ok: true, race: JSON.parse(read("recent")) };
      if (session !== id) return;
      if (!data?.ok) throw Error();
      const game = data.race;
      show("socialTrack", eventTitle(game) + " \xB7 " + new Date(game.at).toLocaleDateString("en-GB"));
      game.rows.forEach(({ name: name2, laps }, i) => {
        const line = document.createElement("div");
        line.className = "scoreLine";
        const rank = document.createElement("b"), splits = document.createElement("small"), total = document.createElement("span");
        rank.textContent = i + 1 + "  " + name2;
        splits.textContent = laps.map(timeString).join("  /  ");
        total.textContent = laps.length === (game.count || 3) ? timeString(laps.reduce((a, b) => a + b, 0)) : "DNF";
        line.append(rank, splits, total);
        $("archive").append(line);
      });
      notice("Lap times and total race time");
    } catch {
      if (session === id) notice("Results unavailable. The link may have expired.");
    }
  }
  $("friends").hidden = !enabled;
  $("friends").onclick = open;
  $("tag").oninput = (e) => e.target.value = nick(e.target.value);
  $("joinCode").oninput = (e) => e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  $("hostRace").onclick = () => join(true);
  $("joinRace").onclick = () => join(false);
  $("lastRace").onclick = () => results2(read("result"));
  $("readyBtn").onclick = () => send(room.host === me ? { t: "start" } : { t: "ready", value: !room.seats[me].ready });
  $("copyRoom").onclick = () => copy(url("race=" + code), $("copyRoom"), "Copy invite");
  $("backOnline").onclick = () => {
    stop();
    api.exit();
  };
  function invite() {
    if (!enabled) return;
    const match = location.hash.slice(1);
    if (match.startsWith("race=") && validCode(match.slice(5))) {
      code = match.slice(5);
      open();
      notice("Choose your racing tag and tap Join race.");
    }
    if (/^result=[a-f0-9]{32}$/.test(match)) results2(match.slice(7));
  }
  return {
    invite,
    stop,
    open,
    step,
    apply,
    get rolling() {
      return !!latest;
    },
    share: (r2) => copy(r2.key ? url("result=" + r2.key) : resultText(r2.final), $("compare"), "Copy results")
  };
}

// docs/season.js
var $2 = (id) => document.getElementById(id);
var local2 = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem("tour." + k)) ?? d;
  } catch {
    return d;
  }
};
var save2 = (k, v) => {
  try {
    localStorage.setItem("tour." + k, JSON.stringify(v));
  } catch {
  }
};
var make = (tag, text) => {
  const n = document.createElement(tag);
  n.textContent = text;
  return n;
};
var tabs = (list, active) => list.forEach((x) => $2(x).setAttribute("aria-pressed", x === active));
var option = (select, text, value) => select.add(new Option(text, value));
var legends = ["Beat the harbour crew to the mountain pass.", "Chase the red convoy over the canyon.", "Take the shallow line to the island ferry.", "Catch the lantern parade before sunset.", "Outrun the glacier patrol for the Polar Cup."];
var key = local2("id", null) || crypto.randomUUID().replaceAll("-", "");
save2("id", key);
var driver = { secret: key, name: local2("name", ""), design: trimDesign(local2("look." + key, null)), pitch: local2("pitch", false) };
function setName(s) {
  driver.name = nick(s);
  save2("name", driver.name);
}
var stars = () => local2("stars." + driver.secret, [0, 0, 0, 0, 0]);
function reward(run2) {
  if (!run2.story) return;
  const s = stars();
  run2.stars = run2.place === 1 ? 3 : run2.place <= 3 ? 2 : 1;
  s[run2.track] = Math.max(s[run2.track], run2.stars);
  save2("stars." + driver.secret, s);
}
function season(api) {
  let page = "free", info, weekly = false, offset = 0, request = 0;
  const league = async (extra = {}) => {
    const reply = await fetch(service + "/profile", { method: "POST", signal: AbortSignal.timeout(1e4), body: JSON.stringify({ secret: driver.secret, name: driver.name, weekly, scope: $2("scope").value, offset, ...extra }) });
    const data = await reply.json();
    if (!data.ok) throw Error(data.error || "Rankings offline");
    return data;
  };
  const update = () => {
    save2("look." + driver.secret, driver.design);
    api.remodel();
  };
  function choose(i) {
    api.choose(i);
    $2("circuit").value = i;
    $2("trackInfo").textContent = courses[i].feature;
    $2("mapName").replaceChildren(make("small", !isClassic(i) ? "CIRCUIT  0" + (tourIds.indexOf(i) + 1) + "  /  0" + tourIds.length : "CLASSIC"), make("span", courses[i].name));
    $2("description").textContent = page === "story" ? legends[i] + "  Finish \u2605   Top 3 \u2605\u2605   Win \u2605\u2605\u2605" : courses[i].feature;
    for (const [j, el] of Array.from($2("storyPath").children).entries()) el.setAttribute("aria-pressed", j === i);
  }
  function fill(which) {
    page = which;
    const story = page === "story", classic = page === "original", social = page === "friends";
    tabs(["free", "story", "original"], which);
    document.body.classList.toggle("story", story);
    $2("storyPath").hidden = !story;
    $2("storyPath").replaceChildren();
    $2("single").insertBefore($2("raceOptions"), $2("drive"));
    if (social) $2("hostOptions").append($2("raceOptions"));
    $2("circuit").replaceChildren();
    const results2 = stars(), current2 = api.track();
    (story ? [...tours.keys()] : menuIds).forEach((i) => {
      const c = courses[i];
      if (!social && classic !== isClassic(i)) return;
      const locked = story && i > 0 && !results2[i - 1];
      option($2("circuit"), (!isClassic(i) ? "0" + (tourIds.indexOf(i) + 1) + "   " : "Classic \u2022 ") + c.name + (locked ? "   \u2022 Locked" : ""), i);
      $2("circuit").lastChild.disabled = locked;
      if (story) {
        const btn = make("button", locked ? "\u2013" : String(i + 1));
        btn.disabled = locked;
        btn.append(make("small", "\u2605".repeat(results2[i]) + "\u2606".repeat(3 - results2[i])));
        btn.onclick = () => choose(i);
        $2("storyPath").append(btn);
      }
    });
    const valid = [...$2("circuit").options].find((o) => +o.value === current2 && !o.disabled);
    choose(valid ? current2 : classic ? 5 : story ? Math.min(4, results2.filter(Boolean).length) : 0);
    $2("drive").textContent = story ? "Race for stars" : "Race computer";
    $2("lapChoice").disabled = story;
    if (story) $2("lapChoice").value = "3";
    api.mode();
  }
  $2("circuit").onchange = (e) => choose(+e.target.value);
  for (const [id, delta] of [["prev", -1], ["next", 1]]) $2(id).onclick = () => choose(menuIds[(menuIds.indexOf(api.track()) + delta + menuIds.length) % menuIds.length]);
  $2("padsToggle").onclick = (e) => {
    const on = e.target.getAttribute("aria-pressed") !== "true";
    e.target.setAttribute("aria-pressed", on);
    e.target.textContent = on ? "Boosts on" : "Boosts off";
    api.boosts(on);
  };
  function pitch() {
    $2("pitch").setAttribute("aria-pressed", driver.pitch);
    $2("pitch").textContent = driver.pitch ? "Tilt pedals on" : "Tilt pedals off";
    api.mode();
  }
  $2("pitch").onclick = () => {
    driver.pitch = !driver.pitch;
    save2("pitch", driver.pitch);
    pitch();
  };
  function close() {
    $2("pit").hidden = true;
    document.body.classList.remove("editing", "story");
    api.turn(false);
    page = "free";
  }
  function open(garage) {
    document.body.classList.add("editing");
    $2("pit").hidden = false;
    $2("pit").scrollTop = 0;
    $2("single").hidden = garage;
    $2("workshop").hidden = !garage;
    $2("pitTitle").textContent = garage ? "GARAGE" : "SOLO";
    if (garage) {
      if (isClassic(api.track())) choose(0);
      $2("pilotName").value = driver.name;
      selectTab("heads");
      $2("garageMessage").textContent = "";
      $2("restoreKey").value = "";
    } else fill(isClassic(api.track()) ? "original" : "free");
  }
  $2("custom").onclick = () => open(true);
  $2("solo").onclick = $2("mapName").onclick = () => open(false);
  for (const id of ["free", "story", "original"]) $2(id).onclick = () => fill(id);
  $2("doneKart").onclick = $2("pitClose").onclick = close;
  $2("turnKart").onclick = () => api.turn();
  $2("pilotName").oninput = (e) => {
    setName(e.target.value);
    e.target.value = driver.name;
  };
  function selectTab(tab) {
    tabs(["heads", "paintShop", "wallet"], tab);
    $2("roster").hidden = tab !== "heads";
    $2("kit").hidden = tab !== "paintShop";
    $2("shop").hidden = tab !== "wallet";
    if (tab === "wallet") shop();
    if (tab === "paintShop") kit();
  }
  for (const id of ["heads", "paintShop", "wallet"]) $2(id).onclick = () => selectTab(id);
  const animals = ["Lion", "Fox", "Giraffe", "Panda", "Koala", "Tiger", "Rabbit", "Bluebird", "Raccoon", "Otter", "Bear", "Cat", "Elephant", "Meerkat"];
  function faces2() {
    $2("roster").replaceChildren();
    features[0].slice(1).forEach((name, i) => {
      const b = make("button", name), face = make("i", "");
      face.style.backgroundPosition = i % 5 * 25 + "% " + Math.floor(i / 5) * 100 / 3 + "%";
      b.prepend(face);
      b.title = name + " \xB7 " + (animals[i] || "Driver");
      b.setAttribute("aria-label", b.title);
      b.setAttribute("aria-pressed", driver.design[0] === i);
      b.onclick = () => {
        driver.design[0] = i;
        faces2();
        update();
      };
      $2("roster").append(b);
    });
  }
  faces2();
  function kit() {
    $2("kit").replaceChildren();
    features.forEach(([feature, ...values], i) => {
      if (!i) return;
      const label = make("label", feature), s = make("select", "");
      values.forEach((name, j) => {
        if (i === 2 && j >= 8 && driver.design[2] !== j && !(info?.paints & (j === 8 ? 1 : 2))) return;
        option(s, name, j);
      });
      s.value = driver.design[i];
      s.onchange = () => {
        driver.design[i] = +s.value;
        update();
      };
      label.append(s);
      $2("kit").append(label);
    });
  }
  async function shop(extra) {
    const message = $2("garageMessage");
    message.textContent = "Checking driver\u2026";
    try {
      info = await league(extra);
      $2("balance").textContent = info.coins + " coins  \xB7  " + info.all.pts + " pts  \xB7  " + info.all.laps * 10 + " XP";
      for (let i of [8, 9]) {
        const own = info.paints & (i === 8 ? 1 : 2), b = $2("buy" + i);
        b.textContent = features[2][i + 1] + "  \xB7  " + (own ? "Equip" : "25 coins");
        b.onclick = async () => {
          if (!own && !await shop({ action: "buy", colour: i })) return;
          driver.design[2] = i;
          update();
          message.textContent = "Paint equipped";
        };
      }
      message.textContent = "";
      return true;
    } catch (e) {
      message.textContent = e.message;
      return false;
    }
  }
  $2("backup").onclick = async () => {
    try {
      await navigator.clipboard.writeText(driver.secret);
      $2("garageMessage").textContent = "Private key copied";
    } catch {
      prompt("Save privately", driver.secret);
    }
  };
  $2("restore").onclick = async () => {
    const secret = $2("restoreKey").value.trim();
    if (!/^[a-f0-9]{32}$/.test(secret)) return $2("garageMessage").textContent = "Please check the key.";
    try {
      const saved = await league({ secret });
      if (!saved.name) throw Error("No saved online career yet.");
      if (!confirm("Load " + saved.name + " here? Save your current key first.")) return;
      driver.secret = secret;
      save2("id", secret);
      setName(saved.name);
      $2("pilotName").value = driver.name;
      driver.design = trimDesign(local2("look." + secret, null));
      update();
      faces2();
      $2("restoreKey").value = "";
      shop();
    } catch (e) {
      $2("garageMessage").textContent = e.message;
    }
  };
  async function scoreboard(extra = {}) {
    const id = ++request, msg = $2("rankNotice");
    msg.textContent = "Loading\u2026";
    try {
      const data = await league(extra);
      if (id !== request) return;
      info = data;
      msg.textContent = "";
      const { all, clubs, rows, more } = data;
      $2("clubIdentity").hidden = !!driver.name;
      $2("summary").textContent = (driver.name || "You") + "   \u2022   " + all.pts + " pts   \u2022   " + all.laps * 10 + " XP   \u2022   " + data.coins + " coins";
      $2("memberships").replaceChildren();
      for (const kind of ["crew", "team"]) {
        const club = clubs[kind], row2 = make("div", kind === "crew" ? "Group" : "Team");
        if (club) {
          const quit = make("button", "Leave");
          quit.onclick = () => scoreboard({ action: "leave", kind });
          row2.append(make("b", club.title + "   \xB7   " + club.code), quit);
        } else row2.append(make("span", "None yet"));
        $2("memberships").append(row2);
      }
      const table = make("table", ""), line = (cells, me = false) => {
        let tr = make("tr", "");
        cells.forEach((v) => tr.append(make("td", v)));
        if (me) tr.className = "mine";
        table.append(tr);
      };
      line(["#", "Driver", "Pts", "Races", "Wins", "Laps", "Avg lap", "XP"]);
      rows.forEach((v, i) => line([i + 1 + offset, v.name, v.pts, v.races, v.wins, v.laps, timeString(v.ms / v.laps), v.laps * 10], v.me));
      $2("leaders").replaceChildren(table);
      $2("earlier").hidden = offset === 0;
      $2("later").hidden = !more;
      if (!rows.length) $2("leaders").append(make("p", $2("scope").value !== "world" && !clubs[$2("scope").value] ? "Join a group or team above." : "No times yet. Finish a race with a friend to score."));
    } catch (e) {
      if (id === request) msg.textContent = e.message;
    }
  }
  function pageRank(page2) {
    $2("ranking").hidden = false;
    tabs(["career", "weekly", "clubs"], page2);
    $2("tables").hidden = page2 === "clubs";
    $2("clubForm").hidden = page2 !== "clubs";
    offset = 0;
    weekly = page2 === "weekly";
    scoreboard();
  }
  $2("clubNick").oninput = (e) => {
    setName(e.target.value);
    e.target.value = driver.name;
  };
  $2("league").onclick = () => pageRank("career");
  for (const x of ["career", "weekly", "clubs"]) $2(x).onclick = () => pageRank(x);
  $2("closeRank").onclick = () => {
    $2("ranking").hidden = true;
    request++;
  };
  $2("scope").onchange = () => {
    offset = 0;
    scoreboard();
  };
  $2("earlier").onclick = () => {
    offset = Math.max(0, offset - 25);
    scoreboard();
  };
  $2("later").onclick = () => {
    offset += 25;
    scoreboard();
  };
  for (const action of ["make", "join"]) $2(action + "Club").onclick = () => scoreboard({ action: action === "make" ? "create" : "join", kind: $2("kind").value, title: $2("clubTitle").value, code: $2("clubCode").value.trim() });
  choose(new URLSearchParams(location.search).get("track") === "summit" ? SUMMIT : 0);
  pitch();
  return { close, sync: () => choose(api.track()), host: () => {
    close();
    fill("friends");
  }, get story() {
    return page === "story";
  }, get count() {
    return +$2("lapChoice").value;
  } };
}

// docs/landscape.js
var ink = 1978440;
var ivory = 16774357;
var snow = 15990271;
var red = 14562359;
var gold2 = 16759337;
var wood = 8798769;
var both = [-1, 1];
var sin = Math.sin;
var cos = Math.cos;
var ground = [7977017, 13529153, 9684528, 6461769, 14019839];
var rock = [5993602, 12010539, 2521698, 6639218, 6396622];
var lagoon = [560832, 4220785, 573382, 4876703, 2133943];
function plane(g, c, a, b, d, e, material = -1) {
  quad(g, c, a, b, d, e).gloss = material;
}
function tree(g, id, h, r2) {
  const pine2 = id === 4 || id === 0;
  cyl(g, wood, 0, 0.3 * h, 0, 0.042 * h, h * 0.72, 0.023 * h, 7);
  if (pine2) {
    for (let i = 0; i < 4; i++) {
      const y = h * (0.36 + 0.155 * i), w = h * (0.237 - i * 0.034);
      cyl(g, [1200708, 1207382, 2261586, 5350466][i], 0, y, 0, w, h * 0.384, 0, 9);
      if (id === 4) cyl(g, snow, 0, y + 0.05 * h, 0, w * 0.94, h * 0.31, 0, 9);
    }
  } else if (id === 1) {
    cyl(g, 1542510, 0, h * 0.47, 0, 0.084 * h, 0.96 * h, 0.08 * h, 9);
    ball(g, 6336087, 0, h * 0.95, 0, 0.092 * h, 0.11 * h, 0.09 * h, 0, 7);
    for (let k of both) {
      let y = (0.3 + r2() * 0.24) * h;
      rod(g, 3774054, [0, y, 0], [k * 0.247 * h, y + 0.12 * h, 0], 0.064 * h);
      cyl(g, 4695382, k * 0.244 * h, y + 0.205 * h, 0, 0.072 * h, 0.25 * h, 0.058 * h, 7);
      ball(g, red, k * 0.244 * h, y + 0.34 * h, 0, h * 0.046, h * 0.064, h * 0.052, 0, 6);
    }
  } else if (id === 2) {
    rod(g, 11232054, [0, 0, 0], [0.15 * h, h, 0], 0.04 * h);
    const crown = group(g, h * 0.15, h, 0);
    for (let i = 0; i < 10; i++) {
      const leaf = group(crown);
      leaf.rotation.y = TAU * i / 10;
      const y = (0.05 + r2() * 0.2) * h, z = -h * (0.38 + r2() * 0.21);
      for (const k of both) faces(
        leaf,
        [5088563, 11065131, 1344081, 5487429][(i + (k > 0)) % 4],
        [[0, 0, 0], [0, y, z * 0.53], [k * h * 0.105, y - h * 0.073, z * 0.53], [0, y - h * 0.25, z]],
        [0, 1, 2, 1, 2, 3]
      );
    }
    for (let i of both) ball(crown, 9589281, 0.06 * i * h, -0.034 * h, 0, 0.068 * h, 0.082 * h, 0.064 * h, 0, 7);
  } else {
    for (let i = 0; i < 7; i++) {
      const a = TAU * i / 7, x = h * 0.24 * cos(a), z = h * 0.24 * sin(a), y = h * (0.63 + r2() * 0.28);
      rod(g, 5320256, [0, 0.28 * h, 0], [x, y, z], 0.025 * h);
      ball(g, [16091053, 16759502, 16763604][i % 3], x, y, z, h * 0.252, h * 0.175, h * 0.24, 0.025, 8);
    }
    ball(g, 16766689, 0, h * 0.94, 0, h * 0.29, h * 0.198, h * 0.28, 0, 9);
  }
}
function cliff(g, id, h, w, r2) {
  const rings = id === 1 ? [[1, 0], [0.74, 0.28], [0.7, 0.32], [0.68, 0.59], [0.57, 0.61], [0.53, 0.93], [0.55, 0.95], [0.49, 1], [0, 1]] : [[1, 0], [0.69, 0.32], [0.33, 0.7], [0.24, 0.78], [0, 1]];
  const colours2 = id === 1 ? [12407092, 16089669, 13256739, 16757348, 11685432, 7945532, 15823673, 16759409] : [rock[id], rock[id], id === 0 || id === 4 ? 13430271 : ground[id], id === 0 || id === 4 ? snow : ground[id]];
  const sides2 = 11, shift = r2() * 0.38 - 0.19, steps = [];
  for (let j = 0; j < rings.length; j++) {
    const [radius, t] = rings[j], row2 = [];
    for (let i = 0; i < sides2; i++) {
      const a = TAU * i / sides2, s = radius * w * (0.89 + 0.2 * r2());
      row2.push([s * cos(a) + shift * t * w, (t + (id !== 1 && j > 0 && j < 4 ? r2() * 0.115 : 0)) * h, s * sin(a)]);
    }
    if (j) for (let i = 0; i < sides2; i++) {
      let k = (i + 1) % sides2;
      faces(g, colours2[j - 1], [steps[i], row2[i], row2[k], steps[k]], [0, 1, 2, 0, 2, 3], 0);
    }
    steps.splice(0, steps.length, ...row2);
  }
}
function chalet(g, id) {
  const shrine = id === 3;
  for (let j = 0; j < (shrine ? 4 : 1); j++) {
    const s = 1 - j * 0.137, p = group(g, 0, j * 3.91, 0);
    p.scale.set(s, 1, s);
    box(p, shrine ? red : wood, 0, 2.2, 0, 8, 5.2, 6);
    box(p, ivory, 0, 3.34, 0, 8.05, 2.6, 6.07);
    for (let k of both) {
      for (let i = -3; i <= 3; i += 2) {
        box(p, ink, i, 3.38, k * 3.07, 1.38, 1.67, 0.16);
        for (let a of both) box(p, shrine ? gold2 : 8510191, i + a * 0.296, 3.39, k * 3.18, 0.47, 1.34, 0.1);
      }
      box(p, wood, 0, 2.41, k * 3.57, 8.73, 0.17, 0.18);
      for (let i = -4; i <= 4; i++) box(p, wood, i, 1.91, k * 3.57, 0.11, 1, 0.11);
      box(p, shrine ? 2438226 : id === 4 ? snow : red, k * 2.48, 5.03, 0, 5.61, 0.39, 8.37).rotation.z = -k * 0.362;
      box(p, shrine ? gold2 : ink, k * 4.96, 4.14, 0, 0.36, 0.32, 8.55);
      box(p, wood, k * 3.94, 2.3, 0, 0.27, 4.61, 6.39);
    }
    if (!shrine) box(p, wood, 2.57, 5.2, 1, 0.89, 2.63, 0.98);
  }
}
function yacht(p, tone) {
  ball(p, snow, 0, 0.29, 0, 1.4, 0.94, 3.8, 0.15, 12);
  box(p, ink, 0, 0.66, 0, 2.65, 0.26, 5.33);
  rod(p, ink, [0, 0.82, 0], [0, 10, 0], 0.061);
  for (let k of both) {
    const z = k * 3.1, y = k > 0 ? 8.9 : 7.25;
    for (let i = 0; i < 4; i++) {
      const f = i / 4, t = f + 0.25;
      plane(p, i === 2 ? tone : ivory, [0, 1.36 + f * y, 0], [0.33 * sin(PI * f), 1.36 + f * y, z * (1 - f)], [0.33 * sin(PI * t), 1.36 + t * y, z * (1 - t)], [0, 1.36 + t * y, 0]);
    }
  }
}
function beacon(p) {
  for (let j = 0; j < 5; j++) cyl(p, j % 2 ? red : snow, 0, 1.6 + 3.2 * j, 0, 3.68 - 0.35 * j, 3.24, 3.33 - 0.35 * j, 18);
  cyl(p, ink, 0, 16, 0, 3, 0.55, 3, 18);
  cyl(p, gold2, 0, 17.65, 0, 1.86, 3, 1.86, 12, -1);
  for (let i = 0; i < 8; i++) box(p, ink, 1.87 * cos(i * PI / 4), 17.5, 1.87 * sin(i * PI / 4), 0.17, 3, 0.17);
  cyl(p, red, 0, 20, 0, 2.75, 2.5, 0, 16);
}
function festival(g) {
  for (let k of both) {
    cyl(g, red, k * 7.2, 4, 0, 0.42, 8, 0.32);
    cyl(g, ink, k * 7.2, 0.46, 0, 0.62, 0.96);
    for (let j = 0; j < 3; j++) {
      let x = k * (3 + j * 1.28);
      rod(g, ink, [x, 6, 0], [x, 5.4, 0], 0.03);
      ball(g, j % 2 ? red : gold2, x, 5.37, 0, 0.33, 0.47, 0.33, -1, 10);
    }
  }
  box(g, red, 0, 6.14, 0, 17.4, 0.45, 0.6);
  box(g, red, 0, 7.34, 0, 19.4, 0.86, 0.88);
  box(g, ink, 0, 7.92, 0, 19.7, 0.39, 1.2);
  box(g, gold2, 0, 6.81, 0, 1, 0.96, 1.11);
}
function bridge(root, start, end, id) {
  const c = id === 1 ? 7352889 : 14563381;
  for (let k of both) {
    let last2;
    for (let i = 0; i <= 24; i++) {
      const f = i / 24, s = start + (end - start) * f, arch = 2 + 10 * (2 * f - 1) ** 2;
      let p = frame(s).at(k * 7.92, arch).toArray();
      if (i % 12 === 0 || i === 24) {
        const tower = along(root, s, k * 7.92);
        box(tower, c, 0, -6, 0, 1.08, i === 12 ? 18 : 39, 1.35);
        if (i !== 12) {
          box(tower, c, -k * 7.92, 10.32, 0, 16, 0.78, 1.1);
          box(tower, ivory, 0, 12.54, 0, 1.13, 0.69, 1.39);
          ball(tower, gold2, 0, 13.71, 0, 0.42, 0.42, 0.42, -1, 9);
        }
      }
      if (last2) rod(root, c, last2, p, 0.17);
      rod(root, ink, p, frame(s).at(k * 7.92, 0.29).toArray(), 0.062);
      last2 = p;
    }
  }
}
function landscape(root, id) {
  let seed3 = 7228 + id * 921;
  const r2 = () => (seed3 = Math.imul(1664525, seed3) + 1013904223 >>> 0) / 4294967296;
  const accent = tours[id].accent, land = ground[id], sea2 = lagoon[id];
  const N = Math.round(length / 1.52), size2 = length / N;
  const bridgeStart = [0.68, 0.32, 0.78, 0.59, 0.27][id] * length, bridgeEnd = bridgeStart + 71;
  const lake = (u) => id === 0 ? u < 0.19 || u > 0.88 : id === 2 ? u < 0.21 || u > 0.74 : id === 4 && u > 0.66;
  let road;
  function edge(s, k) {
    const f = frame(s), u = s / length, wet = fordDistance(s) < 13;
    const span2 = s > bridgeStart && s < bridgeEnd;
    let shore = k === -1 && lake(u);
    let far = shore || span2 || wet ? -2.1 : 1.4 + 1.6 * sin(s * 0.099);
    return [f.at(k * 8.3, -0.06), f.at(k * 10.6, span2 ? -2 : -0.24), f.at(k * 16, far).setY(span2 || wet || shore ? -3 : f.pos.y + far), f.at(k * 25, -0.5).setY(span2 || wet || shore ? -3 : f.pos.y - 0.8), f.at(k * 27).setY(-7)];
  }
  for (let i = 0; i < N; i++) {
    let band = function(x, y, h, d, c, mat = -1) {
      plane(road, c, a.at(x, h).toArray(), a.at(y, d).toArray(), b.at(y, d).toArray(), b.at(x, h).toArray(), mat);
    };
    if (i % 18 === 0) road = group(root);
    let s = i * size2, a = frame(s), b = frame(s + size2), wet = fordDistance(s + size2 * 0.5) < 12;
    band(-6.3, 6.3, 0, 0, id === 4 ? 6846359 : id === 1 ? 6705242 : 5396850, -1.25);
    if (wet) {
      for (let j = -4; j < 4; j++) {
        let x = j * 2, z = x + 2;
        band(x, z, 0.03 + depthAt(s, x) * 0.14, 0.03 + depthAt(s, z) * 0.14, depthAt(s, x) > 0.56 ? 2132662 : 5362399, -1.42);
      }
      for (let j = 0; j < 6; j++) {
        const x = 16 * r2() - 8;
        box(road, snow, ...a.at(x, 0.06 + depthAt(s, x) * 0.14).toArray(), 0.34 + r2(), 0.019, 0.066, 0, -1).rotation.y = a.yaw;
      }
    } else if (i % 6 === 0) band(-0.069, 0.069, 0.021, 0.021, 13030621);
    for (const k of both) {
      const row2 = edge(s, k), next = edge(s + size2, k);
      for (let j = 0; j < 4; j++) plane(road, j === 3 ? rock[id] : land, row2[j].toArray(), row2[j + 1].toArray(), next[j + 1].toArray(), next[j].toArray(), -1.25);
      band(k * 5.91, k * 6.09, 0.022, 0.022, ivory);
      band(k * 6.22, k * 6.89, 0.018, 0.106, i % 4 < 2 ? ivory : accent);
      band(k * 6.89, k * 8.44, 0.106, 0, id === 4 ? snow : 11438439);
      band(k * 8.24, k * 8.24, -0.16, 0.252, ink);
      if (!wet) {
        band(k * 8.24, k * 8.24, 0.245, 0.61, i % 10 < 5 ? accent : ivory);
        band(k * 8.24, k * 8.51, 0.61, 0.62, 15267322);
        if (i % 3 === 0) band(k * 8.23, k * 8.23, 0.317, 0.534, ink);
      }
    }
    if (i % 18 === 17 || i === N - 1) batch(road).range = 207;
  }
  gantry(root);
  const span = group(root);
  bridge(span, bridgeStart, bridgeEnd, id);
  batch(span);
  const water2 = group(root);
  for (let x = -360; x <= 580; x += 36) for (let z = -390; z <= 390; z += 36)
    plane(water2, sea2, [x, -1.76, z], [x + 36, -1.76, z], [x + 36, -1.76, z + 36], [x, -1.76, z + 36], -1.42);
  batch(water2);
  for (let i = 0; i < 65; i++) {
    const a = i * 2.39996, x = 115 + (187 + 92 * r2()) * cos(a), z = -30 + (162 + 91 * r2()) * sin(a);
    const distance = Math.sqrt(d2(x, z));
    if (distance < 28) continue;
    const g = group(root, x, -6, z);
    cliff(g, id, 22 + r2() * (id === 2 ? 34 : 91), Math.min(distance - 8, 31 + r2() * 38), r2);
    batch(g);
  }
  for (let i = 0; i < 24; i++) {
    const g = group(root, 110 + 180 * cos(i * 2.4), 37 + 39 * r2(), -24 + 172 * sin(i * 2.4));
    for (let j = 0; j < 6; j++) ball(g, id === 3 ? 16768987 : 16776691, j * 6, 3 * r2(), 6 * r2(), 7 + 4 * r2(), 2 + 5 * r2(), 6, -1, 8);
    batch(g);
  }
  for (let s = 0; s < length; s += 5 + r2() * 3.7) {
    const u = s / length, ford = fordDistance(s) < 16;
    if (s > bridgeStart - 2 && s < bridgeEnd + 2) continue;
    for (const k of both) {
      let g = group(root), f = frame(s);
      if (!ford && !(k === -1 && lake(u))) {
        const x = 12.5 + r2() * 2.5, p = f.at(k * x);
        if (d2(p.x, p.z) < 108) continue;
        const obj = group(g, p.x, Math.max(-1.85, Math.min(f.pos.y, p.y) - 1.1), p.z);
        obj.rotation.y = f.yaw + r2();
        const mountain2 = id === 0 && u > 0.24 && u < 0.66 || id === 1 || id === 4 && u < 0.59 || id === 2 && u > 0.265 && u < 0.48;
        if (mountain2 && r2() < 0.51) {
          obj.position.y -= 6;
          cliff(obj, id, 11 + 16 * r2(), 4.9 + r2() * 2, r2);
        } else {
          if (id !== 1 && r2() < 0.15) {
            obj.rotation.y = f.yaw - k * PI / 2;
            chalet(obj, id);
          } else tree(obj, id, id === 1 ? 3 + r2() * 4 : 6 + r2() * 8, r2);
          const a = group(g, ...f.at(k * 9.8, -0.42).toArray());
          for (let j = 0; j < 3; j++) ball(a, id === 4 ? snow : id === 1 ? 16291920 : id === 3 ? 16158897 : j % 2 ? 4557865 : 7649066, r2() - 0.5, r2() * 0.54, r2() * 2, 0.53 + r2(), r2() + 0.33, 0.88, 0.01, 6);
        }
      } else if (ford) {
        const p = along(g, s, k * 9.4);
        box(p, red, 0, 1, 0, 0.14, 2, 0.14);
        box(p, snow, 0, 1.72, 0, 0.16, 0.29, 0.16);
        ball(p, 16765242, 0, 2.1, 0, 0.24, 0.24, 0.24, -1, 8);
      } else if (r2() < 0.53) {
        const p = along(g, s, k * 9.82, -0.14);
        for (let j = -2; j < 3; j++) cyl(p, 3498821, j * 0.36, 0.28, 0, 0.07, 0.68 + r2(), 0, 5);
      }
      if (g.children.length) batch(g).range = 128;
    }
  }
  if (id === 0 || id === 2 || id === 4) {
    for (let j = 0; j < 9; j++) {
      const g = group(root, -31 - r2() * 44, -1.76, j * 17 - 76);
      if (id === 4) cliff(g, 4, 5 + r2() * 12, 6, r2);
      else if (j === 2) {
        cyl(g, rock[id], 0, 0, 0, 9, 3, 6, 10);
        beacon(g);
      } else {
        g.rotation.y = r2() * 4;
        yacht(g, [accent, red, gold2][j % 3]);
      }
      batch(g);
    }
    if (id === 0 || id === 2) for (let s of [31, 52]) {
      const g = along(root, s, -17);
      for (let j = -9; j < 10; j++) box(g, j % 2 ? 11235400 : 12023890, j * 0.9, -0.62, 0, 0.87, 0.26, 3.5);
      for (let j = -2; j <= 2; j++) for (let k of both) cyl(g, wood, j * 4, -1.42, k * 1.63, 0.18, 3.24);
      batch(g);
    }
  }
  if (id === 3) for (const s of [44, 59, 74, 215, 227, 505, 735, 751, 767, 920]) batchGate(s);
  function batchGate(s) {
    const g = along(root, s);
    festival(g);
    batch(g);
  }
  if (id === 1 || id === 4) for (let s of id === 1 ? [65, 214, 442, 791] : [128, 392, 523, 546]) {
    const g = along(root, s), c = id === 1 ? 12866349 : 10283519;
    for (let k of both) {
      cliff(group(g, k * 12, -6, 0), id, 19, 5.7, r2);
      rod(g, c, [k * 10, 3, 0], [k * 6.52, 10, 0], 2.35, 0.02, 7);
    }
    for (let i = -3; i <= 3; i++) ball(g, i % 2 ? c : rock[id], i * 2.54, 11 - i * i * 0.167, 0, 3.28, 2.8 + r2(), 4.46, 0, 7);
    batch(g);
  }
  const boats = [];
  if (id === 0 || id === 2) {
    for (let j = 0; j < 3; j++) {
      const boat = group(root, -17 - 13 * j, -1.74, -54 - 17 * j);
      yacht(boat, [red, gold2, accent][j]);
      boats.push(batch(boat));
    }
  }
  const flakes = [];
  if (id === 3 || id === 4) {
    for (let i = 0; i < 5; i++) {
      const layer = group(root);
      for (let n = 0; n < 35; n++) {
        const flake = ball(
          layer,
          id === 3 ? n % 2 ? 16761309 : 16747182 : 15924479,
          r2() * 38 - 19,
          r2() * 10,
          r2() * 40 - 20,
          id === 3 ? 0.102 : 0.048,
          0.028,
          0.04,
          -1,
          5
        );
        flake.rotation.z = n * 1.6;
      }
      flakes.push(batch(layer));
    }
  }
  for (const s of [19, 27, 35, length - 12, length - 25, length - 38]) {
    for (let k of both) {
      if (id === 0 && k === -1 && s < 40) continue;
      const g = along(root, s, k * 9.4);
      rod(g, ink, [0, -1, 0], [0, 4.8, 0], 0.06);
      box(g, ivory, k * 0.54, 4.68, 0, 1.29, 0.075, 0.075);
      for (let i = 0; i < 7; i++) {
        const z = 0.082 * sin(i * 0.9), c = i === 1 || i === 5 ? ivory : i === 4 ? ink : accent;
        box(g, c, k * 0.64, 4.36 - i * 0.421, z, 1.09, 0.441, 0.055);
      }
      batch(g);
    }
  }
  const moving = [];
  for (let i = 0; i < 5; i++) {
    const p = group(root, 100 + 99 * cos(i * 2.4), 34 + i * 5, -31 + 73 * sin(i * 2.4));
    if (id === 4) {
      for (let k of both) rod(p, snow, [0, 0, 0], [k * 2, 1, 0], 0.12);
    } else {
      ball(p, [red, gold2, accent, 16741011, 3830527][i], 0, 0, 0, 5, 6.3, 5, 0.09, 14);
      ball(p, ivory, 0, 0, 0, 5.08, 1.64, 5.08, 0.036, 14);
      for (let k of both) rod(p, ink, [k * 2, -5, 0], [k * 0.84, -8, 0], 0.082);
      box(p, wood, 0, -8.31, 0, 2.35, 1.54, 2.26);
    }
    moving.push(batch(p));
  }
  const spray2 = [];
  if (tours[id].ford) for (let k of both) {
    const g = group(root);
    for (let i = 0; i < 32; i++) ball(g, i % 3 ? snow : 6743295, k * (1 + r2() * 0.6), 0.1 + r2() * 0.67, 0.32 + r2() * 1.38, 0.043, 0.069, 0.13, -1, 5);
    spray2.push(batch(g));
  }
  return { update(t, q2) {
    boats.forEach((p, i) => {
      p.position.y = -1.7 + 0.134 * sin(1.42 * t + i);
      p.rotation.set(0.021 * sin(t + i), 1.19 + i * 0.77, 0.097 * sin(i + t * 0.96));
    });
    if (flakes.length) {
      const eye = frame(q2.s + 9).at(q2.x);
      flakes.forEach((p, i) => {
        const phase = t * 0.6 + i * 2;
        p.position.set(Math.round(eye.x / 40) * 40 + sin(phase) * 1.8, eye.y + 4 - (t * 1.12 + i * 2) % 10, Math.round(eye.z / 40) * 40 + cos(phase) * 2);
      });
    }
    moving.forEach((p, i) => {
      p.position.y = 34 + i * 5 + sin(t * 0.57 + i) * 1.68;
      p.rotation.y = t * 0.15;
    });
    spray2.forEach((p, i) => {
      p.visible = depthAt(q2.s, q2.x) > 0.03 && q2.speed > 1;
      if (p.visible) {
        const f = frame(q2.s);
        p.position.copy(f.at(q2.x, 0.03));
        p.rotation.y = f.yaw;
        p.scale.y = 0.5 + depthAt(q2.s, q2.x) * (0.88 + sin(t * 21 + i) * 0.51);
      }
    });
  } };
}

// docs/summit.js
var { cos: cos2, sin: sin2, abs } = Math;
var sides = [-1, 1];
var ink2 = 1385017;
var blue = 2377062;
var ivory2 = 16773589;
var steel = 8427693;
var red2 = 15811365;
var gold3 = 16760876;
var cyan = 5701617;
var water = -29;
function ribbon(g, c, a, b, d, e, m = -1) {
  quad(g, c, a.toArray(), b.toArray(), d.toArray(), e.toArray()).gloss = m;
}
var bridge2 = (s) => s > 574 && s < 932;
var snow2 = (s) => s > 378 && s < 617;
var bowl = (s) => s > 159 && s < 264 || s > 287 && s < 410;
var horizon = (s) => s > 437 && s < 582;
function foot(s, k) {
  const f = frame(s), edge = f.at(8.58 * k, -0.24);
  const outward = V(-f.dir.z, 0, f.dir.x).normalize().multiplyScalar(k);
  const high = sin2(s * 0.071) * 0.65 + sin2(s * 0.24) * 0.42;
  const bare = bridge2(s) || horizon(s) && k === 1;
  return [
    edge,
    edge.clone().addScaledVector(outward, 3).add(V(0, bare ? -1.65 : 0.08 + high * 0.4, 0)),
    edge.clone().addScaledVector(outward, 8 + high).add(V(0, bare ? -5 : high * 1.81, 0)),
    edge.clone().addScaledVector(outward, 13 + high).setY(bare ? water - 8 : edge.y - 8 + high * 3),
    edge.clone().addScaledVector(outward, 16 + high * 2).setY(water - 9)
  ];
}
function roads(root) {
  const n = Math.round(length / 1.18), step = length / n;
  let g;
  for (let i = 0; i < n; i++) {
    let band = function(x, y, h, z, c, m = -1) {
      ribbon(g, c, a.at(x, h), a.at(y, z), b.at(y, z), b.at(x, h), m);
    };
    if (i % 24 === 0) g = group(root);
    const s = step * i, d = s - lip, a = frame(s), b = frame(s + step), lane = bowl(s), fly = bridge2(s);
    const road = lane ? 9077904 : fly ? 4609901 : 5527659;
    band(-6.14, 6.14, 0, 0, road, -1.25);
    for (const k of sides) {
      if (lane) {
        band(k * 5.9, k * 6.16, 0.012, 0.012, 6512234);
        band(k * 3.21, k * 3.25, 0.013, 0.013, 6645369);
        if (i % 3 === 0) band(k * 0.026, k * 6.12, 0.015, 0.015, 7171195);
      } else {
        band(k * 3.05, k * 4.47, 9e-3, 9e-3, fly ? 4215142 : 5264486, -1.25);
        if (i % 8 < 3 && abs(d) > 23) band(k * 1.96, k * 2.06, 0.022, 0.022, 14933456);
      }
      band(5.77 * k, 5.96 * k, 0.023, 0.023, ivory2);
      band(6.12 * k, 6.81 * k, 3e-3, 0.122, i % 4 < 2 ? red2 : ivory2);
      band(6.81 * k, 8.41 * k, 0.11, -0.012, fly ? 2701134 : 12157524, -1.25);
      if (fly || lane) band(k * 7.1, k * 7.19, 0.12, 0.12, gold3);
      band(8.2 * k, 8.2 * k, -0.43, 0.33, ink2);
      band(8.2 * k, 8.2 * k, 0.326, 0.594, fly ? steel : lane ? i % 8 < 4 ? gold3 : ink2 : i % 8 < 4 ? ivory2 : red2);
      band(8.2 * k, 8.54 * k, 0.594, 0.594, ivory2);
      band(8.54 * k, 8.54 * k, 0.594, -0.32, blue);
      if (i % 4 === 0) {
        const post = along(g, s, k * 8.32);
        box(post, ink2, 0, 0.41, 0, 0.29, 1.09, 0.22);
        box(post, abs(d) < 25 ? cyan : gold3, 0, 0.86, 0, 0.312, 0.162, 0.241, 0, -1);
      }
      if (fly) {
        band(8.51 * k, 8.51 * k, -0.28, -1.75, blue);
        band(8.57 * k, 8.57 * k, -1.78, -1.5, red2);
        band(8.34 * k, 8.34 * k, 0.87, 0.95, ink2);
      } else {
        const a2 = foot(s, k), b2 = foot(s + step, k);
        const turf = snow2(s) ? 14742527 : s > 960 ? 10075460 : 6793043;
        for (let j = 0; j < 4; j++) ribbon(g, j < 2 ? turf : j === 2 ? 6578298 : 5262700, a2[j], a2[j + 1], b2[j + 1], b2[j], j < 2 ? -1.25 : -1);
      }
      if (d >= -15 && d < 0.15) {
        band(k * 0.045, k * 6.03, 0.058, 0.058, 1454931, -1.25);
        band(k * 5.59, k * 5.89, 0.095, 0.095, cyan);
        band(k * 5.09, k * 5.36, 0.095, 0.095, red2);
        if (i % 3 === 0) {
          const t = frame(s + 2.23), e = frame(s + 1.04), h = frame(s + 3.28);
          ribbon(g, d > -6 ? gold3 : cyan, a.at(k * 4.91, 0.117), t.at(0, 0.117), h.at(0, 0.117), e.at(k * 4.91, 0.117));
        }
      }
      if (d > 14 && d < 84 && i % 5 < 2) band(k * 4.91, k * 5.41, 0.034, 0.034, 9101797);
    }
    if (fly) band(-8.55, 8.55, -1.51, -1.51, ink2);
    if (i % 24 === 23 || i === n - 1) batch(g).range = 306;
  }
  gantry(root);
}
function mountains(root, r2) {
  function massif(x, z, w, top, near = false) {
    const g = group(root, x, water - 4, z), h = top - water + 4, lean = r2() * 0.48 - 0.24;
    const N = 13, phase = r2() * TAU, weights = Array.from({ length: N }, () => 0.74 + r2() * 0.29);
    let lower;
    for (let j = 0; j <= 6; j++) {
      const pts = weights.map((weight, i) => {
        const a = phase + i / N * TAU + j * 0.021, t = [0, 0.19, 0.37, 0.55, 0.69, 0.82, 1][j];
        const y = t + (j && j < 6 ? (r2() - 0.45) * (j === 4 ? 0.22 : 0.12) : 0);
        const radius = weight * w * (1 - t) * (1 + r2() * 0.24);
        return V(cos2(a) * radius + lean * t * w, y * h, sin2(a) * radius);
      });
      if (j) for (let i = 0; i < N; i++) {
        const k = (i + 1) % N;
        let palette = near ? [3425121, 4936304, 5660796, 6648203, 11785444, 15136511] : [4798548, 5917545, 7494008, 6642300, 11910870, 16769231];
        const lit = sin2(phase + (i + 0.5) / N * TAU) > 0.23;
        const c = j > 4 && top < 67 ? 5857401 : lit ? palette[j - 1] : [3421263, 4406880, 5067127, 6118278, 9020360, 12178926][j - 1];
        faces(g, c, [lower[i], pts[i], pts[k], lower[k]].map((p) => p.toArray()), [0, 1, 2, 0, 2, 3], 3e-3);
      }
      lower = pts;
    }
    batch(g);
  }
  for (let i = 0; i < 66; i++) {
    const a = i * 2.39996, x = 118 + (232 + 114 * r2()) * cos2(a), z = -13 + (249 + 94 * r2()) * sin2(a);
    const w = Math.min(Math.sqrt(d2(x, z)) * 0.73, 67 + r2() * 69);
    if (w > 20) massif(x, z, w, 55 + r2() * 134);
  }
  for (const m of [[40, -133, 24, 77], [107, -117, 19, 101], [59, -36, 33, 48], [145, -26, 44, 73], [184, -119, 24, 109], [-55, -70, 40, 86], [-60, 95, 31, 27], [182, 66, 33, 28], [79, 65, 30, 24], [135, 235, 82, 86], [359, 87, 68, 105], [314, -161, 44, 125]]) massif(...m, true);
  const lake = group(root);
  for (let x = -330; x < 590; x += 35) for (let z = -445; z < 445; z += 35)
    ribbon(lake, 1408928, V(x, water, z), V(x + 35, water, z), V(x + 35, water, z + 35), V(x, water, z + 35), -1.42);
  batch(lake);
}
function conifer(g, h, r2, frost, autumn) {
  cyl(g, 5976880, 0, 0.32 * h, 0, 0.041 * h, h * 0.65, 0.029 * h, 6);
  const tint = frost ? [2508136, 3957107, 5600900, 7444120] : autumn ? [9844263, 13518118, 15895587, 16761651] : r2() < 0.5 ? [1132620, 1204309, 2261323, 7122505] : [1129033, 1332556, 1667151, 4823383];
  for (let i = 0; i < 4; i++) {
    const y = (0.373 + i * 0.154) * h, w = (0.24 - i * 0.034) * h;
    cyl(g, tint[i], 0, y, 0, w, h * 0.39, 6e-3 * h, 8);
    if (frost) cyl(g, 15334143, 0, y + 0.057 * h, 0, w * 0.92, h * 0.325, 2e-3 * h, 8);
  }
}
function hillside(root, r2) {
  for (let s = 1; s < length; s += 4.2 + r2() * 3.2) {
    if (bridge2(s)) continue;
    const g = group(root), a = frame(s);
    for (let k of sides) {
      const x = 11.5 + 3 * r2(), p = foot(s, k)[1];
      if (d2(p.x, p.z) < 9.9 ** 2) continue;
      if (horizon(s) && k === 1) continue;
      const obj = group(g, p.x, p.y - 1.34, p.z);
      if (s > 997 && s < 1240 && r2() < 0.25 || s > 20 && s < 75 && k === 1 && r2() < 0.3) {
        obj.rotation.y = a.yaw - k * PI / 2;
        obj.scale.setScalar(0.76);
        chalet(obj, 0);
      } else if (s < 149 || s > 400 && s < 474 || s > 945 || bowl(s) && k === Math.sign(bend(s))) {
        conifer(obj, 6.5 + r2() * 8.1, r2, snow2(s), !snow2(s) && r2() < 0.47);
      } else {
        obj.rotation.y = r2() * 6;
        cyl(obj, snow2(s) ? 13822714 : 5460844, 0, 0.77, 0, 2.42, 2.4 + r2() * 3.2, 0.64 + r2(), 6);
      }
      if (!snow2(s) && r2() < 0.8) {
        const verge = foot(s, k)[0];
        const garden = group(g, verge.x + k * (a.right.x * 0.97), verge.y + 0.07, verge.z + k * (a.right.z * 0.97));
        for (let j = 0; j < 5; j++) {
          cyl(garden, j % 2 ? 4228944 : 7842113, r2() - 0.5, 0.16, r2() * 2, 0.16, 0.72 + r2() * 0.5, 0.01, 4);
          if (j % 2 === 0) ball(garden, j % 3 ? gold3 : ivory2, r2() - 0.5, 0.63, r2() * 1.43, 0.115, 0.114, 0.113, -1, 5);
        }
      }
    }
    if (g.children.length) batch(g).range = 150;
  }
}
function bridges(root) {
  let last2;
  for (let s = 582; s < 935; s += 24) {
    const f = frame(s), g = group(root), feet = [];
    for (const k of sides) {
      const start = f.at(k * 6.36, -1.24), base = start.clone().setY(water);
      feet.push(start);
      const tower = group(g, start.x, water, start.z);
      tower.rotation.y = f.yaw;
      const h = start.y - water;
      box(tower, 11750709, 0, h / 2, 0, 2.15, h, 2.8);
      box(tower, steel, 0, 3, 0, 3.67, 6, 3.64);
      box(tower, red2, 0, h - 3.3, 0, 2.76, 4.66, 3.42);
      for (let j = 0; j < h - 6; j += 11) box(tower, ink2, 0, h - 5 - j, 0, 2.27, 0.55, 2.91);
    }
    for (let j = 4; j < feet[0].y - water - 6; j += 12) {
      const a = feet[0].clone(), b = feet[1].clone();
      a.y -= j;
      b.y -= j;
      rod(g, blue, a.toArray(), b.toArray(), 0.38, 0, 6);
      for (let [u, v] of [[a, b], [b, a]]) rod(g, steel, u.toArray(), v.clone().add(V(0, -11, 0)).toArray(), 0.26, 0, 5);
    }
    if (last2) for (let j of [0, 1]) {
      const a = feet[j], b = last2[j], mid = a.clone().lerp(b, 0.5);
      mid.y -= 6;
      rod(g, red2, a.toArray(), mid.toArray(), 0.54, 0, 6);
      rod(g, red2, b.toArray(), mid.toArray(), 0.54, 0, 6);
    }
    last2 = feet;
    batch(g).range = 245;
  }
  for (let [s, e] of [[578, 672], [849, 921]]) {
    const g = group(root);
    for (let k of sides) {
      let last3;
      for (let i = 0; i <= 24; i++) {
        const u = i / 24, t = s + (e - s) * u, a = frame(t), v = a.at(8.42 * k, 2.1 + 12 * (2 * u - 1) ** 2);
        if (i === 0 || i === 24) {
          const p = along(g, t, k * 8.66);
          box(p, red2, 0, 5.36, 0, 1.53, 20.39, 1.62);
          box(p, ivory2, 0, 14.15, 0, 1.64, 1.29, 1.71);
          box(p, ink2, 0, 15.7, 0, 1.87, 0.48, 2.02);
          if (k === 1) {
            box(p, red2, -8.66, 11.6, 0, 17.36, 1.4, 1.49);
            box(p, ivory2, -8.66, 11.16, 0.76, 15.95, 0.15, 0.05);
            for (let side of sides) rod(p, red2, [-8.66 + side * 8.25, 7, 0], [-8.66 + side * 4.5, 11.42, 0], 0.42);
          }
        }
        if (last3) rod(g, 6169392, last3.toArray(), v.toArray(), 0.185, 0.04, 7);
        rod(g, steel, a.at(k * 8.43, 0.54).toArray(), v.toArray(), 0.069, 0.01, 5);
        last3 = v;
      }
    }
    batch(g);
  }
}
function flags(root) {
  for (let s of [32, 44, 56, 125, 147, 279, 427, 459, 488, 503, 522, 545, lip - 43, lip - 33, lip - 17, lip - 8, lip, lip + 21, lip + 42, lip + 63, 1007, 1123, 1210, length - 38]) {
    const gate2 = abs(s - lip) < 18;
    for (let k of sides) {
      const g = along(root, s, 8.47 * k), flag2 = gate2 ? cyan : snow2(s) ? red2 : gold3;
      g.rotation.x = 0;
      g.rotation.z = 0;
      box(g, ink2, 0, 2.78, 0, 0.13, 6.11, 0.13);
      if (gate2) {
        box(g, ink2, 0, 3.35, 0, 0.92, 6.75, 1.18);
        box(g, cyan, 0, 3.34, 0.61, 0.52, 6.61, 0.09, 0, -1);
        box(g, gold3, -k * 0.47, 3.34, 0, 0.08, 6.43, 0.81, 0, -1);
        box(g, ink2, -k * 1.31, 6.38, 0, 3.42, 0.86, 1.19).rotation.z = -k * 0.39;
        box(g, cyan, -k * 1.31, 6.39, 0.62, 3.38, 0.55, 0.086, 0, -1).rotation.z = -k * 0.39;
      } else {
        box(g, ink2, k * 0.91, 5.74, 0, 2.06, 0.09, 0.1);
        box(g, flag2, k * 0.97, 3.95, 0, 1.73, 3.5, 0.09, 0, -1);
        for (let side of sides) for (let j = 0; j < 3; j++)
          box(g, j === 2 ? ivory2 : ink2, k * 0.97 + side * 0.34, 3.04 + j * 0.79, 0.07, 0.97, 0.25, 0.073, 0, -1).rotation.z = -side * 0.71;
      }
      batch(g).range = 178;
    }
  }
}
function lift(root) {
  const fixed = group(root), cars = [], a = V(-18, 24, -55), mid = V(49, 91, -120), b = V(181, 122, -204);
  const span = (u, k) => (u < 0.5 ? a.clone().lerp(mid, 2 * u) : mid.clone().lerp(b, 2 * u - 1)).add(V(1.15 * k, -4 * sin2(PI * u * 2) ** 2, -1.62 * k));
  for (const u of [0, 0.5, 1]) {
    const p = span(u, 0), g = group(fixed, p.x, p.y, p.z);
    const h = p.y - water + 1;
    cyl(g, blue, 0, -h / 2, 0, 2.06, h, 0.76, 8);
    box(g, ink2, 0, 0, 0, 4, 1.06, 6.94);
    if (u !== 0.5) {
      box(g, ivory2, 0, -4.88, 0, 9, 5.76, 7);
      box(g, red2, 0, -1.91, 0, 10, 0.76, 8);
      for (let i = -2; i <= 2; i++) box(g, blue, i * 1.69, -4.29, 0, 1.41, 2.17, 7.18);
    }
  }
  for (let k of sides) {
    for (let j = 0; j < 40; j++) rod(fixed, ink2, span(j / 40, k).toArray(), span((j + 1) / 40, k).toArray(), 0.066, 0.02, 6);
    for (let j = 0; j < 4; j++) {
      const g = group(root);
      g.rotation.y = 0.637;
      rod(g, ink2, [0, 0, 0], [0, -1.83, 0], 0.083);
      box(g, k > 0 ? red2 : gold3, 0, -3.23, 0, 3.46, 3.23, 2.89, 0.39, 0.21);
      box(g, ink2, 0, -2.97, 0, 3.55, 1.77, 2.99, 0.35, 0.09);
      for (let side of sides) {
        box(g, 9491958, 0, -2.97, 1.499 * side, 2.86, 1.37, 0.06);
        box(g, ivory2, 0, -2.97, 1.54 * side, 0.122, 1.54, 0.072);
        box(g, 6725064, 1.788 * side, -2.97, 0, 0.063, 1.36, 2.21);
      }
      cars.push({ g: batch(g), k, j });
    }
  }
  batch(fixed);
  return (t) => cars.forEach(({ g, k, j }) => {
    const u = (t * 0.023 + j * 0.25) % 1;
    g.position.copy(span(k > 0 ? u : 1 - u, k));
    g.rotation.z = 0.048 * sin2(t * 1.7 + j);
  });
}
function energy(root, r2) {
  const blades = [];
  for (let [x, z, h] of [[211, -214, 95], [170, -213, 82], [132, -194, 69], [310, 57, 20], [310, 103, 9], [300, 162, 1]]) {
    const g = group(root, x, water, z), l = h - water;
    cyl(g, 14413298, 0, l / 2, 0, 2.32, l, 1.41, 11);
    box(g, red2, 0, l, 0, 4.15, 3.14, 5.11, 0.54);
    batch(g);
    const blade = group(root, x, h, z + 2.68);
    for (let i = 0; i < 3; i++) {
      const b = group(blade);
      b.rotation.z = TAU * i / 3;
      box(b, ivory2, 0, 10, 0, 1.57, 20, 0.82);
      box(b, red2, 0, 18.9, 0, 1.64, 2.61, 0.89);
    }
    ball(blade, ink2, 0, 0, 0, 2.31, 2.31, 1.4, 0.07, 10);
    blades.push(batch(blade));
  }
  const clouds2 = [];
  for (let j = 0; j < 27; j++) {
    const a = TAU * j / 27;
    const p = group(root, 120 + 287 * cos2(a), 49 + r2() * 85, -26 + 269 * sin2(a));
    for (let n = 0; n < 7; n++) ball(p, j % 2 ? 16774116 : 16767941, 7 * n, 4 * r2(), 9 * r2(), 10 + 5 * r2(), 3 + 6 * r2(), 8, -1, 8);
    clouds2.push(batch(p));
  }
  return (t) => blades.forEach((v, i) => v.rotation.z = t * 0.615 + i * 1.4);
}
function landingDust(root, r2) {
  const puffs = sides.map((k) => {
    const g = group(root);
    for (let i = 0; i < 11; i++) ball(g, i % 3 ? 15194831 : 16773570, k * (0.84 + r2() * 0.25), 0.12 + r2() * 0.17, 0.66 + r2() * 0.87, 0.065 + r2() * 0.109, 0.095, 0.19, -1, 6);
    return batch(g);
  });
  return (q2) => puffs.forEach((g, i) => {
    g.visible = q2.landing > 0.01;
    if (!g.visible) return;
    const u = 1 - q2.landing / 0.48, f = frame(q2.s - u * 4.7);
    g.position.copy(f.at(q2.x + (i ? 1 : -1) * u * 0.9, 0.12 + u * 0.44));
    g.rotation.set(f.pitch, f.yaw, f.bank, "YXZ");
    g.scale.setScalar(1 - u * 0.83);
  });
}
function summitWorld(root) {
  let seed3 = 18742;
  const r2 = () => (seed3 = Math.imul(1664525, seed3) + 1013904223 >>> 0) / 4294967296;
  roads(root);
  mountains(root, r2);
  hillside(root, r2);
  bridges(root);
  flags(root);
  const cars = lift(root), spin = energy(root, r2), dust = landingDust(root, r2);
  return { update(t, q2) {
    cars(t);
    spin(t);
    dust(q2);
  } };
}
function terrainDisplay() {
  const hud = document.getElementById("terrain"), canvas = document.getElementById("profile"), ctx = canvas.getContext("2d");
  const text = document.getElementById("sector"), value = document.getElementById("reading");
  const chart = document.createElement("canvas");
  chart.width = canvas.width;
  chart.height = canvas.height;
  const x = (s) => 9 + 344 * s / length, y = (h) => 53 - h * 0.44;
  function setup(id) {
    hud.hidden = id !== SUMMIT;
    if (hud.hidden) return;
    const c = chart.getContext("2d");
    c.clearRect(0, 0, 362, 70);
    const fill = c.createLinearGradient(0, 9, 0, 62);
    fill.addColorStop(0, "#36fcdaac");
    fill.addColorStop(1, "#45a8ff22");
    c.beginPath();
    for (let j = 0; j <= 344; j++) {
      const s = length * j / 344;
      c.lineTo(x(s), y(altitude(s)));
    }
    c.strokeStyle = "#86edff";
    c.lineWidth = 3;
    c.stroke();
    c.lineTo(353, 68);
    c.lineTo(9, 68);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    const a = x(lip), b = y(altitude(lip));
    c.fillStyle = "#ffc736";
    c.beginPath();
    c.moveTo(a - 7, b - 6);
    c.lineTo(a, b - 17);
    c.lineTo(a + 7, b - 6);
    c.fill();
  }
  function update(q2, f) {
    ctx.clearRect(0, 0, 362, 70);
    ctx.drawImage(chart, 0, 0);
    ctx.beginPath();
    ctx.arc(x(q2.s), y(f.pos.y + q2.air), 7.5, 0, TAU);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#151431";
    ctx.stroke();
    ctx.fillStyle = "#ffe947";
    ctx.fill();
    const bank = Math.round(abs(f.bank) * 180 / PI), s = q2.s;
    const height = Math.round(f.pos.y);
    const label = q2.air ? "Airborne" : s > lip - 62 && s <= lip ? "Take-off" : bank > 17 ? "Bank" : s > 484 && s < 538 ? "Summit" : f.pitch > 0.06 ? "Climb" : f.pitch < -0.06 ? "Descent" : "Elevation";
    const number = q2.air ? q2.air.toFixed(1) + " m" : label === "Take-off" ? Math.ceil(lip - s) + " m" : label === "Bank" ? bank + "\xB0" : (height > 0 ? "+" : "") + height + " m";
    if (text.textContent !== label) text.textContent = label;
    if (value.textContent !== number) value.textContent = number;
  }
  return { setup, update };
}

// docs/drivers.js
var ink3 = 1381156;
var milk = 16773076;
var white2 = 16777215;
var rose = 16748924;
var brown = 7286297;
var amber = 16757536;
var colours = [16757545, 16738595, 16429902, 16446175, 10464958, 16089900, 16770785, 8695005, 10921905, 8997168, 12747845, 16766133, 9675968, 14984814, 12149049, 16169864, 15309666, 7881261, 16764582, 12484702];
var both2 = [-1, 1];
var sin3 = Math.sin;
var cos3 = Math.cos;
function portrait(lean, style, light2) {
  const [id, , , stripe, , , , , , suit, scarf] = style;
  const fur2 = colours[id], human = id >= 14;
  const hair = [2495786, 10436632, 2167585, 2233897, 16760663, 7155228][id - 14];
  const lion = id === 0, giraffe = id === 2, cat = id === 11, tiger = id === 5, rabbit = id === 6, bird = id === 7, fox = id === 1, elephant = id === 12;
  const long = giraffe ? 0.55 : 0;
  const head = group(lean, 0, 1.51, 0.16), skull2 = group(head, 0, long, 0), g = group(skull2), eyes = group(skull2);
  const n = light2 ? 10 : 22;
  const orb = (c, x, y, z, w, h, d, s = 0.035, count3 = n) => ball(g, c, x, y, z, w, h, d, s, count3);
  const tuft = (c, x, y, z, w, h, d, a) => {
    let p = orb(c, x, y, z, w, h, d, 0.045, light2 ? 7 : 12);
    p.rotation.z = a;
    return p;
  };
  if (giraffe) {
    const neck = group(head);
    cyl(neck, fur2, 0, -0.03, 0, 0.218, 1.04, 0.153, 16);
    for (let j = 0; j < 7; j++) ball(neck, brown, 0.115 * sin3(j * 2), j * 0.11 - 0.36, 0.139, 0.082, 0.069, 0.064, 0.01, 8);
    for (let j = 0; j < 5; j++) ball(neck, 9060637, 0, -0.31 + j * 0.132, 0.181, 0.073, 0.098, 0.107, 0.04, 8);
    batch(neck);
  }
  if (lion) {
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4;
      tuft(i % 2 ? 12142110 : 9778200, 0.174 * sin3(a), 0.18 * cos3(a), 0.625 + 0.023 * sin3(i), 0.112, 0.212, 0.114, -a + 0.45);
    }
    tuft(13324831, 0, 0, 0.692, 0.129, 0.168, 0.075, 0.58);
    orb(8925217, 0, 0.025, 0.127, 0.738, 0.709, 0.58);
    for (let j = 0; j < 23; j++) {
      const a = j * TAU / 23, rad = 0.593 + 0.042 * sin3(j * 4.5);
      tuft([12137490, 15032088, 12798485][j % 3], sin3(a) * rad, cos3(a) * rad, 0.04, 0.155, 0.252, 0.331, -a + 0.22);
      tuft([16749081, 14111511, 16741916][j % 3], sin3(a) * 0.509, cos3(a) * 0.518, -0.176, 0.115, 0.206, 0.179, -a - 0.13);
      tuft([10043940, 12602652, 11221018][j % 3], sin3(a) * 0.403, cos3(a) * 0.421, 0.427, 0.152, 0.271, 0.235, -a - 0.36);
    }
  }
  orb(fur2, 0, 0, -0.079, 0.541, 0.517, 0.521, 0.029, light2 ? 14 : 32);
  if (human) {
    orb(hair, 0, 0.191, 0.093, 0.567, 0.469, 0.576);
    for (let j = 0; j < 11; j++) {
      const a = (j - 5) * 0.314;
      tuft(hair, 0.451 * sin3(a), 0.413 + 0.063 * cos3(3 * a + id), -0.48 * cos3(a), 0.124, 0.152 + id % 3 * 0.042, 0.143, 0.42);
    }
    if (id === 14 || id === 17) for (let i = 0; i < 22; i++) tuft(hair, 0.463 * sin3(i * 2.4), 0.32 + 0.21 * cos3(i * 3.4), 0.42 * cos3(i * 2.4), 0.211, 0.208, 0.22, i * 0.6);
    if (id === 16 || id === 18) for (let i = -2; i <= 2; i++) tuft(hair, i * 0.112, 0.555 - 0.037 * i * i, 0, 0.137, 0.234, 0.234, -0.41);
    const band = [907978, 16730909, 16758303, 13915123, 1345487, 15607894][id - 14];
    cyl(g, band, 0, 0.305, 0, 0.575, 0.124, 0.571, 26);
    for (let k of both2) {
      orb(band, 0.517 * k, 0.013, 0.036, 0.081, 0.207, 0.216, 0.2);
      orb(ink3, k * 0.572, 0.022, 0.051, 0.064, 0.145, 0.141, 0.2);
      orb(white2, k * 0.613, 0.032, 0.044, 0.032, 0.082, 0.081, 0.11);
      if (id === 15 || id === 19) for (let j = 0; j < 4; j++) tuft(hair, k * (0.452 + 0.038 * j), 0.153 - 0.093 * j, 0.404 + 0.056 * j, 0.162 - j * 0.012, 0.168, 0.142, k * 0.4);
    }
    orb(fur2, 0, -0.083, -0.578, 0.072, 0.066, 0.064);
    for (let j = -4; j <= 4; j++) orb(6696233, j * 0.036, -0.233 + 39e-4 * j * j, -0.544 + 141e-5 * j * j, 0.028, 0.021, 0.021, 0.012, 7);
  } else {
    for (let k of both2) {
      const point2 = fox || tiger || cat || id === 13;
      if (!bird) {
        const x = giraffe ? 0.485 : elephant ? 0.5 : rabbit ? 0.219 : 0.367;
        const h = giraffe ? 0.27 : elephant ? 0.403 : rabbit ? 0.456 : point2 ? 0.275 : 0.193;
        const w = elephant ? 0.321 : id === 4 ? 0.274 : rabbit ? 0.14 : 0.173;
        const y = elephant ? 0.035 : rabbit ? 0.647 : 0.399;
        const ear = id === 3 || tiger ? ink3 : lion ? 14715424 : fur2;
        const a = -k * (giraffe ? 1.03 : elephant ? 0.11 : rabbit ? 0.185 : 0.48);
        if (point2) {
          for (let j = 0; j < 5; j++) {
            const f = j / 5;
            tuft(j === 4 && fox ? ink3 : ear, k * (x + j * 0.038), y + j * 0.054, -0.023, w * (1 - f), 0.138 - j * 0.015, 0.129 - 0.017 * j, a);
          }
        } else tuft(ear, x * k, y, -0.016, w, h, 0.137, a);
        tuft(elephant ? 14784676 : giraffe ? brown : rose, x * k, y + 0.019, -0.119, w * 0.66, h * 0.689, 0.054, a);
      }
      if (giraffe) {
        rod(g, brown, [k * 0.192, 0.39, 0], [k * 0.222, 0.701, 0], 0.058);
        orb(7221533, k * 0.222, 0.701, 0, 0.098, 0.104, 0.09);
      }
      if (id === 3 || id === 8 || bird || id === 13) tuft(bird ? milk : id === 13 ? brown : ink3, k * 0.225, 0.045, -0.491, 0.174, 0.198, 0.086, k * 0.51);
      if (fox || id === 8 || id === 13 || tiger || cat) tuft(milk, k * 0.381, -0.157, -0.351, 0.147, 0.217, 0.147, -k * 0.92);
      if (tiger) for (let j = 0; j < 3; j++) {
        tuft(brown, k * 0.413, 0.278 - j * 0.137, -0.305, 0.13, 0.037, 0.088, k * (0.46 - 0.13 * j));
        tuft(brown, k * 0.241, 0.334 - j * 0.214, 0.374, 0.068, 0.124, 0.091, k * 0.842);
      }
    }
    if (giraffe || id === 10 || id === 13) for (let j = 0; j < 10; j++) {
      const a = j * 2.4;
      orb(brown, 0.387 * sin3(a), 0.336 * cos3(j * 1.47), 0.186 + 0.162 * cos3(a), 0.126, 0.099, 0.125, 0.03, 10);
    }
    if (bird) {
      orb(amber, 0, -0.126, -0.594, 0.226, 0.108, 0.184);
      orb(15758617, 0, -0.193, -0.572, 0.179, 0.075, 0.147);
    } else if (elephant) {
      for (let j = 0; j < 8; j++) orb(fur2, 0.109 * sin3(j * 0.34), -0.087 - 0.064 * j, -0.54 - j * 0.028, 0.148 - 7e-3 * j, 0.121, 0.117, 0.05, 12);
    } else if (giraffe || id === 9 || id === 12) {
      orb(milk, 0, -0.238, -0.453, 0.42, 0.232, 0.282);
      for (let k of both2) orb(brown, k * 0.129, -0.176, -0.704, 0.038, 0.052, 0.022);
    } else {
      orb(milk, 0, -0.27, -0.421, 0.291, 0.173, 0.18);
      orb(brown, 0, -0.259, -0.592, 0.113, 0.073, 0.031);
      orb(rose, 0, -0.292, -0.614, 0.073, 0.038, 0.017);
      for (let k of both2) {
        orb(milk, k * 0.117, -0.171, -0.515, 0.187, 0.136, 0.151);
        if (lion || fox || cat || tiger) for (let j = 0; j < 3; j++) orb(11102537, k * (0.16 + 0.037 * j), -0.196 + 0.019 * (j % 2), -0.653 + 0.011 * j, 0.011, 0.01, 8e-3, 0, 6);
      }
      orb(id === 4 ? ink3 : cat || rabbit ? rose : 3282727, 0, -0.108, -0.651, id === 4 ? 0.131 : 0.104, id === 4 ? 0.16 : 0.076, 0.076, 0.19);
      orb(white2, -0.021, -0.079, -0.718, 0.024, 0.012, 7e-3, -1, 8);
    }
    if (!rabbit && !elephant) for (let j = -1; j <= 1; j++) tuft(lion ? 16746263 : giraffe ? brown : fur2, j * 0.109, 0.468, -0.232, 0.075, 0.131 - 0.019 * j * j, 0.1, -0.36 + j * 0.23);
  }
  for (let k of both2) {
    let x = k * 0.204, z = -0.566, y = 0.051;
    ball(eyes, ink3, x, y, z, 0.083, 0.116, 0.059, 0.09, n);
    ball(eyes, id === 7 ? 2252459 : 7552805, x, y - 0.019, z - 0.025, 0.066, 0.084, 0.052, 0.06, n);
    ball(eyes, ink3, x, y + 0.012, z - 0.052, 0.055, 0.077, 0.033, 0.07, n);
    ball(eyes, white2, x - 0.021, y + 0.055, z - 0.079, 0.024, 0.029, 0.015, -1, 9);
    ball(eyes, white2, x + 0.032, y - 0.022, z - 0.079, 0.012, 0.011, 7e-3, -1, 7);
    tuft(human ? hair : lion ? brown : ink3, x, 0.22, -0.524, 0.083, 0.024, 0.024, k * 0.158);
    if (human || rabbit || cat) orb(15960441, k * 0.326, -0.103, -0.479, 0.073, 0.03, 0.016);
  }
  batch(g);
  batch(eyes);
  const locks = [];
  if (lion) for (let j = 0; j < 3; j++) {
    const lock = group(skull2);
    for (let i = 0; i < 9; i++) {
      const a = (i * 3 + j) * TAU / 27;
      ball(lock, [15890707, 11678996, 14045209][j], sin3(a) * 0.572, cos3(a) * 0.566, 0.262, 0.095, 0.246, 0.208, 0.039, 9).rotation.z = -a - 0.34;
    }
    locks.push(batch(lock));
  }
  const fabric = group(lean, 0, 1.082, 0.453), links = [];
  if (scarf !== 3) {
    const c = [15279928, 253174, 16761369][scarf];
    ball(fabric, c, 0, 0.034, -0.29, 0.449, 0.136, 0.452, 0.087, 14);
    ball(fabric, c, 0.144, 0.057, 0.134, 0.14, 0.112, 0.086, 0.03, 10);
    batch(fabric);
    let pivot = group(fabric, 0.154, 0.048, 0.102);
    for (let j = 0; j < 7; j++) {
      const strip = group(pivot);
      box(strip, j === 5 ? milk : c, 0, 0, 0.094, 0.216, 0.049, 0.212, 0.018);
      batch(strip);
      links.push(pivot);
      pivot = group(pivot, 0, 0, 0.18);
    }
  }
  return { head, update(speed, turn, t, hidden, still = false) {
    fabric.visible = !hidden;
    const wind = clamp(speed / 22);
    head.rotation.z += turn * (giraffe ? 0.19 : 0.034) + sin3(t * 2.7) * 0.017;
    eyes.scale.y = still ? 1 : 1 - 0.957 * Math.pow(Math.max(0, cos3(t * 1.36 + id + 0.84)), 188);
    locks.forEach((lock, i) => {
      lock.rotation.z = wind * 0.085 * sin3(12 * t + i * 2);
      lock.rotation.x = 0.08 * wind * cos3(9 * t + i);
      lock.position.z = 0.064 * wind;
    });
    links.forEach((p, i) => {
      p.rotation.set((i === 0 ? -0.42 : i === 1 ? 0.36 : 0.079) + (0.11 + 0.117 * wind) * sin3(t * (4 + wind * 9) - i * 1.29), -0.12 * turn + 0.086 * cos3(7 * t - i), 0.102 * sin3(6 * t - i));
    });
  } };
}

// docs/kart.js
var red3 = 16724006;
var amber2 = 16757267;
var cream = 16774874;
var snow3 = 16777215;
var ink4 = 1054251;
var tyre = 2106426;
var rim = 13163757;
var steel2 = 5661825;
var sea = 47295;
var teal2 = 30606;
var blue2 = 1519192;
var orange = 16744470;
var both3 = [-1, 1];
function badge(p, x, y, z, r2, side = 1, num = 8) {
  let q2 = group(p, x, y, z);
  q2.rotation.y = side === 1 ? 0 : PI;
  cyl(q2, blue2, 0, 0, 0, r2, 0.018, r2, 40).rotation.x = PI / 2;
  ring(q2, snow3, 0, 0, 0.011, r2 * 0.94, r2 * 0.055);
  const pattern = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgecd", "abc", "abcdefg", "abfgcd"][num];
  for (let i = 0; i < 7; i++) if (pattern.includes("abcdefg"[i])) {
    const [x2, y2] = [[0, 0.56], [0.333, 0.28], [0.333, -0.28], [0, -0.56], [-0.333, -0.28], [-0.333, 0.28], [0, 0]][i];
    box(q2, snow3, x2 * r2, y2 * r2, 0.025, (x2 ? 0.149 : 0.739) * r2, (x2 ? 0.593 : 0.149) * r2, 0.018, 5e-3);
  }
  return q2;
}
function wheel(p, s, front, style, light2) {
  const count3 = style ? [6, 5, 10][style[4]] : 6;
  const rim2 = style ? [14413311, 4277083, 16756242, 1046227][style[5]] : 13163757;
  let radius = front ? 0.355 : 0.397, wide = front ? 0.36 : 0.46;
  let pivot = group(p, (front ? 0.83 : 0.84) * s, radius, front ? -0.87 : 0.83);
  const spin = group(pivot), q2 = group(spin);
  q2.rotation.z = -s * PI / 2;
  const profile2 = [[0.3, -1], [0.72, -1], [0.89, -0.95], [0.97, -0.8], [1, -0.62], [1, -0.36], [0.978, -0.32], [0.978, -0.28], [1, -0.24], [1, 0.24], [0.978, 0.28], [0.978, 0.32], [1, 0.36], [1, 0.62], [0.985, 0.76], [0.94, 0.9], [0.85, 0.985], [0.7, 1.02], [0.57, 1.01], [0.52, 0.96], [0.52, 0.82], [0.3, 0.82]];
  mesh(q2, new T.LatheGeometry(profile2.map(([a, b]) => new T.Vector2(radius * a, wide * 0.5 * b)), light2 ? 15 : 36), tyre, 0, 0, 0, 0.058);
  cyl(q2, ink4, 0, 0, 0, radius * 0.6, wide * 0.91, radius * 0.6, 32);
  for (let [rad, t, y, c] of [[0.79, style?.[6] === 1 ? 0.044 : 9e-3, 1.01, style?.[6] === 1 ? snow3 : amber2], [0.59, 0.018, 1.01, rim2], [0.5, 0.018, 1, steel2], [0.18, 0.016, 1.06, amber2]]) {
    ring(q2, c, 0, wide * 0.5 * y, 0, radius * rad, t, 0.22).rotation.x = PI / 2;
  }
  if (style?.[6] === 2) for (let i = 0; i < 18; i++) {
    const p2 = group(q2);
    p2.rotation.y = TAU * i / 18;
    box(p2, ink4, 0, 0, radius, 0.072, wide * 0.81, 0.042);
  }
  for (let i = 0; i < count3; i++) {
    const a = group(q2);
    a.rotation.y = i * TAU / count3;
    box(a, rim2, 0, wide * 0.502, radius * 0.31, 0.043, 0.029, radius * 0.43, 9e-3, 0.19).rotation.y = 0.23;
  }
  cyl(q2, red3, 0, wide * 0.52, 0, 0.06, 0.04, 0.06, 12, 0.25);
  cyl(q2, cream, 0, wide * 0.59, 0, 0.026, 0.02, 0.026, 6);
  batch(spin);
  return { spin, pivot, radius, front };
}
function pilot(p) {
  const head = group(p, 0, 1.51, 0.16), shell = group(head);
  ball(shell, teal2, 0, -0.02, 0.018, 0.625, 0.582, 0.604, 0.22, 36);
  ball(shell, sea, 0, 0.024, 0.024, 0.621, 0.585, 0.612, 0.3, 36);
  ball(shell, cream, 0, 0.024, 0.024, 0.154, 0.59, 0.618, 0.18, 36);
  ball(shell, ink4, 0, -0.049, -0.179, 0.595, 0.485, 0.52, 0.08, 36);
  ball(shell, orange, 0, -0.035, -0.244, 0.548, 0.45, 0.499, 0.015, 36);
  ball(shell, 16751653, 0, -0.08, -0.284, 0.505, 0.398, 0.476, 0.01, 32);
  ball(shell, cream, 0, -0.239, -0.451, 0.438, 0.216, 0.31, 0.024, 32);
  for (let s of both3) {
    let ear = group(head, 0.397 * s, 0.376, -0.042);
    ear.rotation.z = -s * 0.43;
    ear.rotation.x = -0.09;
    const levels = [[0, 0.21, 0.151], [0.085, 0.205, 0.145], [0.255, 0.112, 0.085], [0.39, 0.034, 0.034], [0.406, 0, 0]];
    for (let j = 0; j < levels.length - 1; j++) {
      let v = [], ix = [];
      for (let l of [j, j + 1]) for (let i = 0; i < 16; i++) {
        let [y, w, d] = levels[l], a = TAU * i / 16;
        v.push([w * Math.sin(a), y, d * Math.cos(a)]);
        if (l === j) {
          let k = (i + 1) % 16;
          ix.push(i, k, i + 16, i + 16, k, k + 16);
        }
      }
      faces(ear, j >= 2 ? 3679033 : orange, v, ix, 0.01);
    }
    ball(ear, 16759951, 0, 0.135, -0.116, 0.115, 0.185, 0.034, 0.01).rotation.x = 0.36;
    ball(shell, cream, 0.308 * s, -0.206, -0.508, 0.218, 0.158, 0.172, 0.014, 22).rotation.z = s * 0.4;
    ball(shell, 16750177, 0.36 * s, -0.165, -0.672, 0.073, 0.027, 0.012, 0.03).rotation.y = -s * 0.22;
    let eye = group(shell, 0.219 * s, 4e-3, -0.7);
    eye.rotation.y = -s * 0.315;
    ball(eye, 3480625, 0, 0, 0, 0.079, 0.125, 0.052, 0.09, 24);
    ball(eye, 6959905, 0, -0.051, -0.021, 0.06, 0.053, 0.027, 0.01);
    ball(eye, ink4, 0, 0.011, -0.022, 0.065, 0.094, 0.042, 0.15, 20);
    ball(eye, snow3, 0.018, 0.055, -0.06, 0.026, 0.033, 0.012, 0);
    ball(eye, cream, -0.021, -0.042, -0.062, 0.011, 0.011, 6e-3, 0);
    ball(shell, 5383473, 0.229 * s, 0.175, -0.639, 0.081, 0.023, 0.023).rotation.z = -s * 0.15;
    ball(shell, cream, 0.111 * s, -0.206, -0.695, 0.158, 0.102, 0.111, 0.01, 24);
    cyl(shell, blue2, s * 0.605, -0.055, 0.013, 0.17, 0.063, 0.17, 32, 0.18).rotation.z = PI / 2;
    cyl(shell, rim, s * 0.641, -0.055, 0.013, 0.135, 0.022, 0.135, 32, 0.21).rotation.z = PI / 2;
    cyl(shell, amber2, s * 0.658, -0.055, 0.013, 0.09, 0.025, 0.09, 24, 0.2).rotation.z = PI / 2;
    cyl(shell, ink4, s * 0.672, -0.055, 0.013, 0.043, 0.026, 0.043, 6).rotation.z = PI / 2;
  }
  ball(shell, 4660779, 0, -0.285, -0.743, 0.141, 0.083, 0.026, 0.01, 24);
  ball(shell, 16733791, 0, -0.322, -0.759, 0.074, 0.031, 0.018);
  ball(shell, ink4, 0, -0.149, -0.802, 0.093, 0.061, 0.058, 0.32, 24);
  ball(shell, 5657970, 0.019, -0.128, -0.851, 0.036, 0.012, 9e-3);
  ball(shell, teal2, 0, 0.282, -0.362, 0.579, 0.091, 0.416, 0.17, 36);
  ball(shell, sea, 0, 0.31, -0.346, 0.574, 0.087, 0.418, 0.28, 36);
  ball(shell, cream, 0, 0.324, -0.338, 0.132, 0.084, 0.428, 0.12, 28);
  badge(shell, 0, 0.032, 0.641, 0.195);
  for (let s of both3) {
    let r2 = group(shell, s * 0.341, 0.018, 0.528);
    r2.rotation.y = s * 0.59;
    for (let j = 0; j < 3; j++) box(r2, cream, s * j * 0.046, 0, -0.02 * j, 0.027, 0.111 - j * 0.014, 0.024, 0.01).rotation.z = -0.36;
  }
  batch(head);
  return head;
}
function steering(p) {
  let column = group(p, 0, 0.977, -0.51);
  column.rotation.x = -0.36;
  let wheel2 = group(column);
  ring(wheel2, ink4, 0, 0, 0, 0.324, 0.043, 0.07, 44);
  for (let angle of [PI / 2, -PI / 2, PI]) {
    let arm = group(wheel2);
    arm.rotation.z = angle;
    box(arm, steel2, 0, 0.185, 0, 0.08, 0.26, 0.041, 0.015, 0.28);
    box(arm, ink4, 0, 0.185, 0.024, 0.024, 0.117, 0.012, 6e-3);
  }
  cyl(wheel2, blue2, 0, 0, 0, 0.116, 0.085, 0.116, 32).rotation.x = PI / 2;
  ring(wheel2, rim, 0, 0, 0.048, 0.096, 0.01, 0.25);
  badge(wheel2, 0, 0, 0.05, 0.084);
  box(wheel2, amber2, 0, 0.324, 0, 0.055, 0.09, 0.091, 0.018);
  for (let s of both3) {
    cyl(wheel2, s < 0 ? red3 : sea, s * 0.17, 0, 0.03, 0.032, 0.03, 0.032, 14, 0.28).rotation.x = PI / 2;
    const hand = group(wheel2, 0.32 * s, 0.014, 0);
    ball(hand, blue2, 0, 0, 0, 0.104, 0.12, 0.118, 0.08);
    ball(hand, cream, 0, 0.012, -0.031, 0.102, 0.116, 0.104);
    ball(hand, cream, -s * 0.064, 0.01, 0.055, 0.059, 0.077, 0.063);
    for (let j = -1; j <= 1; j++) ball(hand, snow3, -s * 0.038, 8e-3 + j * 0.05, -0.088, 0.06, 0.029, 0.049);
    cyl(hand, sea, 0, -0.036, 0.092, 0.082, 0.08, 0.092, 18).rotation.x = 1.2;
  }
  batch(wheel2);
  return wheel2;
}
function makeKart(scene2, design, light2 = false) {
  const style = design ? trimDesign(design) : null;
  const red5 = style ? paint[style[2]] : 16724006;
  const ruby = ((red5 & 16711422) >> 1) + ((red5 & 16579836) >> 2);
  const cream2 = style ? [16774874, 1382192, 65535, 16772372, 16728164][style[3]] : 16774874;
  const sea2 = style ? [738693, 14757937, 965011, 16472735, 8272585][style[9]] : 47295;
  const lampColour = style ? [16776928, 8056063, 16743349][style[8]] : 16776928;
  const root = group(scene2), chassis = group(root), shadow = group(root), lean = group(chassis), body = group(lean), driver2 = group(lean), parts = [];
  shade(shadow, 0, 0.029, 0.015, 1.4, 1.81, 0.61, 0.62);
  shade(shadow, -0.19, 0.028, 0.14, 1.46, 1.84, 0.32, 0.79);
  box(body, ink4, 0, 0.248, 0, 1.32, 0.2, 2.48, 0.097);
  box(body, red5, 0, 0.42, 0, 1.27, 0.368, 2.51, 0.176, 0.32);
  box(body, ruby, 0, 0.512, 0.365, 1.41, 0.34, 1.39, 0.145, 0.22);
  box(body, ink4, 0, 0.635, 0.102, 1.12, 0.178, 1.31, 0.088);
  box(body, blue2, 0, 0.822, 0.567, 1.01, 0.686, 0.263, 0.127).rotation.x = 0.17;
  ball(driver2, blue2, 0, 0.796, 0.175, 0.382, 0.418, 0.318);
  ball(driver2, ruby, 0, 1.01, 0.167, 0.441, 0.12, 0.403, 0.12);
  let bonnet = group(body, 0, 0.619, -0.935);
  bonnet.rotation.x = -0.245;
  box(bonnet, red5, 0, 0, 0, 0.934, 0.411, 1.043, 0.184, 0.38);
  box(bonnet, cream2, 0, 6e-3, -7e-3, 0.271, 0.424, 1.045, 0.124, 0.23);
  for (let s of both3) box(bonnet, amber2, s * 0.192, 0.205, -0.01, 0.035, 0.012, 0.75, 5e-3, 0.14);
  badge(bonnet, 0, 0.225, -0.115, 0.211, 1, style?.[11]).rotation.x = -PI / 2;
  box(body, ink4, 0, 0.196, -1.392, 1.954, 0.182, 0.362, 0.088, 0.08);
  box(body, ruby, 0, 0.309, -1.387, 1.937, 0.191, 0.362, 0.082, 0.34);
  box(body, red5, 0, 0.386, -1.4, 1.877, 0.092, 0.306, 0.046, 0.41);
  box(body, ink4, 0, 0.31, -1.553, 0.925, 0.181, 0.104, 0.049);
  for (let i = -3; i <= 3; i++) box(body, 4343909, i * 0.106, 0.307, -1.609, 0.034, 0.116, 0.016, 8e-3).rotation.z = -0.29;
  for (let s of both3) {
    for (let front of [true, false]) {
      let wh = wheel(chassis, s, front, style, light2);
      parts.push(wh);
      let { x, z } = wh.pivot.position;
      rod(body, steel2, [0, 0.336, z], [x, 0.336, z], 0.069);
      shade(shadow, x, 0.032, z, 0.37, 0.48, 0.74, 0.39);
    }
    let side = group(body, 0.747 * s, 0.425, -0.015);
    box(side, ink4, 0, -0.155, 0, 0.484, 0.164, 0.949, 0.081);
    box(side, red5, 0, 0, 0, 0.474, 0.394, 0.942, 0.156, 0.28);
    box(side, amber2, 0, -0.105, 0, 0.488, 0.041, 0.878, 0.02, 0.16);
    for (let i = 0; i < 3; i++) box(side, blue2, s * 0.23, 0.037, 0.047 + i * 0.086, 0.024, 0.14, 0.041, 0.011).rotation.x = -0.33;
    let lamp = group(body, s * 0.697, 0.364, -1.535);
    box(lamp, blue2, 0, 0, 0, 0.38, 0.153, 0.103, 0.05);
    box(lamp, amber2, 0, 0, -0.044, 0.317, 0.116, 0.057, 0.028);
    box(lamp, lampColour, 0, 0.012, -0.069, 0.267, 0.071, 0.029, 0.014, -1);
    rod(driver2, sea2, [s * 0.302, 0.934, 0.101], [s * 0.445, 0.746, -0.116], 0.103);
    ball(driver2, teal2, s * 0.434, 0.769, -0.118, 0.116, 0.11, 0.125);
    rod(driver2, sea2, [s * 0.438, 0.769, -0.122], [s * 0.316, 0.921, -0.416], 0.09);
    if (style?.[1] === 1) {
      for (const z of [-0.87, 0.83]) {
        box(body, red5, s * 0.828, 0.802, z, 0.516, 0.119, 0.9, 0.055, 0.31);
        box(body, cream2, s * 0.985, 0.85, z, 0.063, 0.07, 0.83, 0.024);
      }
      cyl(body, ink4, s * 0.225, 0.666, -1.31, 0.134, 0.107, 0.134, 16).rotation.x = PI / 2;
      ball(body, lampColour, s * 0.225, 0.666, -1.377, 0.114, 0.114, 0.041, -1, 12);
    } else if (style?.[1] === 2) {
      bonnet.scale.x = 0.737;
      box(body, red5, s * 0.808, 0.626, -0.099, 0.413, 0.17, 1.04, 0.078, 0.28).rotation.y = -s * 0.39;
      box(body, cream2, s * 0.907, 0.441, -1.357, 0.076, 0.26, 0.547, 0.026).rotation.x = 0.156;
      box(body, ink4, s * 0.685, 0.21, -1.49, 0.65, 0.07, 0.463, 0.025);
    }
    rod(body, steel2, [s * 0.458, 0.47, 0.859], [s * 0.458, 0.47, 1.37], 0.126, 0.31, 24);
    ring(body, rim, s * 0.458, 0.47, 1.377, 0.111, 0.023, 0.31);
    cyl(body, ink4, s * 0.458, 0.47, 1.384, 0.093, 0.01, 0.093, 24).rotation.x = PI / 2;
    ring(body, 6694458, s * 0.458, 0.47, 1.395, 0.066, 8e-3);
    if (style?.[7] !== 2) {
      box(body, ink4, s * 0.478, 0.809, 1.045, 0.084, 0.474, 0.125, 0.033).rotation.x = 0.32;
      box(body, amber2, s * 0.86, 1.042, 1.099, 0.071, 0.26, 0.495, 0.034, 0.25).rotation.x = -0.14;
      if (style?.[7] === 1) {
        box(body, ink4, s * 0.7, 1.195, 1.14, 0.076, 0.356, 0.143, 0.024);
        box(body, cream2, s * 0.964, 1.344, 1.189, 0.08, 0.24, 0.45, 0.03);
      }
    }
    box(body, ink4, s * 0.467, 0.691, 1.212, 0.299, 0.148, 0.097, 0.047);
    box(body, style?.[8] ? lampColour : 16725063, s * 0.467, 0.691, 1.252, 0.252, 0.092, 0.052, 0.026, -1);
    box(body, 16755618, s * 0.467, 0.705, 1.283, 0.197, 0.024, 0.01);
  }
  if (style?.[7] === 1) box(body, red5, 0, 1.355, 1.195, 1.963, 0.105, 0.365, 0.046).rotation.x = -0.17;
  if (style?.[7] !== 2) {
    box(body, red5, 0, 1.061, 1.101, 1.731, 0.135, 0.423, 0.065, 0.34).rotation.x = -0.12;
    box(body, cream2, 0, 1.063, 1.101, 0.277, 0.14, 0.431, 0.053, 0.11).rotation.x = -0.12;
  } else box(body, cream2, 0, 0.837, 1.115, 1.319, 0.093, 0.33, 0.045);
  box(body, blue2, 0, 0.259, 1.207, 1.79, 0.193, 0.263, 0.09);
  box(body, ruby, 0, 0.334, 1.222, 1.754, 0.11, 0.266, 0.053, 0.2);
  box(body, ruby, 0, 0.597, 1.177, 0.604, 0.491, 0.254, 0.118, 0.33);
  badge(body, 0, 0.601, 1.313, 0.211, 1, style?.[11]);
  batch(body);
  batch(driver2);
  let avatar = style && portrait(lean, style, light2), head = avatar?.head || pilot(lean), wheelObj = steering(lean);
  batch(shadow);
  const up = V(0, 1, 0), inv = new T.Quaternion();
  return {
    root,
    head,
    lean,
    driver: driver2,
    wheelObj,
    parts,
    ride(q2, f) {
      const compression = Math.sin(q2.landing * PI / 0.48) * q2.landing / 0.48;
      chassis.position.copy(up).applyQuaternion(inv.copy(root.quaternion).invert()).multiplyScalar(q2.air);
      chassis.rotation.x = q2.air ? Math.atan2(q2.vy, Math.max(7, q2.speed)) * 0.82 - f.pitch : -compression * 0.062;
      chassis.rotation.z = q2.air ? q2.steer * 0.045 : compression * 0.034;
      chassis.scale.y = 1 - 0.056 * compression;
      shadow.scale.set(1 + q2.air * 0.042, 1, 1 + q2.air * 0.042);
    },
    animate(dt, speed, steer, t, home, first2) {
      head.visible = driver2.visible = !first2;
      head.rotation.y = home ? 0.39 + 0.035 * Math.sin(t * 1.6) : -steer * 0.24;
      head.rotation.z = home ? -0.063 + 0.02 * Math.sin(t * 2) : steer * 0.105;
      head.position.y = 1.51 + 9e-3 * Math.sin(t * (home ? 3 : 9));
      avatar?.update(speed, steer, t, first2);
      lean.rotation.z = steer * 0.043;
      wheelObj.rotation.z = -steer * 0.95;
      for (let w of parts) {
        w.spin.rotation.x -= dt * speed / w.radius;
        w.pivot.rotation.y = w.front ? home ? 0.19 : -steer * 0.34 : 0;
      }
    }
  };
}

// docs/monsters.js
var bone = 16773069;
var pit = 722455;
var flame = 16737299;
var red4 = 16717109;
var cloak = 2561860;
var steel3 = 9412282;
var iron = 3353168;
var fur = 4339287;
var both4 = [-1, 1];
function fang(p, x, y, z, r2, h, c = bone) {
  return cyl(p, c, x, y, z, 2e-3, h, r2, 7, 0.04);
}
function skull(p, x, y, z, size2, eye = flame) {
  let q2 = group(p, x, y, z);
  q2.scale.setScalar(size2);
  ball(q2, bone, 0, 0.105, 0, 0.46, 0.436, 0.388, 0.12, 20);
  box(q2, bone, 0, -0.178, 0.141, 0.626, 0.357, 0.401, 0.128, 0.09);
  for (let s of both4) {
    ball(q2, bone, s * 0.287, -0.084, 0.223, 0.136, 0.101, 0.127);
    ball(q2, pit, s * 0.185, 0.032, 0.329, 0.164, 0.147, 0.069).rotation.z = 0.31 * s;
    ball(q2, eye, s * 0.177, 0.02, 0.4, 0.079, 0.057, 0.021, -1, 12).rotation.z = s * 0.29;
    ball(q2, 16768881, s * 0.174, 0.026, 0.421, 0.027, 0.037, 0.01, -1, 10);
    ball(q2, bone, s * 0.187, 0.164, 0.356, 0.197, 0.053, 0.066, 0.02).rotation.z = 0.36 * s;
    ball(q2, pit, s * 0.039, -0.116, 0.369, 0.034, 0.072, 0.03, 0.01, 10).rotation.z = 0.28 * s;
  }
  for (let i = -2; i <= 2; i++) box(q2, bone, i * 0.104, -0.353, 0.273, 0.087, 0.155 - Math.abs(i) * 0.015, 0.134, 0.019, 0.03);
  return q2;
}
function wing(g, s, span, metal = false) {
  let q2 = group(g);
  q2.scale.set(s * span, span, span);
  const v = [[0, 0, 0], [0.22, 0.51, 0.03], [0.54, 0.71, 0.06], [1, 0.78, 0.09], [0.81, 0.44, 0.064], [0.78, 0.07, 0.14], [0.63, 0.13, 0.09], [0.493, -0.15, 0.077], [0.31, 0.017, 0.049], [0.169, -0.238, 0.02], [0.45, 0.313, -0.081]];
  faces(q2, metal ? 5583243 : 7670583, v, [0, 1, 10, 1, 2, 10, 2, 3, 10, 3, 4, 10, 4, 5, 10, 5, 6, 10, 6, 7, 10, 7, 8, 10, 8, 9, 10, 9, 0, 10], 0.205);
  for (let [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 5], [2, 7], [1, 9]]) rod(q2, metal && a < 3 ? flame : iron, v[a], v[b], 0.021, metal && a < 3 ? -1 : 0.12, 6);
  return q2;
}
function reaperKart(scene2) {
  let root = group(scene2), body = group(root), driver2 = group(root), head = group(root, 0, 1.548, 0.135), parts = [], w = steering(root);
  const purple = 7217608, black2 = 1775415;
  shade(body, 0, 0.035, 0.03, 1.47, 1.98, 0.88, 0.7);
  box(body, pit, 0, 0.24, 0, 1.49, 0.235, 2.64, 0.1);
  box(body, flame, 0, 0.286, 0, 1.58, 0.081, 2.68, 0.037, -1);
  box(body, black2, 0, 0.467, 0, 1.49, 0.377, 2.605, 0.156, 0.26);
  box(body, purple, 0, 0.54, 0.613, 1.48, 0.463, 1.307, 0.154, 0.36);
  box(body, pit, 0, 0.74, 0.516, 1.08, 0.76, 0.316, 0.131, 0.26);
  box(body, black2, 0, 0.68, 0.124, 1.117, 0.175, 1.14, 0.063);
  let bonnet = group(body, 0, 0.628, -0.96);
  bonnet.rotation.x = -0.27;
  box(bonnet, purple, 0, 0, 0, 1.04, 0.45, 1.28, 0.203, 0.55);
  box(bonnet, black2, 0, 0.036, -0.015, 0.498, 0.437, 1.302, 0.184, 0.42);
  box(body, iron, 0, 0.307, -1.455, 2.044, 0.245, 0.381, 0.106, 0.36);
  box(body, flame, 0, 0.21, -1.466, 2.097, 0.068, 0.401, 0.031, -1);
  box(body, pit, 0, 0.35, -1.633, 1.15, 0.238, 0.12, 0.046);
  for (let i = -5; i <= 5; i++) fang(body, i * 0.091, 0.345, -1.703, 0.041, 0.158 - 0.054 * Math.cos(i * 1.9), steel3);
  for (let s of both4) {
    for (let front of [true, false]) {
      let wh = wheel(root, s, front);
      parts.push(wh);
      let data = wh.spin.data.v;
      for (let i = 0; i < data.length; i += 11) if (data[i + 6] > 210 && data[i + 8] < 115) {
        data[i + 7] = 69;
        data[i + 8] = 5;
        data[i + 9] = -1;
      }
      const { x, z } = wh.pivot.position;
      shade(body, x, 0.033, z, 0.395, 0.451, 0.74);
      rod(body, steel3, [0, 0.323, z], [x, 0.323, z], 0.088);
    }
    let lamp = group(body, s * 0.747, 0.47, -1.543);
    lamp.rotation.z = 0.27 * s;
    box(lamp, purple, 0, 0, 0, 0.682, 0.262, 0.29, 0.123, 0.41);
    box(lamp, pit, 0, 0, -0.12, 0.611, 0.189, 0.123, 0.06, 0.3);
    box(lamp, flame, 0, 0, -0.178, 0.527, 0.128, 0.064, 0.031, -1);
    box(lamp, 16769682, 0, 0.018, -0.213, 0.429, 0.048, 0.014, 6e-3, -1);
    box(bonnet, flame, s * 0.286, 0.222, -0.032, 0.034, 0.022, 0.912, 0.01, -1);
    for (let i = 0; i < 3; i++) box(bonnet, steel3, s * 0.403, 0.177, -0.237 + i * 0.178, 0.165, 0.059, 0.06, 0.026, 0.5).rotation.z = -s * 0.46;
    box(body, purple, s * 0.836, 0.451, 0, 0.372, 0.42, 0.86, 0.15, 0.4);
    for (let j = 0; j < 3; j++) {
      let x = (0.77 + j * 0.111) * s;
      rod(body, steel3, [x, 0.531, -0.18], [x, 0.697, 0.32], 0.052, 0.48, 12);
      rod(body, clamp(j) ? iron : steel3, [x, 0.697, 0.32], [x, 0.731, 0.48], 0.057, 0.39, 12);
    }
    for (let j = 0; j < 2; j++) {
      let x = (0.46 + j * 0.192) * s;
      rod(body, steel3, [x, 0.406, 0.963], [x, 0.548, 1.48], 0.096, 0.46, 16);
      ring(body, iron, x, 0.548, 1.48, 0.087, 0.017, 0.26, 18);
      ball(body, flame, x, 0.548, 1.487, 0.067, 0.067, 0.012, -1);
    }
    box(body, red4, s * 0.475, 0.773, 1.239, 0.438, 0.087, 0.08, 0.04, -1).rotation.z = 0.25 * s;
    box(body, black2, s * 0.541, 0.891, 1.114, 0.094, 0.62, 0.128, 0.042).rotation.x = 0.23;
    let blade = wing(body, s, 1.06, true);
    blade.position.set(0, 1.04, 1.185);
    rod(driver2, purple, [s * 0.276, 0.961, 0.074], [s * 0.464, 0.777, -0.13], 0.123);
    rod(driver2, black2, [s * 0.464, 0.777, -0.13], [s * 0.32, 0.96, -0.417], 0.116);
    cyl(driver2, flame, s * 0.35, 0.867, -0.314, 0.113, 0.045, 0.113, 12, -1).rotation.x = -1.06;
  }
  box(body, black2, 0, 0.531, 1.233, 0.793, 0.585, 0.253, 0.089, 0.28);
  skull(body, 0, 0.578, 1.384, 0.526, red4);
  let emblem = skull(bonnet, 0, 0.258, -0.048, 0.399);
  emblem.rotation.x = -1.571;
  emblem.rotation.z = PI;
  emblem.scale.z = 0.13;
  ball(driver2, black2, 0, 0.839, 0.114, 0.383, 0.491, 0.314, 0.12);
  ball(driver2, 11342141, 0, 1.056, 0.105, 0.446, 0.138, 0.46, 0.12);
  ball(head, cloak, 0, 0, 0.024, 0.638, 0.651, 0.632, 0.2, 32);
  ball(head, purple, 0, 0.108, 9e-3, 0.627, 0.601, 0.613, 0.21, 32);
  ball(head, pit, 0, -0.021, -0.175, 0.592, 0.57, 0.593, 0.15, 32);
  let mask = skull(head, 0, -0.018, -0.491, 1.116);
  mask.rotation.y = PI;
  for (let s of both4) {
    let horn = group(head, s * 0.421, 0.393, 0.026);
    horn.rotation.z = -s * 0.57;
    cyl(horn, iron, 0, 0.12, 0, 0.156, 0.28, 0.104, 12, 0.3);
    cyl(horn, flame, 0, 0.207, 0, 0.121, 0.042, 0.113, 12, -1);
    cyl(horn, steel3, -0.041 * s, 0.415, 0, 0.112, 0.36, 1e-3, 12, 0.47).rotation.z = s * 0.26;
    ball(head, flame, s * 0.197, 0.027, 0.609, 0.154, 0.046, 0.025, -1).rotation.z = s * 0.36;
    for (let i = 0; i < 3; i++) box(head, steel3, s * 0.212, -0.12 - i * 0.067, 0.591, 0.16 - i * 0.023, 0.023, 0.038, 0.01, 0.33).rotation.z = 0.32 * s;
  }
  batch(head);
  batch(body);
  batch(driver2);
  return { root, head, animate(dt, v, input, t, home, first2) {
    head.visible = driver2.visible = !first2;
    head.rotation.y = home ? 0.42 : -input * 0.31;
    head.rotation.z = 0.083 * input + 0.025 * Math.sin(t * 2.5);
    head.position.y = 1.56 + 0.018 * Math.sin(t * 3.1);
    w.rotation.z = -input * 0.96;
    for (let k of parts) {
      k.spin.rotation.x -= dt * v / k.radius;
      if (k.front) k.pivot.rotation.y = home ? 0.17 : -input * 0.32;
    }
  } };
}
function humanoid(kind) {
  let base = group(), torso = group(base), arms = [], legs = [], wings = [];
  const skeleton = kind === "bones", vamp = kind === "vampire", monster = kind === "ogre";
  let skin = vamp ? 11713234 : monster ? 9533097 : 8564579, coat = vamp ? 2559015 : monster ? 4794178 : 3497593;
  let h = group(torso, 0, 2.109, 0);
  h.rotation.z = skeleton ? 0.2 : -0.126;
  if (skeleton) {
    skull(h, 0, 0, 0, 0.919, 11730714);
    cyl(torso, bone, 0, 1.318, 0, 0.062, 1.15, 0.066, 7);
    ball(torso, bone, 0, 0.903, 0, 0.291, 0.173, 0.179, 0.03, 9);
    for (let i = 0; i < 5; i++) {
      let r2 = ring(torso, bone, 0, 1.669 - i * 0.129, 0, 0.361 - 0.024 * i, 0.037, 0, 10);
      r2.rotation.x = PI / 2;
      r2.scale.y = 0.67;
    }
  } else {
    box(torso, coat, 0, 1.334, 0, 0.718, 0.9, 0.469, 0.141, 0.07);
    ball(h, skin, 0, 0, 0, 0.383, 0.462, 0.361, 0.06, 16);
    ball(h, pit, 0, 0.271, -0.062, 0.407, 0.257, 0.345);
    ball(h, pit, 0, -0.19, 0.289, 0.224, 0.144, 0.079);
    for (let i = -2; i <= 2; i++) fang(h, i * 0.076, -0.153, 0.364, 0.041, Math.abs(i) === 2 ? 0.193 : 0.082);
    for (let s of both4) {
      ball(h, pit, 0.169 * s, 0.057, 0.296, 0.142, 0.109, 0.072).rotation.z = s * 0.23;
      ball(h, vamp ? red4 : 13041448, 0.169 * s, 0.05, 0.369, 0.065, 0.045, 0.011, -1);
      ball(h, skin, 0.162 * s, 0.146, 0.343, 0.165, 0.048, 0.049).rotation.z = s * 0.42;
      ball(h, skin, 0.356 * s, -0.018, 0.019, 0.102, 0.144, 0.078).rotation.z = -s * 0.536;
      if (monster) cyl(h, bone, 0.324 * s, 0.377, 0, 0.154, 0.482, 0, 9).rotation.z = -s * 0.52;
      if (vamp) {
        let a = wing(base, s, 1.76);
        a.position.set(s * 0.178, 1.534, -0.178);
        batch(a);
        wings.push(a);
        quad(torso, 12651064, [0, 1.45, 0.266], [s * 0.76, 2.15, -0.19], [s * 0.54, 1.17, -0.4], [s * 0.673, 0.225, -0.65]);
      }
    }
    if (vamp) {
      faces(torso, bone, [[-0.244, 1.788, 0.243], [0.244, 1.788, 0.243], [0, 1.164, 0.261]], [0, 1, 2]);
      ball(torso, red4, 0, 1.585, 0.274, 0.077, 0.116, 0.06, -1);
    } else for (let i = 0; i < 4; i++) box(torso, 1840686, -0.18 + i * 0.12, 1.311, 0.239, 0.045, 0.386 - i * 0.041, 0.021).rotation.z = 0.42;
  }
  for (let s of both4) {
    let a = group(base, 0.348 * s, 1.65, 8e-3), l = group(base, 0.159 * s, 0.865, 0);
    arms.push(a);
    legs.push(l);
    let r2 = skeleton ? 0.048 : 0.129, c = skeleton ? bone : skin;
    rod(a, skeleton ? bone : coat, [0, 0, 0], [s * 0.211, -0.468, 0.043], r2 * 1.14);
    ball(a, c, s * 0.211, -0.476, 0.041, r2 * 1.45, r2 * 1.45, r2 * 1.45, 0.04, 9);
    rod(a, c, [s * 0.211, -0.468, 0.043], [s * 0.116, -0.853, 0.249], r2);
    ball(a, c, s * 0.116, -0.884, 0.26, 0.116, 0.128, 0.065, 0.03, 10);
    for (let i = -1; i <= 2; i++) {
      let u = s * 0.116 + i * 0.057;
      rod(a, c, [u, -0.918, 0.299], [u + i * 0.022, -1.095, 0.346], 0.026, 0, 6);
      rod(a, bone, [u + i * 0.022, -1.095, 0.346], [u + i * 0.029, -1.139, 0.422], 0.016, 0, 5);
    }
    rod(l, skeleton ? bone : iron, [0, 0, 0], [s * 0.08, -0.413, 0.115], r2);
    rod(l, c, [s * 0.08, -0.413, 0.115], [s * 0.12, -0.805, -0.039], r2 * 0.85);
    box(l, skeleton ? bone : pit, s * 0.12, -0.833, 0.062, 0.21, 0.137, 0.314, 0.045);
    batch(l);
    batch(a);
  }
  batch(torso);
  return { base, pose(t, reach) {
    for (let i = 0; i < 2; i++) {
      let f = Math.sin(t * 10 + i * PI);
      legs[i].rotation.x = f * 0.55;
      arms[i].rotation.x = -1.01 - f * 0.39 - reach * 0.71;
      arms[i].rotation.z = (i ? 1 : -1) * (0.41 + 0.32 * f);
      if (wings[i]) wings[i].rotation.y = (i ? 1 : -1) * Math.sin(t * 10) * 0.72;
    }
    torso.rotation.x = 0.084 + reach * 0.136;
  } };
}
function wolf() {
  let base = group(), g = group(base), feet = [];
  ball(g, fur, 0, 1.01, 0.05, 0.465, 0.523, 1.067, 0.09, 15);
  ball(g, iron, 0, 1.219, 0.587, 0.583, 0.667, 0.589, 0.09, 15);
  ball(g, fur, 0, 1.592, 0.945, 0.49, 0.536, 0.529);
  ball(g, 7100796, 0, 1.423, 1.273, 0.361, 0.24, 0.457);
  ball(g, pit, 0, 1.49, 1.66, 0.198, 0.121, 0.124);
  ball(g, pit, 0, 1.232, 1.404, 0.328, 0.18, 0.302);
  for (let i = -3; i <= 3; i++) fang(g, i * 0.09, 1.27, 1.65 - 0.023 * i * i, 0.047, Math.abs(i) === 2 ? 0.241 : 0.093);
  for (let s of both4) {
    cyl(g, fur, 0.321 * s, 2.011, 0.908, 0.213, 0.55, 9e-3, 7).rotation.z = -s * 0.31;
    ball(g, pit, s * 0.23, 1.686, 1.356, 0.17, 0.116, 0.095).rotation.z = s * 0.35;
    ball(g, red4, s * 0.229, 1.684, 1.437, 0.119, 0.054, 0.03, -1).rotation.z = s * 0.35;
    ball(g, 16767570, s * 0.229, 1.684, 1.464, 0.019, 0.047, 0.017, -1);
    for (let i = 0; i < 6; i++) fang(g, s * (0.395 + i * 0.025), 1.529 - i * 0.105, 0.936 - i * 0.094, 0.136, 0.459, fur).rotation.z = s * 0.69;
    for (let z of [-0.635, 0.579]) {
      let a = group(base, s * 0.316, 1.04, z);
      feet.push(a);
      ball(a, fur, 0, -0.193, 0, 0.208, 0.412, 0.242, 0.05, 11);
      rod(a, iron, [0, -0.373, 0], [s * 0.08, -0.892, 0.09], 0.115);
      ball(a, pit, s * 0.081, -0.934, 0.168, 0.19, 0.111, 0.247);
      for (let i = -1; i < 2; i++) fang(a, s * 0.081 + i * 0.091, -0.967, 0.391, 0.052, 0.198).rotation.x = -1.31;
      batch(a);
    }
  }
  rod(g, fur, [0, 1, -0.81], [0, 1.42, -1.49], 0.136);
  batch(g);
  return { base, pose(t, reach) {
    feet.forEach((a, i) => a.rotation.x = Math.sin(t * 17 + i * 2.51) * 0.9);
    g.position.y = Math.abs(Math.sin(t * 17)) * 0.164 + reach * 0.14;
  } };
}
function encounters(scene2) {
  const foes = {};
  for (let kind of ["wolf", "bones", "zombie", "vampire", "ogre"]) {
    let actor = foes[kind] = kind === "wolf" ? wolf() : humanoid(kind);
    scene2.add(actor.base);
    actor.base.visible = false;
  }
  const guardian = group(scene2), face = group(guardian), jaw = group(guardian, 0, -0.93, 0.38);
  skull(face, 0, 0, 0, 2.49, red4);
  for (let side of both4) {
    let hood = wing(face, side, 2.21);
    hood.position.set(0.91 * side, -0.1, -0.41);
    cyl(face, iron, side * 0.82, 1.12, -0.12, 0.32, 1.4, 0, 10, 0.31).rotation.z = -side * 0.45;
    for (let j = 0; j < 3; j++) fang(face, side * (0.53 + j * 0.119), -0.695, 0.738 - j * 0.15, 0.097, 0.87 - j * 0.16);
  }
  box(jaw, bone, 0, -0.165, 8e-3, 1.417, 0.23, 0.573, 0.113);
  for (let j = -3; j <= 3; j++) cyl(jaw, bone, j * 0.19, 0.051, 0.201, 0.091, 0.294, 0.018, 7);
  batch(jaw);
  batch(face);
  const warning = group(scene2);
  for (let end of [-1, 1]) {
    box(warning, 16725331, 0, 0, end * 1.56, 5.55, 0.021, 0.11, 0, -1);
    box(warning, 16747570, end * 2.73, 0, 0, 0.085, 0.021, 3.1, 0, -1);
  }
  for (let i = -4; i <= 4; i++) {
    for (let z of [-1, 1]) {
      let dash = box(warning, 15675713, i * 0.56, 0.01, z * 1.2, 0.27, 0.021, 0.55, 0, -1);
      dash.rotation.y = 0.44;
    }
  }
  for (let i of [-1.25, 0, 1.25]) for (let j of [-1, 1]) {
    let v = box(warning, 16767845, i, 0.02, j * 0.39, 0.99, 0.03, 0.22, 0, -1);
    v.rotation.y = -j * 0.92;
  }
  batch(warning);
  let cried = false;
  let triggered = -1;
  const shadows = {};
  for (let name in foes) {
    let sh = group(scene2);
    shade(sh, 0, 0.052, 0, name === "wolf" ? 1.24 : 0.97, name === "wolf" ? 2.08 : 0.72, 0.75, 0.28);
    batch(sh);
    shadows[name] = sh;
  }
  return function update(t, q2, home, first2, play, fx2) {
    for (let m of Object.values(foes)) m.base.visible = false;
    for (let sh of Object.values(shadows)) sh.visible = false;
    const next = home || q2.finish != null ? null : threat(q2.s, Math.max(30, q2.speed * 1.57));
    warning.visible = !!next && q2.struck !== next.gate;
    if (warning.visible) {
      const where = frame(next.gate);
      warning.position.copy(where.at(next.x, 0.086));
      warning.rotation.y = where.yaw + (next.side < 0 ? PI : 0);
      warning.scale.x = next.radius / 2.75;
    }
    if (q2.finish != null) {
      guardian.visible = false;
      return;
    }
    let u = (q2.s - 454) / 46;
    guardian.visible = !home && u > 0 && u < 1;
    if (!guardian.visible) cried = false;
    else {
      let dive = clamp((u - 0.18) / 0.5), rise = clamp((u - 0.83) / 0.17);
      let a = frame(492);
      guardian.position.copy(a.at(2.51, 5.66 - dive * 3.68 + rise * 4.97));
      guardian.rotation.set(0.19 + 0.21 * rise, a.yaw, 0.145 * Math.sin(t * 6));
      jaw.rotation.x = 0.31 + Math.sin(t * 21) * 0.41;
      jaw.position.y = -1.12 - 0.5 * dive;
      if (play && u > 0.41 && !cried) {
        cried = true;
        fx2("howl", -0.05, 0.7, 0.68);
      }
    }
    if (home || q2.s < 2) {
      triggered = -1;
      return;
    }
    for (let [s, kind, side] of beats) {
      if (kind === "guardian") continue;
      let runner = kind === "wolf", fly = kind === "vampire", d = q2.s - s;
      if (d < -34 || d > (runner ? 51 : 6)) continue;
      let { base, pose: pose2 } = foes[kind], { u: u2, reach, lead, x } = lunge(d, runner, side);
      if (d > -23 && triggered !== s && play) {
        triggered = s;
        fx2(runner ? "howl" : fly ? "snarl" : "groan", side * 0.79, 0.69, kind === "ogre" ? 0.62 : runner ? 0.79 : 1.08);
      }
      let turn = clamp((u2 - 0.41) * 6), jump = runner ? Math.sin(PI * clamp((u2 - 0.53) * 3.1)) : Math.sin(PI * clamp((d + 11) / 12));
      let a = frame(q2.s + lead);
      let h = fly ? 4.85 - 4.33 * reach + Math.sin(t * 6) * 0.279 : runner ? jump * 1.137 : -1.35 + 1.474 * clamp((d + 28) / 9) + jump * 0.534;
      base.position.copy(a.at(x, h));
      base.rotation.y = a.yaw + (runner ? side * (PI * (1 - turn) - 0.25) : -side * (0.487 + reach * 0.08));
      base.rotation.z = side * reach * 0.123;
      base.scale.setScalar(runner ? 1.17 : kind === "ogre" ? 1.52 : 1.27);
      base.visible = true;
      let shadow = shadows[kind];
      shadow.visible = true;
      shadow.position.copy(a.at(x, 0));
      shadow.rotation.y = a.yaw;
      pose2(t, reach);
    }
  };
}

// docs/night.js
var seed2 = 93106;
var rand2 = () => (seed2 = Math.imul(1664525, seed2) + 1013904223 >>> 0) / 4294967296;
var brick = 3747914;
var stone = 6905977;
var roof = 1511722;
var black = 722709;
var rust = 7811921;
var wood2 = 2627365;
var light = 16753449;
var ember = 16734241;
var both5 = [-1, 1];
function tree2(p, x, z, size2) {
  let q2 = group(p, x, 0, z);
  q2.rotation.y = rand2() * TAU;
  q2.scale.setScalar(size2);
  function split(a, b, r2, n) {
    const dir = b.clone().sub(a), obj = cyl(q2, n > 1 ? wood2 : black, ...a.clone().lerp(b, 0.5).toArray(), r2, dir.length() + r2 * 0.23, n ? r2 * 0.62 : 4e-3, 6, 0);
    obj.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
    if (!n) return;
    for (let s of both5) {
      let c = dir.clone().multiplyScalar(0.44 + 0.35 * rand2());
      c.x += s * dir.length() * (rand2() * 0.58 + 0.24);
      c.z += dir.length() * (rand2() - 0.5);
      c.y += dir.length() * (rand2() - 0.35) * 0.73;
      split(b, c.add(b), r2 * (s > 0 ? 0.54 : 0.68), n - 1);
    }
  }
  split(V(0, -0.14, 0), V(0.45 - rand2(), 2.9, 0), 0.53, 4);
  for (let i = 0; i < 4; i++) split(V(0, 1, 0), V(Math.cos(i * 1.61) * 1.66, 0.03, Math.sin(i * 1.61) * 1.61), 0.206, 0);
}
function grave(p, x, z, h) {
  let q2 = group(p, x, 0, z);
  q2.scale.setScalar(h);
  q2.rotation.y = rand2() * 2.6;
  q2.rotation.z = (rand2() - 0.5) * 0.47;
  box(q2, brick, 0, 0.135, 0, 1.13, 0.27, 0.723);
  if (rand2() < 0.45) {
    box(q2, stone, 0, 1, 0, 0.292, 1.91, 0.327);
    box(q2, stone, 0, 1.435, 0, 1.14, 0.294, 0.342);
  } else {
    box(q2, stone, 0, 0.783, 0, 0.886, 1.27, 0.357);
    cyl(q2, stone, 0, 1.4, 0, 0.447, 0.357, 0.447, 12, 0).rotation.x = PI / 2;
    for (let s of both5) {
      box(q2, brick, 0, 1.194, s * 0.185, 0.097, 0.716, 0.042);
      box(q2, brick, 0, 1.292, s * 0.189, 0.434, 0.092, 0.043);
      for (let j = 0; j < 2; j++) box(q2, brick, 0, 0.68 - j * 0.15, s * 0.18, 0.483 - j * 0.115, 0.036, 0.014);
    }
  }
}
function pumpkin(g, x, z, h, yaw) {
  let p = group(g, x, 0.44 * h, z);
  p.rotation.y = yaw;
  p.scale.setScalar(h);
  for (let j = 0; j < 8; j++) {
    let a = j * TAU / 8;
    ball(p, j % 2 ? 15486216 : 13382409, 0.246 * Math.cos(a), 0, 0.246 * Math.sin(a), 0.302, 0.46, 0.302, 0.037, 8);
  }
  cyl(p, 6045749, 0, 0.526, 0, 0.087, 0.247, 0.048, 6).rotation.z = -0.24;
  for (let s of both5) {
    faces(p, 16772931, [[s * 0.066, 0.061, 0.565], [s * 0.339, 0.217, 0.466], [s * 0.27, -0.017, 0.512]], [0, 1, 2]);
    faces(p, 16761903, [[s * 0.415, -0.054, 0.429], [s * 0.29, -0.111, 0.532], [s * 0.206, -0.26, 0.456], [s * 0.049, -0.194, 0.536], [0, -0.074, 0.563], [s * 0.157, -0.137, 0.547]], [0, 1, 2, 1, 2, 5, 5, 2, 3, 5, 3, 4]);
  }
}
function turret(p, x, z, h, r2) {
  let q2 = group(p, x, 0, z);
  cyl(q2, brick, 0, h / 2, 0, r2, h, r2 * 0.84, 9, 0);
  for (let u of [0.28, 0.586, 0.95, 1]) cyl(q2, stone, 0, u * h, 0, r2 * 1.024, h * 0.041, r2 * 1.024, 9, 0);
  cyl(q2, roof, 0, 1.301 * h, 0, r2 * 1.21, h * 0.639, 0.038, 9, 0);
  cyl(q2, black, 0, 1.61 * h, 0, 0.089, 2.4, 0.014, 5, 0);
  for (let j = 0; j < 8; j++) {
    let a = group(q2);
    a.rotation.y = j * TAU / 8;
    for (let y of [0.41, 0.76]) {
      let win = rand2() > 0.4 ? light : rust;
      box(a, win, 0, h * y, r2 * 0.901, r2 * 0.217, h * 0.144, r2 * 0.128, 0, -1);
      box(a, roof, 0, h * y, r2 * 0.98, r2 * 0.278, 0.089, 0.09);
    }
  }
}
function castle(scene2, x, z, yaw, scale) {
  let q2 = group(scene2, x, 0, z);
  q2.rotation.y = yaw;
  let p = group(q2);
  p.scale.setScalar(scale);
  for (let i = -2; i <= 2; i++) {
    let h = [9, 14, 20, 12, 7][i + 2];
    turret(p, i * 4, Math.abs(i) * 2, h, 2.3);
  }
  box(p, roof, 0, 4.6, 2.5, 18, 9.2, 5.5);
  for (let i = 0; i < 9; i++) box(p, brick, i * 1.9 - 7.65, 9.6, 4.81, 1.14, 1.83, 1.18);
  for (let i = -3; i <= 3; i++) {
    box(p, i % 2 ? light : ember, i * 1.41, 6.65, 5.29, 0.495, 2, 0.22, 0, -1);
    box(p, roof, i * 1.41, 6.65, 5.431, 0.572, 0.09, 0.12);
  }
  batch(q2);
}
function gate(scene2, s, hero) {
  let q2 = along(scene2, s);
  for (let side of both5) {
    let a = group(q2, 7.79 * side, 0, 0);
    box(a, brick, 0, 3.42, 0, 1.32, 6.84, 1.57);
    for (let h of [0.282, 1.24, 4.31, 6.8]) box(a, stone, 0, h, 0, 1.599, 0.298, 1.82);
    cyl(a, roof, 0, 8.37, 0, 1.24, 2.99, 0.014, 4).rotation.y = PI / 4;
    box(a, light, 0, 5.4, 0.81, 0.37, 1.26, 0.106, 0, -1);
    rod(q2, brick, [side * 7.54, 3.25, 0], [side * 4.83, 6.02, 0], 0.412);
    for (let i = 0; i < 6; i++) {
      let x = side * (1.43 + i * 0.886);
      cyl(q2, black, x, 6.896, 0, 0.38, 1.51 - i * 0.069, 0, 4);
      cyl(q2, ember, x, 5.465, 0, 1e-3, 0.63, 0.219, 5, -1);
    }
  }
  box(q2, brick, 0, 6.139, 0, 15.68, 1.015, 1.38);
  box(q2, rust, 0, 6.62, 0, 15, 0.145, 1.493);
  box(q2, ember, 0, 5.731, 0, 14.6, 0.058, 1.493, 0, -1);
  skull(q2, 0, 6.326, 0.697, 2.895, 16717320);
  if (hero) {
    const back = group(q2);
    back.rotation.y = PI;
    skull(back, 0, 6.326, 0.697, 2.895, 16717320);
    for (let side of both5) {
      const m = wing(back, side, 3.76);
      m.position.set(side * 0.84, 6.352, 0.16);
    }
  }
  for (let s2 of both5) {
    let m = wing(q2, s2, 3.76);
    m.position.set(s2 * 0.84, 6.352, 0.16);
  }
  if (hero) for (let i = 0; i < 20; i++) for (let j = 0; j < 3; j++) box(q2, (i + j) % 2 ? 14400929 : 1380903, -5.51 + i * 0.58, 0.018, (j - 1) * 0.58, 0.582, 8e-3, 0.582, 0, -1);
  batch(q2);
}
function darkWorld(scene2) {
  const lights = [];
  function glow2(p, x, y, z, radius, energy2 = 0.5, color = "255,82,8") {
    lights.push({ pos: p.localToWorld(V(x, y, z)), color, radius, energy: energy2 });
  }
  let N = Math.round(length / 4) * 2, step = length / N;
  const g0 = group(scene2);
  for (let x = -130; x < 380; x += 25) for (let z = -275; z < 210; z += 25) quad(g0, 1577767, [x, -0.15, z], [x + 25, -0.15, z], [x + 25, -0.15, z + 25], [x, -0.15, z + 25]);
  batch(g0);
  let g;
  for (let j = 0; j < N; j++) {
    let strip = function(x1, x2, h1, h2, c) {
      return quad(g, c, a.at(x1, h1).toArray(), a.at(x2, h2).toArray(), b.at(x2, h2).toArray(), b.at(x1, h1).toArray());
    };
    if (j % 12 === 0) {
      g = group(scene2);
      g.range = 163;
    }
    let s = j * step, a = frame(s), b = frame(s + step);
    for (let side of both5) {
      for (let k = 0; k < 4; k++) {
        let t = k * 1.5 * side;
        let brightness = Math.max(0, Math.cos((j + 0.5) * TAU / 8)) ** 2;
        let base = 2105141 + (k % 2 ? 197385 : 65798) + Math.floor(k * k * brightness * 2) * 131328;
        let road = strip(t, t + side * 1.5, 0, 0, base);
        road.gloss = -1.25;
      }
      strip(side * 5.61, side * 5.776, 0.012, 0.012, 16362337);
      strip(side * 6, side * 6.604, 0, 0.094, j % 2 ? 10433041 : 2627634);
      strip(side * 6.604, side * 6.805, 0.094, 0.017, j % 2 ? 16741656 : 6898307);
      strip(side * 6.805, side * 8.173, 0.017, 0, 2627887);
      strip(side * 8.13, side * 8.13, 0, 0.62, j % 3 ? brick : 3221310);
      strip(side * 8.13, side * 8.48, 0.62, 0.62, stone);
      strip(side * 8.105, side * 8.105, 0.42, 0.465, j % 4 === 0 ? light : rust);
      const edge = along(g, s, side * 8.313);
      if (j % 2 === 0) {
        box(edge, brick, 0, 0.644, 0, 0.44, 1.35, 0.471);
        box(edge, stone, 0, 1.36, 0, 0.57, 0.14, 0.564);
        cyl(edge, black, 0, 1.62, 0, 0.24, 0.479, 0, 4);
      }
      if (j % 8 === 0) {
        let lamp = along(g, s, side * 8.41);
        cyl(lamp, black, 0, 2.05, 0, 0.11, 4.1, 0.065, 7);
        rod(lamp, black, [0, 4.01, 0], [-side * 1.15, 3.974, 0], 0.062, 0, 6);
        rod(lamp, black, [0, 3.33, 0], [-side * 0.83, 4, 0], 0.055, 0, 5);
        let x = -side * 1.078;
        cyl(lamp, black, x, 3.795, 0, 0.406, 0.452, 0.035, 4);
        cyl(lamp, 16762709, x, 3.288, 0, 0.201, 0.611, 0.279, 6, -1);
        cyl(lamp, rust, x, 2.954, 0, 0.238, 0.107, 0.278, 6);
        for (let t of both5) box(lamp, black, x + 0.173 * t, 3.283, 0.163, 0.027, 0.625, 0.038);
        glow2(lamp, x, 3.28, 0, 2.259, 0.69);
      }
      if (j % 5 === 2) {
        let h = 0.68 + rand2() * 0.79, x = side * 7.34;
        let o = along(g, s, x);
        pumpkin(o, 0, 0, h, -side * 0.534);
        glow2(o, 0, h * 0.49, 0, h * 1.56, 0.386);
      }
      if (j % 2 === 0 && j % 8 < 5) {
        for (let t = 0; t < 5; t++) {
          let f = along(g, s + t * 0.787, side * 8.591);
          box(f, black, 0, 1.173, 0, 0.067, 1.417, 0.067);
          cyl(f, black, 0, 1.928, 0, 0.114, 0.32, 2e-3, 4, 0);
        }
        box(along(g, s + step, side * 8.591), black, 0, 1.347, 0, 0.074, 0.068, 4.15);
      }
      if (j % 5 === 1 && bend(s) * side < -0.016) {
        let q2 = along(g, s, side * 8.16, 1.318);
        q2.rotation.y -= side * 0.89;
        box(q2, black, 0, 0, 0, 2.715, 1.316, 0.159);
        for (let u of both5) for (let v of both5) box(q2, 16746017, u * 0.617, v * 0.227, 0.091, 0.698, 0.216, 0.041, 0, -1).rotation.z = side * v * 0.715;
      }
    }
    if (j % 12 === 11 || j === N - 1) batch(g);
  }
  for (let s = 0; s < length; s += 17) {
    let decor = group(scene2);
    decor.range = 124;
    for (let z of both5) {
      let { x, z: zz } = frame(s).at(z * (13.5 + rand2() * 7));
      if (d2(x, zz) > 144) tree2(decor, x, zz, 0.837 + rand2() * 0.69);
      for (let i = 0; i < 9; i++) {
        const pos = frame(s + rand2() * 17).at(z * (10.43 + rand2() * 25));
        if (d2(pos.x, pos.z) > 94) grave(decor, pos.x, pos.z, 0.76 + rand2() * 0.984);
      }
    }
    batch(decor);
  }
  for (let a of [[43, 34, -2.4, 0.83], [-49, -78, 0.7, 1.35], [65, -173, 0, 1.4], [116, -98, 0, 1.15], [201, -98, 3, 0.96], [242, 58, -1, 1.2], [95, -5, 2, 1.1], [-49, 61, 2, 1.3]]) castle(scene2, ...a);
  for (let s of [14, 229, 510, 738, 951]) gate(scene2, s, s === 14);
  let flock = [];
  for (let j = 0; j < 14; j++) {
    let base = group(scene2), w = [];
    for (let s of both5) {
      let q2 = group(base);
      faces(q2, black, [[0, 0, 0], [s * 0.386, 0.27, 0.12], [s * 0.847, 0.31, 0.12], [s * 0.555, -0.032, 0], [s * 0.42, 0.045, 0], [s * 0.22, -0.157, 0]], [0, 1, 4, 1, 2, 4, 2, 3, 4, 0, 4, 5]);
      batch(q2);
      w.push(q2);
    }
    flock.push({ base, w });
  }
  crypt(scene2);
  let meet = encounters(scene2);
  return { lights, update(t, q2, home, first2, play, fx2) {
    meet(t, q2, home, first2, play, fx2);
    flock.forEach(({ base, w }, i) => {
      let k = t * 1.9 + i * 2.39;
      let f = frame(q2.s + (home ? -19 - i : 20 + i * 1.51));
      base.position.copy(f.at(home ? 11 + i * 0.76 + 6 * Math.sin(k * 0.19) : Math.sin(k * 0.44) * 8, home ? 4.6 + Math.sin(k) * 1.7 : 5 + Math.sin(k) * 1.824));
      base.rotation.y = f.yaw + (home ? 0.64 : 0);
      for (let j = 0; j < 2; j++) w[j].rotation.z = (j ? 1 : -1) * Math.sin(k * 6.5) * 0.72;
    });
  } };
}
function crypt(scene2) {
  let wall = group(scene2);
  wall.range = 148;
  const arch = (f, j, y = 0) => f.at(Math.sin(j * PI / 12) * 8.74, 3.54 + Math.cos(j * PI / 12) * 4.94 + y).toArray();
  for (let i = 0; i < 18; i++) {
    let s = 426 + i * 4, a = frame(s), b = frame(s + 4);
    for (let t of both5) {
      quad(wall, 1905710, a.at(8.69 * t).toArray(), a.at(8.69 * t, 3.59).toArray(), b.at(8.69 * t, 3.59).toArray(), b.at(8.69 * t).toArray());
      let q2 = along(wall, s, 7.972 * t);
      box(q2, brick, 0, 2.132, 0, 0.847, 4.301, 0.709);
      box(q2, stone, 0, 3.759, 0, 1.099, 0.235, 1.028);
      if (i % 2) skull(q2, -t * 0.42, 2.28, 0.29, 1.052, ember).rotation.y = -t * 0.78;
    }
    for (let j = -6; j < 6; j++) {
      quad(wall, i % 2 ? 1642530 : 1839405, arch(a, j), arch(a, j + 1), arch(b, j + 1), arch(b, j));
      rod(wall, 5322587, arch(a, j, -0.139), arch(a, j + 1, -0.139), 0.227, 0.044, 6);
      if (i % 3 === 0) rod(wall, 16471319, arch(a, j, -0.372), arch(a, j + 1, -0.372), 0.047, -1, 5);
    }
  }
  batch(wall);
}

// docs/weather.js
var surface = (w, h) => {
  let c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c.getContext("2d");
};
function clouds() {
  const c = surface(1536, 512), noise = surface(1536, 512);
  let seed3 = 23671;
  let random = () => (seed3 = Math.imul(1664525, seed3) + 1013904223 >>> 0) / 4294967296;
  for (let n = 0; n < 8; n++) {
    let w = 12 << n, h = 7 << n, cell = surface(w, h), d = cell.createImageData(w, h);
    for (let j = 0; j < d.data.length; j += 4) {
      d.data[j] = d.data[j + 1] = d.data[j + 2] = random() * 255;
      d.data[j + 3] = 255;
    }
    cell.putImageData(d, 0, 0);
    noise.globalAlpha = n ? 0.42 * Math.pow(0.81, n) : 1;
    noise.drawImage(cell.canvas, 0, 0, 1536, 512);
  }
  const pix = noise.getImageData(0, 0, 1536, 512), a = pix.data;
  for (let y = 0; y < 512; y++) for (let x = 0; x < 1536; x++) {
    let k = (y * 1536 + x) * 4, n = (a[k] / 255 - 0.5) * 2, alt = y / 512;
    let gap2 = clamp(1.07 - Math.abs(n + 0.06) * 3.9);
    let bright = Math.pow(gap2, 3) * 0.32 + alt ** 1.4 * 0.44 + n * 0.49;
    a[k] = 12 + bright * 65 + alt ** 3 * 48;
    a[k + 1] = 7 + bright * 99 + alt ** 2 * 19;
    a[k + 2] = 35 + bright * 144 + alt * 41;
  }
  c.putImageData(pix, 0, 0);
  for (let i = 0; i < 680; i++) {
    c.fillStyle = "rgba(204,228,255," + random() * 0.75 + ")";
    c.beginPath();
    c.arc(random() * 1536, random() * 399, random() * 1.24, 0, TAU);
    c.fill();
  }
  const moon = surface(512, 512);
  glow(moon, 256, 256, 256, "145,188,255", 0.9);
  glow(moon, 256, 256, 136, "197,230,255", 0.86);
  moon.beginPath();
  moon.arc(256, 256, 90, 0, TAU);
  moon.clip();
  moon.fillStyle = "#e6faff";
  moon.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 350; j++) {
    let x = random() * 180 + 166, y = random() * 180 + 166;
    moon.fillStyle = "rgba(38,88,162," + random() * 0.095 + ")";
    moon.beginPath();
    moon.arc(x, y, random() ** 3 * 16, 0, TAU);
    moon.fill();
  }
  moon.globalAlpha = 0.22;
  moon.drawImage(noise.canvas, 0, 0, 450, 450);
  return [c.canvas, moon.canvas, noise.canvas];
}
function glow(c, x, y, r2, rgb, a) {
  if (r2 < 0.35 || a < 0.01) return;
  let grad = c.createRadialGradient(x, y, 0, x, y, r2);
  for (let [u, v] of [[0, 1], [0.09, 0.8], [0.28, 0.38], [0.6, 0.12], [1, 0]]) grad.addColorStop(u, "rgba(" + rgb + "," + v * a + ")");
  c.fillStyle = grad;
  c.fillRect(x - r2, y - r2, 2 * r2, 2 * r2);
}
function fork(w, h) {
  const c = surface(w, h);
  function branch(x, y, size2, l, depth) {
    c.lineWidth = size2;
    c.shadowBlur = size2 * 4;
    c.shadowColor = "#c4eaff";
    c.strokeStyle = depth ? "#b2dcff" : "#fff";
    let pts = [[x, y]];
    for (let i = 0; i < l; i++) {
      x += h * (Math.random() - 0.53) * 0.032;
      y += h * (Math.random() * 0.017);
      if (Math.random() < 0.09) x += h * (Math.random() - 0.55) * 0.14;
      if (!depth && Math.random() < 0.22) branch(x, y, size2 * 0.42, Math.random() * 23, 1);
      pts.push([x, y]);
    }
    c.lineWidth = size2;
    c.beginPath();
    for (let p of pts) c.lineTo(...p);
    c.stroke();
  }
  branch(w * (0.22 + Math.random() * 0.56), 0, Math.max(1, h * 3e-3), 70, 0);
  return c.canvas;
}
function weather(back, front) {
  const [cloud, moon, noise] = clouds(), bg = back.getContext("2d"), fx2 = front.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let bolt, previous = 0, seed3 = 11, homeBolt;
  let dust = Array.from({ length: 205 }, () => [Math.random(), Math.random(), Math.random()]);
  const P = V(), proj = new T.Matrix4();
  function paint3(camera2, lights, t, flash2, home, boost, hit, inside) {
    let w = back.width, h = back.height;
    if (w !== innerWidth || h !== innerHeight) {
      w = back.width = front.width = innerWidth;
      h = back.height = front.height = innerHeight;
      bolt = null;
      homeBolt = null;
    }
    let dir = camera2.getWorldDirection(V()), yaw = Math.atan2(dir.x, -dir.z), pan = (yaw / TAU + 1) % 1;
    let horizon2 = home ? h * 0.416 : h * (camera2.fov > 65 ? 0.38 : 0.289);
    const scroll = (pan * w * 2 + t * 1.7) % (w * 2);
    bg.drawImage(cloud, -scroll, -h * 0.235, w * 2, h * 0.74);
    bg.drawImage(cloud, 2 * w - scroll, -h * 0.235, w * 2, h * 0.74);
    bg.fillStyle = "#3e497d";
    bg.fillRect(0, h * 0.504, w, h * 0.5);
    let m = home ? h * 0.56 : h * 0.43, mx = home ? w * 0.574 : w * (0.5 + Math.sin(yaw * 2 + 0.66) * 0.82);
    let my = home ? h * 0.119 : horizon2 - h * 0.146;
    bg.drawImage(moon, mx - m / 2, my - m / 2, m, m);
    bg.globalAlpha = 0.1;
    bg.drawImage(noise, -(t * 4e-3 % 1) * w, 0, w * 2, h * 0.43);
    bg.globalAlpha = 1;
    if (home && !reduced) {
      homeBolt ??= fork(w, h);
      bg.globalAlpha = 0.73;
      bg.drawImage(homeBolt, w * 0.25, 0);
      bg.globalAlpha = 1;
    }
    if (flash2 > 0 && !reduced) {
      if (!bolt || previous === 0) bolt = fork(w, h);
      bg.fillStyle = "rgba(157,189,255," + flash2 * 0.68 + ")";
      bg.fillRect(0, 0, w, h * 0.57);
      bg.globalAlpha = Math.min(1, flash2 * 2.7);
      bg.drawImage(bolt, 0, 0);
      bg.globalAlpha = 1;
    }
    previous = flash2;
    fx2.clearRect(0, 0, w, h);
    fx2.globalCompositeOperation = "lighter";
    proj.multiplyMatrices(camera2.projectionMatrix, camera2.matrixWorldInverse);
    for (let { pos, color, radius, energy: energy2 } of lights) {
      let d = pos.distanceTo(camera2.position);
      if (d > 80 || d < 1.2) continue;
      P.copy(pos).applyMatrix4(proj);
      if (P.z < 0 || P.z > 1 || Math.abs(P.x) > 1.23 || Math.abs(P.y) > 1.32) continue;
      let x = (P.x + 1) * w * 0.5, y = (1 - P.y) * h * 0.5, r2 = Math.min(0.3 * h, radius * h / d);
      glow(fx2, x, y, r2, color, energy2 * clamp(1 - d / 82) * (0.92 + 0.07 * Math.sin(t * 6.1 + d)));
    }
    if (!home) {
      let grad = fx2.createLinearGradient(0, horizon2 - h * 0.064, 0, horizon2 + h * 0.103);
      grad.addColorStop(0, "rgba(128,156,255,0)");
      grad.addColorStop(0.48, "rgba(128,161,255,.15)");
      grad.addColorStop(1, "rgba(87,150,228,0)");
      fx2.fillStyle = grad;
      fx2.fillRect(0, horizon2 - h * 0.064, w, h * 0.167);
    }
    if (!reduced && !inside) {
      fx2.lineWidth = 0.93;
      fx2.strokeStyle = "rgba(157,203,255,.23)";
      fx2.beginPath();
      for (let [a, b, z] of dust) {
        let x = (a + t * (0.16 + z * 0.22)) % 1 * w, y = (b + t * (0.8 + z * 0.7)) % 1 * h;
        fx2.moveTo(x, y);
        fx2.lineTo(x + h * 9e-3 * z, y + h * 0.037 * z);
      }
      fx2.stroke();
      for (let [a, b, z] of dust.slice(0, 36)) {
        let x = (a + t * 0.016) % 1 * w, y = (b + 1 - t * 0.057 % 1) % 1 * h;
        glow(fx2, x, y, z * 5, "255,86,16", 0.84);
      }
    }
    fx2.globalCompositeOperation = "source-over";
    let edge = fx2.createRadialGradient(w / 2, h * 0.52, h * 0.25, w / 2, h * 0.52, Math.hypot(w, h) * 0.52);
    edge.addColorStop(0, "#08031600");
    edge.addColorStop(1, hit ? "#fa364973" : boost ? "#22e1ff62" : "#0601199c");
    fx2.fillStyle = edge;
    fx2.fillRect(0, 0, w, h);
  }
  return paint3;
}

// docs/sound.js
var clips = ["motor", "start", "thunder", "groan", "howl", "air", "boost", "cave", "skid", "snarl"];
function sound() {
  let ctx, bus, master, on = true, loops = {}, loading, alive = false;
  const data = {}, buf = {};
  function preload() {
    for (let n of clips) data[n] = fetch("./audio/" + n + ".mp3").then((r2) => r2.ok ? r2.arrayBuffer() : null).catch(() => null);
  }
  const gain = (v, t) => {
    let g = ctx.createGain();
    g.gain.value = v;
    g.connect(t);
    return g;
  };
  function init() {
    if (!window.AudioContext) return;
    if (!ctx) {
      ctx = new AudioContext();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.ratio.value = 4;
      comp.connect(ctx.destination);
      master = gain(on ? 0.86 : 0, comp);
      bus = gain(0, master);
      loading = Promise.all(clips.map(async (n) => {
        try {
          let a = await data[n];
          if (a) buf[n] = await ctx.decodeAudioData(a);
        } catch {
        }
      })).then(() => {
        for (let [id, n, pan, cut] of [["bass", "motor", -0.18, 520], ["rev", "motor", 0.16, 5100], ["rival", "motor", 0, 3400], ["air", "air", 0, 6e3], ["storm", "cave", 0, 4800], ["skid", "skid", 0, 6200]]) {
          if (!buf[n]) continue;
          let src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), p = ctx.createStereoPanner(), mix = gain(0, bus);
          src.buffer = buf[n];
          src.loop = true;
          f.frequency.value = cut;
          p.pan.value = pan;
          src.connect(f).connect(p).connect(mix);
          src.start(0, id === "rev" ? 1.11 : id === "rival" ? 0.37 : 0);
          loops[id] = { src, mix, p };
        }
      });
    }
    ctx.resume().catch(() => {
    });
  }
  function fx2(n, pan = 0, volume = 0.7, rate = 1) {
    if (!ctx || !on) return;
    loading.then(() => {
      if (!buf[n] || !on || !alive) return;
      let src = ctx.createBufferSource(), p = ctx.createStereoPanner(), mix = gain(volume, bus);
      src.buffer = buf[n];
      src.playbackRate.value = rate;
      p.pan.value = pan;
      src.connect(p).connect(mix);
      const d = src.buffer.duration / rate;
      mix.gain.setValueAtTime(volume, ctx.currentTime + d * 0.7);
      mix.gain.linearRampToValueAtTime(0, ctx.currentTime + d);
      src.start();
      src.onended = () => {
        src.disconnect();
        p.disconnect();
        mix.disconnect();
      };
    });
  }
  function update(running, q2, night2, field, volume = 1) {
    alive = running;
    if (!ctx) return;
    const t = ctx.currentTime;
    bus.gain.setTargetAtTime(running ? volume : 0, t, 0.046);
    if (!running) return;
    let v = Math.abs(q2.speed), gear = Math.min(4, Math.floor(v / 10)), rpm = (v - gear * 6.5) / 15;
    function set(id, value, rate, pan2) {
      const l = loops[id];
      if (!l) return;
      l.mix.gain.setTargetAtTime(value, t, 0.09);
      l.src.playbackRate.setTargetAtTime(rate, t, 0.092);
      if (pan2 !== void 0) l.p.pan.setTargetAtTime(pan2, t, 0.076);
    }
    let load = q2.throttle || 0;
    set("bass", 0.54 + 0.14 * load, (night2 ? 0.57 : 0.71) + rpm * 0.41);
    set("rev", 0.14 + 0.28 * load + Math.min(v / 120, 0.25), (night2 ? 0.85 : 0.98) + rpm * 0.71 + 0.08 * load, 0.17 + q2.steer * 0.19);
    let near = 19, pan = 0, pitch = 1;
    if (field) for (let c of field) {
      if (c === q2 || c.dnf || c.roll?.stopped) continue;
      const dz = wrap(c.s - q2.s + length / 2) - length / 2, dx = c.x - q2.x;
      const distance = Math.hypot(dx, dz);
      if (distance >= near) continue;
      near = distance;
      pan = dx / (distance + 0.5);
      pitch = 0.71 + 0.023 * c.speed + Math.max(-0.15, Math.min(0.15, Math.sign(dz) * (v - c.speed) * 0.012));
    }
    set("rival", 0.33 * (1 - near / 19) ** 1.45, pitch, pan);
    set("air", q2.air ? 0.91 : Math.min(0.68, v * 0.018), 0.67 + v * 0.021, -q2.steer * 0.27);
    set("storm", night2 ? 0.39 : 0, 0.82);
    set("skid", q2.air ? 0 : q2.landing ? q2.landing * 0.91 : q2.spin > 0 ? 0.44 : q2.oil > 0 ? 0.24 : q2.slide > 0.5 ? 0.16 : 0, 0.8 + Math.min(0.5, v / 80), q2.steer * 0.5);
  }
  preload();
  return { init, update, fx: fx2, mute(value) {
    on = !value;
    if (ctx) master.gain.setTargetAtTime(on ? 0.86 : 0, ctx.currentTime, 0.03);
  } };
}

// docs/finish.js
var $3 = (id) => document.getElementById(id);
var smooth = (t) => (t = clamp(t), t * t * (3 - 2 * t));
var reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
var FADE = 1.12;
function finishCamera(camera2, q2, time, cockpit) {
  const f = frame(q2.s);
  const crane = smooth((time - 0.12) / 1.84), pan = PI * crane, side = -q2.roll.side;
  const settle = reduce() ? Number(time > 0.77) : smooth((crane - 0.46) / 0.54);
  const angle = reduce() ? 0 : pan;
  const inside = cockpit ? 1 - smooth(time / 0.45) : 0;
  const height = 3.38 + 2.7 * Math.sin(angle) - 1.838 * inside;
  const boom = f.at(clamp(q2.x + side * 6.2 * Math.sin(angle), -6.3, 6.3), height);
  boom.addScaledVector(f.dir, -6.35 * Math.cos(angle) * (1 - inside) - 0.055 * inside);
  const dolly = smooth((time - 2) / 5);
  const narrow = clamp((1.78 - camera2.aspect) / 0.53);
  const end = frame(40.6 - dolly * 1.03 + narrow * 1.22).at(0.67 * side, 4.83 - dolly * 0.69);
  camera2.position.copy(boom.lerp(end, settle));
  const target = f.at(q2.x, 0.91 + 0.33 * inside).addScaledVector(f.dir, 2.75 * (1 - crane) + inside);
  target.lerp(frame(25.7).at(0, 0.84), settle);
  camera2.fov = 53 + 23 * inside + 6 * Math.sin(angle) - settle * (7.7 + dolly * 0.87 - 5.7 * narrow);
  camera2.lookAt(target);
  return 0.089 * settle;
}
function pieces() {
  const colours2 = ["#fff5ac", "#ffcb38", "#34e9ed", "#fa647d", "#fefefe", "#a389ff"];
  return Array.from({ length: 178 }, (_, i) => {
    const side = i % 2 ? 1 : -1, r2 = Math.random;
    return {
      side,
      start: i % 3 * 1.68 + r2() * 0.36,
      x: r2() * 0.1,
      vx: 0.034 + r2() * 0.33,
      vy: 1.04 + r2() * 0.65,
      size: 0.56 + r2() * 0.96,
      rate: 2 + r2() * 6,
      colour: colours2[(i + Math.floor(i / 6)) % colours2.length]
    };
  });
}
function spray(canvas, bits, t) {
  const ctx = canvas.getContext("2d"), w = innerWidth, h = innerHeight;
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  ctx.clearRect(0, 0, w, h);
  for (const p of bits) {
    const u = t - p.start;
    if (u < 0 || u > 3.4) continue;
    const x = p.x + p.vx * (1 - Math.exp(-0.83 * u)) * 1.7 + 0.017 * Math.sin(u * p.rate);
    const y = 1.03 - u * p.vy + 0.53 * u * u;
    if (y < -0.04 || y > 1.04) continue;
    const s = h * 0.012 * p.size;
    ctx.save();
    ctx.translate(w * (p.side > 0 ? x : 1 - x), h * y);
    ctx.rotate(u * p.rate);
    ctx.fillStyle = p.colour;
    ctx.fillRect(-s * 0.5, 0, s, s * 0.55 * Math.cos(u * p.rate * 1.7));
    ctx.restore();
  }
}
function standings(run2) {
  const order = finishOrder(run2), parent = $3("crossings");
  for (let rank = parent.children.length; rank < order.length; rank++) {
    const car = order[rank];
    if (car.ms == null) break;
    const row2 = document.createElement("div"), pos = document.createElement("b"), name = document.createElement("span"), gap2 = document.createElement("span");
    name.textContent = car.bot?.name || "You";
    pos.textContent = rank + 1;
    if (car.bot) pos.style.backgroundColor = "#" + car.bot.paint.toString(16).padStart(6, "0");
    else row2.className = "you";
    gap2.textContent = rank ? "+" + ((car.ms - order[0].ms) / 1e3).toFixed(3) + " s" : timeString(car.ms);
    row2.append(pos, name, gap2);
    parent.append(row2);
  }
}
function startFinish(run2) {
  run2.sceneTime = 0;
  $3("crossings").replaceChildren();
  $3("crossings").hidden = run2.type !== "race";
  $3("victory").hidden = false;
  $3("headline").textContent = run2.type === "race" ? run2.place === 1 ? "YOU WIN!" : placeNo(run2.place).toUpperCase() + " PLACE" : run2.record.lastBest && run2.record.entry.total < run2.record.lastBest ? "NEW BEST!" : "FINISH!";
  $3("flagTime").textContent = timeString(run2.lastSplit);
  run2.bits = reduce() ? [] : pieces();
  $3("curtain").style.opacity = 0;
  if (run2.type === "race") standings(run2);
}
function showFinish(run2, dt) {
  run2.sceneTime += dt;
  if (!run2.online) stepFinish(run2, dt);
  if (run2.type === "race") standings(run2);
  spray($3("confetti"), run2.bits, run2.sceneTime);
  const waiting = run2.online ? !run2.final : run2.field.some((c) => c.finish == null);
  if (waiting) {
    $3("flagTime").textContent = "Finished  " + run2.field.filter((c) => c.finish != null || c.dnf).length + " / " + run2.field.length;
    return false;
  }
  run2.fadeAt ??= Math.max(CELEBRATION, run2.sceneTime + 2.2);
  $3("flagTime").textContent = timeString(run2.lastSplit);
  const fade = smooth((run2.sceneTime - run2.fadeAt) / FADE);
  $3("curtain").style.opacity = fade;
  if (fade < 1) return false;
  $3("victory").hidden = true;
  return true;
}

// docs/map.js
var W = 240;
var H = 174;
var colour = (b) => "#" + b.paint.toString(16).padStart(6, "0");
function path2(s) {
  const f = frame(s);
  return { x: f.pos.x, y: f.pos.z, angle: Math.atan2(f.dir.x, -f.dir.z) };
}
function geometry() {
  const points = Array.from({ length: 360 }, (_, i) => path2(i * length / 360));
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const left = Math.min(...xs), top = Math.min(...ys);
  const w = Math.max(...xs) - left, h = Math.max(...ys) - top;
  const scale = Math.min((W - 52) / w, (H - 47) / h);
  const project = ({ x, y, angle }) => ({ x: W / 2 + scale * (x - left - w / 2), y: H / 2 + scale * (y - top - h / 2), angle });
  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  c.beginPath();
  c.lineJoin = "round";
  for (let p of points) {
    const { x, y } = project(p);
    c.lineTo(x, y);
  }
  c.closePath();
  for (let [width, col] of [[16, "#050921"], [12, "#dce6ff"], [7, "#545680"]]) {
    c.lineWidth = width;
    c.strokeStyle = col;
    c.stroke();
  }
  const flag2 = project(path2(LINE));
  c.save();
  c.translate(flag2.x, flag2.y);
  c.rotate(flag2.angle);
  for (let i = -3; i < 3; i++) for (let j = -1; j <= 0; j++) {
    c.fillStyle = (i + j) % 2 ? "white" : "#050921";
    c.fillRect(i * 3, j * 4, 3.2, 4.1);
  }
  c.restore();
  return { canvas, project };
}
function relativeGap(car, player) {
  if (car.finish != null) return "Finished";
  const d = Math.round(car.dist - player.dist);
  return d === 0 ? "Level" : Math.abs(d) + " m " + (d > 0 ? "ahead" : "behind");
}
function circle(c, x, y, r2, fill, stroke) {
  c.beginPath();
  c.arc(x, y, r2, 0, TAU);
  c.fillStyle = fill;
  c.fill();
  if (stroke) {
    c.lineWidth = 2.1;
    c.strokeStyle = stroke;
    c.stroke();
  }
}
function drawCars(c, track2, field) {
  const positions = field.map((car) => track2.project(path2(car.finish != null ? LINE : car.s)));
  const dots = positions.map(({ x, y }) => ({ x, y }));
  for (let n = 0; n < 8; n++) for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
    const a = dots[i], b = dots[j];
    const vx = b.x - a.x, vy = b.y - a.y, d = Math.hypot(vx, vy), space = i ? 22 : 25;
    if (d >= space) continue;
    const angle = d < 0.35 ? j * 2.4 : Math.atan2(vy, vx);
    const shift = (space - d) * (i ? 0.5 : 1);
    const dx = Math.cos(angle) * shift, dy = Math.sin(angle) * shift;
    if (i) {
      a.x = clamp(a.x - dx, 12, W - 12);
      a.y = clamp(a.y - dy, 12, H - 12);
    }
    b.x = clamp(b.x + dx, 12, W - 12);
    b.y = clamp(b.y + dy, 12, H - 12);
  }
  for (let i = 1; i < dots.length; i++) {
    const a = positions[i], b = dots[i], col = colour(field[i].bot);
    c.strokeStyle = col;
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x, b.y);
    c.stroke();
    circle(c, a.x, a.y, 3.6, col);
  }
  c.font = "bold 15px Arial";
  c.textAlign = "center";
  c.textBaseline = "middle";
  for (let i = 1; i < dots.length; i++) {
    const { x, y } = dots[i];
    circle(c, x, y, 10, colour(field[i].bot), "#080c27");
    const id = field[i].bot.id;
    c.fillStyle = id === 1 || id === 2 ? "white" : "#08102c";
    c.fillText(id + 1, x, y + 0.7);
  }
  const me = positions[0];
  c.save();
  c.translate(me.x, me.y);
  c.rotate(me.angle);
  circle(c, 0, 0, 14, "#091534", "#ffe04d");
  c.beginPath();
  c.moveTo(0, -11);
  c.lineTo(8, 8);
  c.lineTo(0, 4);
  c.lineTo(-8, 8);
  c.closePath();
  c.fillStyle = "white";
  c.fill();
  c.restore();
}
function circuitMap() {
  const box2 = document.getElementById("raceMap"), canvas = document.getElementById("mapView");
  const ctx = canvas.getContext("2d"), gaps = document.getElementById("gaps");
  let track2, rows = [], last2 = -1;
  function setup(run2) {
    box2.hidden = run2?.type !== "race";
    if (box2.hidden) return;
    track2 = geometry();
    last2 = -1;
    gaps.replaceChildren();
    rows = run2.field.slice(1).map(({ bot }) => {
      const el = document.createElement("div"), badge2 = document.createElement("b");
      const name = document.createElement("span"), gap2 = document.createElement("span");
      badge2.style.backgroundColor = colour(bot);
      badge2.textContent = bot.id + 1;
      if (bot.id === 1 || bot.id === 2) badge2.style.color = "white";
      name.textContent = bot.name;
      el.append(badge2, name, gap2);
      gaps.append(el);
      return { el, gap: gap2, id: bot.id };
    });
    update(run2);
  }
  function update(run2) {
    if (box2.hidden || run2.elapsed - last2 < 0.05) return;
    last2 = run2.elapsed;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(track2.canvas, 0, 0, W, H);
    drawCars(ctx, track2, run2.field.filter((q2) => !q2.dnf));
    const me = run2.field[0];
    const order = run2.field.slice(1).sort((a, b) => (a.finish ?? Infinity) - (b.finish ?? Infinity) || b.dist - a.dist);
    order.forEach((car, rank) => {
      const { gap: gap2, el } = rows.find((x) => x.id === car.bot.id);
      const text = car.dnf ? "DNF" : car.finish != null ? placeNo(rank + 1) + " \xB7 Done" : relativeGap(car, me);
      if (gap2.textContent !== text) gap2.textContent = text;
      if (+el.style.order !== rank) el.style.order = rank;
      const status = car.finish != null ? "done" : car.dist < me.dist ? "behind" : "ahead";
      if (el.className !== status) el.className = status;
    });
  }
  return { setup, update };
}

// docs/records.js
var fallback = /* @__PURE__ */ new Map();
var keyFor = ({ type, night: night2, level: level2, track: track2, count: count3 = 3 }) => "nedsCar.records.v1." + [type, tourIds.includes(track2) ? "tour" + track2 : night2 ? "night" : "day", level2].join(".") + (count3 === 3 ? "" : "." + count3);
function read2(key2) {
  if (fallback.has(key2)) return fallback.get(key2);
  try {
    return localStorage.getItem(key2);
  } catch {
    return null;
  }
}
function write(key2, value) {
  try {
    localStorage.setItem(key2, value);
    fallback.delete(key2);
    return true;
  } catch {
    fallback.set(key2, value);
    return false;
  }
}
var initials = (name) => String(name || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3);
var driverKey = "nedsCar.driver";
var driverName = () => initials(read2(driverKey)) || "NED";
function isEntry(e) {
  return !!e && e.name && initials(e.name) === e.name && Array.isArray(e.laps) && [1, 3, 5, 10].includes(e.laps.length) && e.laps.every((v) => Number.isSafeInteger(v) && v > 0) && e.laps.reduce((a, b) => a + b, 0) === e.total && Number.isSafeInteger(e.date) && Number.isInteger(e.place) && e.place >= 1 && e.place <= 5;
}
var empty = () => ({ top: [], quick: null });
function board(filter) {
  try {
    const data = JSON.parse(read2(keyFor(filter)));
    if (!Array.isArray(data?.top)) return empty();
    const top = data.top.filter(isEntry).sort((a, b) => a.total - b.total).slice(0, 5);
    return { top, quick: isEntry(data.quick) ? data.quick : top[0] || null };
  } catch {
    return empty();
  }
}
var fastest = (e) => e ? Math.min(...e.laps) : null;
function record(run2) {
  if (!run2.done || !["trial", "race"].includes(run2.type) || run2.laps.length !== (run2.count || 3)) return null;
  if (run2.record) return run2.record;
  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(-6),
    date: Date.now(),
    name: run2.name || driverName(),
    laps: run2.laps.slice(),
    total: run2.lastSplit,
    place: run2.place
  };
  if (run2.online) return run2.record = { entry, rank: run2.place, lapBest: false, lastBest: null, persistent: false };
  if (!isEntry(entry)) return null;
  const table = board(run2), lastBest = table.top[0]?.total ?? null;
  const lapBest = fastest(table.quick) == null || fastest(entry) < fastest(table.quick);
  if (lapBest) table.quick = entry;
  table.top.push(entry);
  table.top.sort((a, b) => a.total - b.total);
  const rank = table.top.indexOf(entry) + 1;
  table.top.length = Math.min(5, table.top.length);
  const persistent = write(keyFor(run2), JSON.stringify(table));
  run2.record = { entry, rank, lapBest, lastBest, persistent };
  return run2.record;
}
function rename(run2, value) {
  const name = initials(value);
  if (!name || !run2?.record) return;
  let b = board(run2), e = run2.record.entry;
  e.name = name;
  for (let row2 of [...b.top, b.quick]) if (row2 && row2.id === e.id) row2.name = name;
  write(driverKey, name);
  run2.record.persistent = write(keyFor(run2), JSON.stringify(b));
}

// docs/rivals.js
function paddock(scene2) {
  const fleet = group(scene2);
  let models = [], game;
  return (run2, viewer, dt, clock2, cockpit, rear, high) => {
    if (run2 !== game) {
      fleet.clear();
      game = run2;
      models = run2 ? run2.field.slice(1).map((car, i) => makeKart(fleet, car.design || [[1, 2, 6, 3][i], i % 3, [2, 5, 1, 3][i], i, i % 3, i, i % 3, i % 3, i % 3, i, i, 1 + i], true)) : [];
    }
    models.forEach((m, i) => {
      const car = run2.field[i + 1], gap2 = wrap(car.s - viewer.s + length / 2) - length / 2;
      m.root.visible = !car.dnf && (viewer.finish != null ? Math.abs(gap2) < 105 : rear ? gap2 < 1 && gap2 > -100 : gap2 < 100 && gap2 > (cockpit ? -1.72 : high ? -15 : -5.1) && (high || gap2 >= -1.93 || Math.abs(car.x - viewer.x) >= 1.89));
      if (!m.root.visible) return;
      const ground2 = frame(car.s);
      pose(m.root, ground2, car.x, 0.013, car.yaw + (car.spin ? TAU * car.spin / 1.12 : 0), car.shock * 0.13 * car.jolt);
      m.ride(car, ground2);
      m.animate(dt, car.speed, clamp(car.yaw * 1.7 + bend(car.s) * 5, -1, 1), clock2, false, false);
    });
  };
}

// docs/results.js
var $4 = (id) => document.getElementById(id);
var difficulty2 = ["Beginner", "Intermediate", "Advanced"];
var course3 = (run2) => courses[trackId(run2.track, run2.night)].name;
var word = (type) => type === "race" ? "Race" : "Time Trial";
function node(tag, text, cls = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = cls;
  return el;
}
function row(parent, ...cells) {
  const r2 = node("div", "", "line");
  r2.append(...cells);
  parent.append(r2);
  return r2;
}
function renderTable(id, data, current2, compact = false) {
  const root = $4(id);
  root.replaceChildren();
  if (!data.top.length) {
    const box2 = node("div", "", "empty");
    box2.append(node("b", "No times yet"), node("span", "Finish a race to set the first time."));
    root.append(box2);
    return;
  }
  const wide = data.top[0].laps.length !== 3;
  if (!compact) row(root, ...(wide ? ["#", "Driver", "Best", "Total"] : ["#", "Driver", "Lap 1", "Lap 2", "Lap 3", "Total"]).map((x) => node("span", x))).classList.add("heading");
  data.top.forEach((e, i) => {
    const rank = node("b", String(i + 1), "rank");
    const name = node("span", e.name, "tag");
    const splits = compact ? [] : wide ? [node("span", timeString(fastest(e)), "quick")] : e.laps.map((ms) => node("span", timeString(ms), ms === fastest(e) ? "quick" : ""));
    const r2 = row(root, rank, name, ...splits, node("b", timeString(e.total)));
    if (e.id === current2) r2.classList.add("mine");
  });
}
function results({ getRun, config, retry, home, share }) {
  let focus;
  function showScores() {
    const { night: night2, level: level2, type, track: track2, count: count3 } = config();
    $4("filterCount").value = count3 || 3;
    focus = document.activeElement;
    $4("filterType").value = type === "trial" ? "trial" : "race";
    $4("filterTrack").value = tourIds.includes(track2) ? String(track2) : night2 ? "night" : "day";
    $4("filterLevel").value = level2;
    $4("scores").hidden = false;
    document.body.classList.add("showBoard");
    $4("finish").inert = true;
    $4("home").inert = true;
    document.querySelector("nav").inert = true;
    fillScores();
    $4("closeScores").focus({ preventScroll: true });
  }
  function fillScores() {
    $4("scoreTable").classList.toggle("short", $4("filterCount").value !== "3");
    const data = board({ track: +$4("filterTrack").value, count: +$4("filterCount").value, type: $4("filterType").value, night: $4("filterTrack").value === "night", level: +$4("filterLevel").value });
    const lap = data.quick;
    $4("recordLap").replaceChildren();
    if (lap) $4("recordLap").append(node("span", "Fastest lap"), node("b", timeString(fastest(lap))), node("span", lap.name));
    renderTable("scoreTable", data, getRun()?.record?.entry.id);
  }
  function hideScores() {
    $4("scores").hidden = true;
    document.body.classList.remove("showBoard");
    $4("finish").inert = false;
    $4("home").inert = false;
    document.querySelector("nav").inert = false;
    focus?.focus({ preventScroll: true });
  }
  function renderRanks(run2) {
    const { entry, rank, persistent, lapBest } = run2.record;
    const grid = run2.type === "race";
    $4("rankTitle").textContent = grid ? "Race results" : "Top times";
    $4("saved").textContent = !persistent ? "Storage unavailable \xB7 times last for this session" : rank <= 5 ? "Saved in this browser \xB7 No. " + rank + " on the leaderboard" : lapBest ? "Fastest lap saved in this browser" : "Outside the top five";
    if (run2.online) {
      $4("saved").textContent = !run2.final ? "Waiting for the other drivers\u2026" : run2.key ? "Race saved \xB7 Share results with your friends" : run2.key === null ? "Race complete \xB7 Copy the times to share" : "Saving your race\u2026";
      if (run2.final && run2.key) {
        const pts = run2.final.rows.find((row2) => row2.name === entry.name)?.points || 0;
        $4("saved").textContent = pts ? "Saved   \xB7   +" + pts + " points   \xB7   +" + (pts + run2.count) + " coins   \xB7   +" + run2.count * 10 + " XP" : "Saved   \xB7   Two human finishers needed for points";
      }
      $4("compare").disabled = !run2.final;
      $4("compare").textContent = "Copy results";
    }
    if (run2.story) $4("saved").textContent = "\u2605".repeat(run2.stars) + "\u2606".repeat(3 - run2.stars) + "   \xB7   " + (run2.track === 4 ? "Polar Cup complete!" : "Next stop \u2014 " + courses[run2.track + 1].name);
    if (!grid) {
      renderTable("rankRows", board(run2), entry.id, true);
      return;
    }
    const ranks = $4("rankRows");
    ranks.replaceChildren();
    finishOrder(run2).forEach(({ bot, ms, remaining, dnf }, index) => {
      const dot = node("i", "");
      dot.style.background = bot ? "#" + bot.paint.toString(16).padStart(6, "0") : "#ffffff";
      const name = node("span", bot?.name || entry.name + " \xB7 You", "racer");
      name.prepend(dot);
      const score = node("b", ms != null ? timeString(ms) : dnf ? "DNF" : remaining + " m left");
      const r2 = row(ranks, node("b", index + 1, "rank"), name, score);
      if (!bot) r2.classList.add("mine");
    });
  }
  const compareContent = $4("compare").innerHTML;
  function finish(run2) {
    $4("compare").disabled = false;
    $4("compare").innerHTML = compareContent;
    $4("driver").readOnly = !!run2.online;
    document.querySelector(".nameField label").textContent = run2.online ? "Driver" : "Initials";
    document.querySelector(".total small").textContent = run2.count + (run2.count === 1 ? " lap" : " laps");
    $4("compare").onclick = run2.online ? () => share(run2) : showScores;
    const { entry, lastBest, lapBest } = record(run2);
    $4("resultTrack").textContent = [course3(run2), word(run2.type), difficulty2[run2.level]].join("   /   ");
    $4("resultTitle").textContent = run2.type === "race" ? run2.place === 1 ? "YOU WIN!" : placeNo(run2.place).toUpperCase() + " PLACE" : lastBest == null ? "TIME SET!" : entry.total < lastBest ? "NEW BEST!" : "TRIAL COMPLETE";
    $4("driver").value = entry.name;
    $4("totalTime").textContent = timeString(entry.total);
    $4("personal").textContent = lastBest == null ? "First time" : entry.total === lastBest ? "Best matched" : (entry.total < lastBest ? "New best!  \u2212" : "+") + timeString(Math.abs(lastBest - entry.total)) + (entry.total < lastBest ? "" : " vs best");
    $4("splits").replaceChildren();
    entry.laps.forEach((ms, i) => {
      const best = ms === fastest(entry);
      const r2 = row($4("splits"), node("span", "Lap " + (i + 1)), node("small", best ? lapBest ? "LAP RECORD" : "FASTEST" : ""), node("b", timeString(ms)));
      if (best) r2.classList.add("quick");
    });
    if (run2.online) {
      $4("personal").textContent = "Friends";
      $4("resultTrack").textContent = [course3(run2), "Friends", difficulty2[run2.level]].join("   /   ");
    }
    renderRanks(run2);
    $4("again").textContent = run2.online ? "New room" : run2.type === "race" ? "Race again" : "Try again";
    $4("finish").hidden = false;
    $4("again").focus({ preventScroll: true });
  }
  function commitName() {
    let run2 = getRun();
    if (!run2?.record || run2.online) return;
    rename(run2, $4("driver").value);
    $4("driver").value = run2.record.entry.name;
    renderRanks(run2);
  }
  $4("driver").onfocus = (e) => e.target.select();
  $4("driver").oninput = (e) => {
    e.target.value = initials(e.target.value);
    if (e.target.value) commitName();
  };
  $4("driver").onblur = commitName;
  $4("driver").onkeydown = (e) => {
    if (e.key === "Enter") e.target.blur();
  };
  $4("trophy").onclick = $4("compare").onclick = showScores;
  $4("closeScores").onclick = hideScores;
  $4("scores").onclick = (e) => {
    if (e.target === $4("scores")) hideScores();
  };
  tourIds.forEach((i) => $4("filterTrack").add(new Option(courses[i].name, i)));
  for (const id of ["filterCount", "filterType", "filterTrack", "filterLevel"]) $4(id).onchange = fillScores;
  $4("again").onclick = () => {
    $4("finish").hidden = true;
    retry();
  };
  $4("mainMenu").onclick = () => {
    $4("finish").hidden = true;
    home();
  };
  return { finish, hideScores, refresh: renderRanks };
}

// docs/game.js
var $5 = (id) => document.getElementById(id);
var mobile = navigator.maxTouchPoints > 0 || matchMedia("(pointer: coarse)").matches;
var available = mobile && !!(window.DeviceMotionEvent || window.DeviceOrientationEvent);
var useTilt = available;
var first = false;
var enabled2 = true;
document.body.classList.toggle("mobile", mobile);
document.body.classList.toggle("noSensor", !useTilt);
var r;
try {
  r = renderer($5("game"));
} catch {
  const freshCanvas = $5("game").cloneNode();
  $5("game").replaceWith(freshCanvas);
  r = renderer(freshCanvas, true);
}
$5("game").addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  pause();
});
$5("game").addEventListener("webglcontextrestored", () => {
  r = renderer($5("game"));
  size();
});
var scene = group(null);
var camera = new T.PerspectiveCamera(55, 1, 0.05, 700);
var tilt = newMotion();
var audioMix = sound();
var paint2 = weather($5("sky"), $5("mist"));
var kart;
var mills = [];
var night = true;
var level = 0;
var items;
var world;
var flash = 0;
var storm = 0;
var thunder = 0;
var clock = 0;
var track = -1;
var boosts = true;
var menu;
var view = 0;
var lookBack = false;
var backOfKart = false;
var customKart;
function remodel() {
  if (customKart) scene.remove(customKart.root);
  customKart = makeKart(scene, driver.design);
  customKart.root.visible = !isClassic(track);
  if (!isClassic(track)) kart = customKart;
  dirty = true;
}
function setBoosts(on) {
  boosts = on;
  if (!world) return;
  world.pads.clear();
  items = pads(world.pads, on);
  dirty = true;
}
function selectTrack(id) {
  if (track === id) return;
  track = id;
  night = id === 6;
  chooseTrack(id);
  profile.setup(id);
  if (world) scene.remove(world.root);
  const root = group(scene);
  const detail = night ? darkWorld(root) : id === 5 ? { mills: buildTrack(root) } : id === SUMMIT ? summitWorld(root) : landscape(root, id);
  world = { root, ...detail, pads: group(root) };
  if (!customKart) remodel();
  customKart.root.visible = !isClassic(id);
  kart = !isClassic(id) ? customKart : night ? reaperKart(root) : makeKart(root);
  setBoosts(boosts);
  mills = world.mills || [];
  reset();
  dirty = true;
  document.body.classList.toggle("night", night);
}
function mode(n) {
  level = n;
  document.body.dataset.mode = n;
  document.querySelectorAll("[data-level]").forEach((el) => el.setAttribute("aria-pressed", +el.dataset.level === n));
  $5("pitch").hidden = !mobile || !available || !n;
  $5("hint").textContent = !n ? mobile ? "Tilt or tap to steer  \xB7  Auto drive" : "\u2190 \u2192 to steer  \xB7  Auto drive" : mobile && driver.pitch ? "Tip forward to go \xB7 Upright to brake \xB7 Buttons always work" : mobile ? n === 1 ? "Hold GO \xB7 Assisted cornering" : "Brake before bends \xB7 REV to back up" : "\u2190 \u2192 steer    \u2191 go    \u2193 brake" + (n === 2 ? "    S + \u2193 or X reverse" : "    \xB7    Assisted steering");
}
document.querySelectorAll("[data-level]").forEach((el) => el.onclick = () => mode(+el.dataset.level));
var state = "home";
var q = fresh();
var last = performance.now();
var nowTime = 0;
var dirty = true;
var startTime = 0;
var ready = false;
var pausedPortrait = false;
var noticeTimeout;
var actual = 0;
var keys = /* @__PURE__ */ new Set();
var touch = /* @__PURE__ */ new Map();
var run = null;
var eventType = "race";
var drawRivals;
var previousBest;
var shownPlace;
var count2 = 0;
var profile = terrainDisplay();
var mini = circuitMap();
var reduce2 = matchMedia("(prefers-reduced-motion: reduce)");
var screens = results({
  getRun: () => run,
  config: () => ({ type: eventType, night, level, track, count: run?.count || menu.count }),
  retry: () => {
    if (run?.online) {
      goHome();
      net.open();
    } else {
      initAudio();
      begin();
    }
  },
  home: goHome,
  share: (r2) => net.share(r2)
});
var net = friends({
  host: () => menu.host(),
  settings: () => ({ series: 4, night, track, level, count: menu.count, boosts, secret: driver.secret, design: driver.design }),
  prepare: async () => {
    initAudio();
    if (useTilt) useTilt = await tilt.start();
  },
  preload: (id) => selectTrack(id),
  select: (id, n, power) => {
    selectTrack(id);
    if (power !== boosts) {
      setBoosts(power);
      $5("padsToggle").setAttribute("aria-pressed", power);
      $5("padsToggle").textContent = power ? "Boosts on" : "Boosts off";
    }
    mode(n);
  },
  exit: goHome,
  note: tell,
  update: (r2) => {
    if (state === "finish") screens.refresh(r2);
  },
  start: (r2) => {
    run = r2;
    eventType = "race";
    q = r2.field[0];
    q.level = level;
    drawRivals ??= paddock(scene);
    document.body.dataset.event = "race";
    $5("timing").hidden = $5("position").hidden = false;
    previousBest = null;
    mini.setup(run);
    updateLap();
    updateTimes();
    countdown();
  }
});
function initAudio() {
  audioMix.init();
}
function audio() {
  const coasting = state === "coast";
  const volume = coasting ? clamp(CELEBRATION + 1 - run.sceneTime) : 1;
  audioMix.update((state === "drive" || state === "ready" || coasting) && !portrait2() && !document.hidden, q, night, run?.field, volume);
}
function fx(...args) {
  audioMix.fx(...args);
}
function tell(message, ms = 1400) {
  clearTimeout(noticeTimeout);
  $5("notice").textContent = message;
  $5("notice").hidden = !message;
  if (ms) noticeTimeout = setTimeout(() => {
    $5("notice").hidden = true;
  }, ms);
}
function portrait2() {
  return innerWidth <= innerHeight;
}
function size() {
  const budget = r.hardware ? night ? 166e4 : 235e4 : state === "home" ? 265e4 : 65e4;
  const pixel = Math.min(r.hardware ? Math.max(1, devicePixelRatio) : state === "home" ? 2 : 1.15, Math.sqrt(budget / innerWidth / innerHeight));
  r.resize(Math.round(innerWidth * pixel), Math.round(innerHeight * pixel));
  dirty = true;
}
function labels() {
  const layer = $5("labels");
  if (state !== "drive" || !run?.online) {
    layer.hidden = true;
    return;
  }
  layer.hidden = false;
  if (layer.children.length !== run.field.length - 1) layer.replaceChildren(...run.field.slice(1).map(() => document.createElement("span")));
  camera.updateMatrixWorld();
  const forward = camera.getWorldDirection(V());
  run.field.slice(1).forEach((car, i) => {
    const el = layer.children[i], world2 = frame(car.s).at(car.x, car.design?.[0] === 2 ? 3.45 : 2.99);
    world2.y += car.air;
    const d = world2.clone().sub(camera.position).dot(forward);
    el.hidden = car.dnf || d < 3.1 || d > 51;
    if (el.hidden) return;
    const target = world2.project(camera);
    el.style.left = 50 + 50 * target.x + "%";
    el.style.top = 50 - 50 * target.y + "%";
    const label = car.slot + 1 + " \xB7 " + car.bot.name;
    if (el.textContent !== label) el.textContent = label;
  });
}
function render(dt) {
  let home = state === "home", ceremony = state === "coast" || state === "finish", cockpit = !lookBack && first && !home && (!ceremony || run.sceneTime < 0.24);
  const a = innerWidth / innerHeight, f = frame(q.s);
  let spin = q.spin > 0 ? Math.PI * 2 * (1 - q.spin / 1.12) : 0;
  pose(kart.root, f, q.x, 0.012, q.yaw - spin);
  const wobble = !reduce2.matches && q.shock > 0 ? q.jolt * (q.shock / 0.35) * Math.sin(q.shock * 23) : 0;
  kart.root.rotateZ(wobble * 0.078);
  kart.ride?.(q, f);
  const turn = clamp(q.steer + (level === 2 ? 0 : 4.6 * bend(q.s) * Math.min(1, q.speed / 10)), -1, 1);
  kart.animate(dt, q.speed, turn, nowTime, home, cockpit);
  if (ceremony) {
    const t = run.sceneTime;
    const look = clamp((t - 1.36) * 1.7);
    kart.head.rotation.y += look * (q.roll.side * 0.32 + 0.103 * Math.sin(t * 3.7));
    kart.head.rotation.x = look * (0.039 + 0.073 * Math.sin(7 * t));
  } else kart.head.rotation.x = 0;
  drawRivals?.(home ? null : run, q, dt, nowTime, cockpit, lookBack, view === 2);
  mills.forEach((m, i) => m.rotation.z = 0.5 + i + nowTime * 0.34);
  camera.aspect = a;
  let offset = 0, vertical = 0;
  if (home) {
    camera.fov = 32;
    const tall = !isClassic(track) && [2, 6].includes(driver.design[0]);
    const d = (portrait2() ? 9.1 : Math.max(6.78, 11.6 / a)) * (night ? 1.086 : tall ? 1.124 : 1);
    if (portrait2()) camera.fov = 2 * Math.atan(6.75 * Math.tan(Math.PI * 32 / 360) / (7.63 * a)) * 180 / Math.PI;
    camera.position.set((backOfKart ? 0.53 : -0.601) * d, (night ? 1.19 : 1.08) + d * (night ? 0.043 : 0.071), (backOfKart ? 0.848 : -0.799) * d);
    camera.lookAt(0, night ? 1.19 : tall ? 1.28 : 1.106, 0);
    offset = portrait2() ? 0 : 0.443;
    vertical = portrait2() ? 0.204 : 0.017;
  } else if (ceremony) {
    vertical = finishCamera(camera, q, run.sceneTime, first);
  } else if (lookBack) {
    camera.fov = 76;
    camera.position.copy(f.at(q.x, 2.14)).addScaledVector(f.dir, -1.18);
    camera.lookAt(frame(q.s - 13).at(q.x * 0.67, 0.9));
  } else if (view === 2) {
    camera.fov = 59;
    camera.position.copy(frame(q.s - 10).at(q.x * 0.74, 13.2));
    camera.lookAt(frame(q.s + 6).at(q.x * 0.72, 0.03));
  } else if (cockpit) {
    camera.fov = 76 + (q.boost ? 6 * clamp(q.boost * 2) : 0);
    camera.position.copy(f.at(q.x, 1.542)).addScaledVector(f.dir, -0.055);
    const dir = V(0, -0.237, -1).applyAxisAngle(V(0, 1, 0), f.yaw - q.yaw * 0.83 - bend(q.s + 3) * 1.35);
    dir.y += f.dir.y;
    camera.lookAt(camera.position.clone().add(dir));
    camera.rotateZ(0.7 * f.bank);
  } else {
    camera.fov = 53 + (q.boost ? 6 * clamp(q.boost * 2) : 0);
    const dir = f.dir.clone().applyAxisAngle(V(0, 1, 0), -q.yaw * 0.45 - bend(q.s + 2) * 1.14);
    camera.position.copy(f.at(q.x * 0.938, 3.38)).addScaledVector(dir, -6.35);
    const back = frame(q.s - 6.35);
    const lateral = camera.position.clone().sub(back.pos).dot(back.right);
    camera.position.addScaledVector(back.right, clamp(lateral, -6.95, 6.95) - lateral);
    camera.position.y = Math.max(camera.position.y, back.pos.y + 2.54);
    camera.lookAt(f.at(q.x, 0.91).addScaledVector(dir, 2.75));
    camera.rotateZ(0.22 * f.bank);
  }
  if (track === SUMMIT && !home && !ceremony) {
    const jumpZone = Math.abs(q.s - lip) < 36 || q.air > 0;
    const u = clamp((q.s - lip + 29) / 13) * clamp((lip + 36 - q.s) / 15);
    const land = reduce2.matches ? 0 : q.landing / 0.48 * Math.sin(q.landing * 25);
    if (lookBack) {
      camera.position.y += q.air;
      camera.lookAt(frame(q.s - 15).at(q.x * 0.68, 0.82));
    } else if (view === 2) {
      const under = (s, w) => {
        const t = clamp((w - Math.min(wrap(q.s - s), wrap(s - q.s))) / (w - 4));
        return t * t * (3 - 2 * t);
      };
      const portal = Math.max(under(588, 28), under(682, 28), under(859, 28), under(931, 28));
      const height = 13.2 - 5.25 * portal - 9.6 * under(24, 38);
      camera.position.copy(frame(q.s - 10).at(q.x * 0.49));
      camera.position.y += height + q.air * 0.85;
      camera.lookAt(frame(q.s + 6).at(q.x * 0.72, 0.03 + q.air * 0.6));
    } else if (cockpit) {
      camera.position.y += q.air + land * 0.09;
      if (u > 0 || q.air) {
        const dir = V(0, -0.237 + f.dir.y * (1 - u) - u * 0.08 - clamp(q.air / 3) * 0.14, -1).applyAxisAngle(V(0, 1, 0), f.yaw - q.yaw * 0.83);
        camera.lookAt(camera.position.clone().add(dir));
      }
    } else {
      const back = frame(q.s - 7.36), base = f.at(q.x, 0);
      camera.fov = 55 + Math.max(0, q.speed - 16) * 0.34 + clamp(q.air / 4) * 6;
      const dist = jumpZone ? 7.36 + 1.64 * clamp(q.air / 3) : 7.36;
      const from = dist === 7.36 ? back : frame(q.s - dist);
      const eye = from.at(q.x * 0.93, 0);
      camera.position.copy(eye);
      camera.position.y += 3.86 + q.air * 0.84 + land * 0.135;
      const ahead = frame(q.s + 8), far = frame(q.s + 21);
      let focus = ahead.at(q.x * 0.92, 0.47).lerp(far.at(q.x * 0.74, 0.36), 0.155);
      const pitch = clamp((far.pos.y - f.pos.y) / 21, -0.42, 0.42);
      focus.y = base.y + 0.13 + (focus.y - base.y) * 0.63 + pitch * 0.73 + q.air * 0.32;
      if (jumpZone) {
        camera.position.y = Math.max(camera.position.y, base.y + 3.76 + q.air * 0.78);
        focus.y = focus.y * (1 - u) + (base.y - 0.2 + q.air * 0.16) * u;
      }
      const rootAngle = Math.atan2(base.y + q.air + 1 - camera.position.y, dist);
      const d = Math.hypot(focus.x - camera.position.x, focus.z - camera.position.z);
      const ideal = Math.atan2(focus.y - camera.position.y, d);
      focus.y = camera.position.y + d * Math.tan(clamp(ideal, rootAngle + 0.08, rootAngle + 0.31));
      camera.lookAt(focus);
      camera.rotateZ(f.bank * (reduce2.matches ? 0.1 : 0.23));
    }
    profile.update(q, f);
  }
  if (wobble) camera.rotateZ(-wobble * 0.036);
  if (cockpit && q.spin) camera.rotateZ(Math.sin(spin) * 0.16);
  if (!home && q.grit) camera.position.y += 0.034 * Math.sin(clock * 84);
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8] = -offset;
  camera.projectionMatrix.elements[9] = -vertical;
  if (world.update) world.update(nowTime, q, home, cockpit, state === "drive", fx);
  const forward = V(0, 0, -1).applyAxisAngle(V(0, 1, 0), kart.root.rotation.y);
  r.draw(scene, camera, { track, time: nowTime, night, flash, beam: [kart.root.position.x, kart.root.position.z, forward.x, forward.z] });
  labels();
  if (night) paint2(camera, world.lights, nowTime, flash, home, q.boost, q.hit, !home && q.s > 430 && q.s < 494);
  dirty = false;
}
function release() {
  lookBack = false;
  keys.clear();
  touch.clear();
  for (let k of ["left", "right", "gas", "brake", "reverse"]) $5(k).classList.remove("down");
}
function change(next) {
  last = performance.now();
  const rolling = state === "ready" && next === "drive";
  state = next;
  document.body.dataset.state = next;
  $5("overlay").hidden = next !== "pause";
  if (!rolling) release();
  tell("", 0);
  size();
  audio();
  $5("motion").hidden = !available;
  $5("motion").textContent = useTilt ? "Switch to touch only" : "Enable tilt steering";
  $5("centre").hidden = !useTilt;
}
function reset() {
  flash = storm = thunder = clock = 0;
  document.body.classList.remove("boost");
  pausedPortrait = false;
  mini.setup(null);
  $5("victory").hidden = true;
  q = fresh();
  run = null;
  $5("lap").textContent = "1";
  $5("mph").textContent = "0";
  actual = shownPlace = 0;
}
function updateTimes() {
  if (eventType === "practice") return;
  if (run.type === "race" && run.place !== shownPlace) {
    shownPlace = run.place;
    $5("position").innerHTML = "<b>" + placeNo(shownPlace) + "</b> / " + run.field.length;
  }
  $5("lapClock").textContent = timeString(liveLap(run));
}
function updateLap() {
  const timed = eventType !== "practice";
  $5("lap").textContent = timed ? Math.min(run.count, q.lap) + "/" + run.count : q.lap;
  if (timed) {
    let best = Math.min(previousBest ?? Infinity, ...run.laps);
    $5("benchmark").textContent = Number.isFinite(best) ? "Best lap " + timeString(best) : "";
  }
}
function begin() {
  const story = run?.story || menu.story;
  reset();
  q.level = level;
  run = startRun(q, eventType, level, night, items, Math.random() * Math.PI * 2, menu.count);
  run.track = track;
  run.story = story;
  menu.close();
  if (eventType === "race") drawRivals ??= paddock(scene);
  mini.setup(run);
  document.body.dataset.event = eventType;
  $5("timing").hidden = eventType === "practice";
  $5("position").hidden = eventType !== "race";
  previousBest = eventType === "practice" ? null : fastest(board(run).quick);
  updateLap();
  updateTimes();
  countdown();
}
function goHome() {
  if (run?.online) net.stop();
  $5("finish").hidden = true;
  tilt.stop();
  document.body.classList.toggle("noSensor", !useTilt);
  reset();
  mode(level);
  change("home");
  menu.sync();
}
function countdown() {
  change("ready");
  startTime = performance.now();
  tilt.reset();
  ready = false;
  count2 = eventType !== "practice" && run.elapsed === 0 ? 3 : 0;
  tell(count2 ? useTilt ? "Hold steady \xB7 3" : "3" : useTilt ? "Hold steady" : "Ready?", 0);
  if (run.elapsed === 0) fx("start", 0, 0.65, night ? 0.85 : 1);
}
async function launch(type = "race") {
  if (state !== "home" || $5("drive").disabled) return;
  eventType = type;
  initAudio();
  $5("drive").disabled = true;
  if (useTilt) useTilt = await tilt.start();
  $5("drive").disabled = false;
  begin();
}
function pause() {
  if (run?.online) {
    if (q.finish != null || state === "finish" || state === "coast") return;
    document.querySelector("#overlay h2").textContent = "AUTOPILOT";
  } else document.querySelector("#overlay h2").textContent = "PAUSED";
  $5("homeButton").textContent = run?.online ? "Leave race \xB7 DNF" : "Back to start";
  if (state === "drive" || state === "ready") {
    change("pause");
    $5("resume").focus({ preventScroll: true });
  }
}
function resume() {
  if (state !== "pause") return;
  if (run.online) {
    change(net.rolling ? "drive" : "ready");
    return;
  }
  if (useTilt || !run.elapsed) countdown();
  else change("drive");
}
function swap() {
  view = (view + 1) % 3;
  first = view === 1;
  $5("camera").setAttribute("aria-pressed", String(first));
  dirty = true;
  if (state !== "ready") tell(["Chase view", "Cockpit view", "Overhead view"][view], 980);
}
$5("camera").onclick = swap;
$5("rear").onpointerdown = (e) => {
  e.target.setPointerCapture(e.pointerId);
  lookBack = true;
};
$5("rear").onpointerup = $5("rear").onpointercancel = $5("rear").onlostpointercapture = () => lookBack = false;
$5("sound").onclick = () => {
  initAudio();
  enabled2 = !enabled2;
  $5("sound").querySelector("use").setAttribute("href", enabled2 ? "#soundIcon" : "#muteIcon");
  $5("sound").setAttribute("aria-pressed", String(enabled2));
  audioMix.mute(!enabled2);
  audio();
};
$5("fullscreen").hidden = !document.fullscreenEnabled;
$5("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else {
      await document.documentElement.requestFullscreen();
      try {
        await screen.orientation.lock("landscape");
      } catch {
      }
    }
  } catch {
    tell("Full screen unavailable");
  }
};
document.addEventListener("fullscreenchange", () => {
  $5("fullscreen").querySelector("use").setAttribute("href", document.fullscreenElement ? "#exitIcon" : "#fullIcon");
  size();
});
$5("drive").onclick = () => launch("race");
$5("trial").onclick = () => launch("trial");
$5("practice").onclick = () => launch("practice");
$5("pause").onclick = pause;
$5("resume").onclick = resume;
$5("restart").onclick = begin;
$5("homeButton").onclick = goHome;
$5("centre").onclick = countdown;
$5("motion").onclick = async () => {
  if (useTilt) {
    tilt.stop();
    useTilt = ready = false;
    resume();
    if (state === "drive") tell("Touch steering");
  } else {
    useTilt = await tilt.start();
    countdown();
  }
};
for (let side of ["left", "right", "gas", "brake", "reverse"]) {
  let el = $5(side);
  el.onpointerdown = (e) => {
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    touch.set(e.pointerId, side);
    el.classList.add("down");
  };
  el.onlostpointercapture = el.onpointerup = el.onpointercancel = (e) => {
    touch.delete(e.pointerId);
    el.classList.remove("down");
  };
}
window.addEventListener("keydown", (e) => {
  let k = e.key.toLowerCase();
  if (!$5("ranking").hidden) {
    if (k === "escape") $5("closeRank").click();
    return;
  }
  if (!$5("pit").hidden) {
    if (k === "escape") menu.close();
    return;
  }
  if (!$5("social").hidden) {
    if (k === "escape") $5("backOnline").click();
    return;
  }
  if (!$5("scores").hidden) {
    if (k === "escape") screens.hideScores();
    return;
  }
  if (state === "coast") return;
  if (state === "finish") {
    if (k === "escape") {
      if (e.target === $5("driver")) e.target.blur();
      else $5("mainMenu").click();
    }
    return;
  }
  if (k === " " && e.target.tagName === "BUTTON" && (state === "home" || state === "pause")) return;
  if (k === "r") {
    lookBack = true;
    return;
  }
  if (["x", "arrowleft", "arrowright", "arrowup", "arrowdown", "a", "d", "w", "s"].includes(k)) {
    e.preventDefault();
    keys.add(k);
    return;
  }
  if (e.repeat) return;
  if (k === "c") swap();
  if (k === "escape" || k === "p" || k === " ") {
    e.preventDefault();
    if (state === "pause") resume();
    else if (state === "home") {
      if (k === " ") launch();
    } else pause();
  }
  if (k === "enter" && state === "home" && document.activeElement === document.body) launch();
});
window.addEventListener("keyup", (e) => {
  if (e.key.toLowerCase() === "r") lookBack = false;
  keys.delete(e.key.toLowerCase());
});
window.addEventListener("blur", () => {
  release();
  if (state === "drive" && !run?.online) pause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    release();
    if (!run?.online) pause();
  }
  last = performance.now();
  audio();
});
window.addEventListener("resize", () => {
  size();
  if (state === "drive" || state === "ready") {
    if (portrait2()) {
      pausedPortrait = true;
      audio();
    } else if (pausedPortrait) {
      pausedPortrait = false;
      if (run?.online) tilt.reset();
      else countdown();
    }
  }
});
screen.orientation?.addEventListener?.("change", () => {
  if (useTilt && (state === "ready" || state === "drive")) {
    if (run?.online) tilt.reset();
    else countdown();
  }
});
function tick(time) {
  let dt = clamp((time - last) * 1e-3, 0, 1);
  last = time;
  if (run?.online && state === "pause" && net.rolling) {
    net.step(dt, 0, false, false, false, true);
    if (run.done) change("drive");
  }
  if (state === "coast") {
    if (run.online) net.apply(dt);
    if (document.hidden || portrait2()) {
      audio();
      if (dirty) render(0);
      requestAnimationFrame(tick);
      return;
    }
    dt = Math.min(0.5, dt);
    nowTime += dt;
    if (showFinish(run, dt)) {
      change("finish");
      screens.finish(run);
    }
    audio();
    render(dt);
    requestAnimationFrame(tick);
    return;
  }
  if (state === "ready" && portrait2()) pausedPortrait = true;
  if (state === "ready" && !portrait2()) {
    let elapsed = time - startTime;
    if (run?.online) {
      if (!net.rolling) {
        const n = Math.max(1, Math.min(3, Math.ceil((run.waitingUntil - performance.now()) / 1e3)));
        if (count2 !== n) {
          count2 = n;
          tell(String(n), 0);
        }
      } else {
        ready = tilt.ready;
        change("drive");
        dt = 0;
        tell(level > 0 && !run.elapsed ? mobile ? driver.pitch && useTilt ? "Tilt forward or press GO" : "Hold GO to accelerate" : "Hold \u2191 to accelerate" : "GO!", level > 0 ? 1850 : 780);
      }
    } else if (count2 && elapsed < 2400) {
      const number = 3 - Math.max(0, Math.floor(elapsed / 800));
      if (count2 !== number) {
        count2 = number;
        tell(String(count2), 0);
      }
    } else if (elapsed > 1150 && (!useTilt || tilt.ready || elapsed > 1900)) {
      ready = tilt.ready;
      change("drive");
      dt = 0;
      const manual = level > 0 && !q.dist;
      tell(manual ? mobile ? driver.pitch && useTilt ? "Tilt forward or press GO" : "Hold GO to accelerate" : "Hold \u2191 to accelerate" : count2 ? "GO!" : ready ? "Tilt to steer" : mobile ? "Use the steering buttons" : "Go!", manual ? 0 : count2 ? 770 : 1360);
    }
  }
  if (state === "drive" && !portrait2()) {
    if (ready !== tilt.ready) {
      ready = tilt.ready;
      tell(ready ? "Tilt steering on" : "Use the steering buttons");
    }
    const held = [...touch.values()], l = held.includes("left") || keys.has("a") || keys.has("arrowleft"), rt = held.includes("right") || keys.has("d") || keys.has("arrowright");
    const input = l || rt ? Number(rt) - Number(l) : useTilt ? tilt.value : 0;
    const reverse = level === 2 && (held.includes("reverse") || keys.has("x") || keys.has("s") && keys.has("arrowdown"));
    const power = level && useTilt && driver.pitch ? tilt.power : 0;
    const forward = held.includes("gas") || keys.has("arrowup") || keys.has("w"), slow = held.includes("brake") || keys.has("arrowdown") || keys.has("s");
    const gas = forward || !slow && power > 0, brake = slow || !forward && power < 0;
    if (level && gas && q.dist === 0) tell("", 0);
    const { hit, bump, intensity, lap, effect, crash, scare } = run.online ? net.step(dt, input, gas, brake, reverse) : stepRun(run, dt, input, gas, brake, reverse);
    if (run.done) {
      document.body.classList.remove("boost");
      reward(run);
      record(run);
      flash = 0;
      startFinish(run);
      change("coast");
      fx("boost", 0, 0.57, 1.21);
      render(0);
      requestAnimationFrame(tick);
      return;
    }
    updateTimes();
    mini.update(run);
    if (hit) fx("skid", Math.sign(q.x) * 0.6, 0.55, 0.71);
    if (scare) {
      fx(...scare.sound);
      if (!scare.dodged) {
        fx("skid", -scare.dir * 0.59, 0.42, 0.74);
        tell(scare.label + "!" + (scare.loss ? "  \u2212" + scare.loss + " MPH" : ""), 845);
      } else if (scare.near) tell("Dodged!", 510);
    }
    if (bump) fx("skid", bump * 0.69, 0.16 + 0.32 * intensity, 0.6 + 0.26 * intensity);
    if (run.online && !lap && $5("lap").textContent !== Math.min(run.count, q.lap) + "/" + run.count) updateLap();
    if (lap) {
      updateLap();
      const next = q.lap === run.count ? "Final lap!" : "Lap " + q.lap;
      tell(eventType === "practice" ? "Lap " + q.lap : next + "  \xB7  Last " + timeString(run.laps.at(-1)), 1850);
    }
    if (effect && effect !== "touchdown") {
      fx(effect === "boost" ? "boost" : "skid", 0, 0.68, effect === "gravel" ? 0.49 : 0.93);
      tell({ boost: "BOOST!", gravel: "Gravel", oil: "Oil slick", splash: "Water crossing" }[effect], 850);
    }
    if (crash) tell("Spin out!", 820);
    document.body.classList.toggle("boost", q.boost > 0);
    clock += dt;
    if (night) {
      storm -= dt;
      if (storm <= 0) {
        storm = 6 + Math.random() * 7;
        thunder = clock + 0.42;
        flash = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.77;
      }
      if (thunder && clock > thunder) {
        fx("thunder", Math.sin(clock) * 0.47, 0.61, 0.86);
        thunder = 0;
      }
      flash = Math.max(0, flash - dt * 1.98);
    }
    const mph = Math.round(Math.abs(q.speed) * 2.237);
    if (mph !== actual) {
      actual = mph;
      $5("mph").textContent = mph;
    }
    audio();
    dirty = true;
  } else dt = 0;
  if (state === "home" && r.hardware && !matchMedia("(prefers-reduced-motion: reduce)").matches && time - nowTime * 1e3 > 40) {
    nowTime = time * 1e-3;
    dirty = true;
  } else if (state === "drive") nowTime += dt;
  if (dirty) render(dt);
  requestAnimationFrame(tick);
}
menu = season({
  choose: selectTrack,
  remodel,
  boosts: setBoosts,
  mode: () => mode(level),
  track: () => track,
  turn: (v) => {
    backOfKart = v ?? !backOfKart;
    dirty = true;
  }
});
size();
render(0);
net.invite();
$5("drive").disabled = false;
$5("loading").hidden = true;
requestAnimationFrame(tick);
