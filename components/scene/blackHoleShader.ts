/**
 * Full-screen sky pass: a Schwarzschild black hole with an accretion disk,
 * rendered by marching each camera ray along a bent photon path.
 *
 * Units inside the shader are Schwarzschild radii (rs = 1): the horizon sits
 * at r = 1, the photon sphere at r = 1.5. The bending term
 *   a = -1.5 · h² · p / r⁵   (h = |p × v|, conserved)
 * reproduces null geodesics of the Schwarzschild metric, so the lensed back
 * of the disk, the photon ring and the warped starfield all fall out of the
 * integration instead of being painted on.
 */

export const skyVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`;

export const skyFragment = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform mat4 uProjInv;
  uniform mat4 uCamWorld;
  uniform vec3 uCamPos;
  uniform mat3 uDiskRot;      // disk-local -> world
  uniform float uTime;
  uniform float uDiskGain;
  uniform float uStarGain;
  uniform float uNebulaGain;
  uniform sampler2D uNebula;
  uniform float uNebulaTex;   // 0 = procedural only, 1 = blend the texture in

  const float R_IN = 2.6;
  const float R_OUT = 9.5;
  const float R_BOUND = 16.0;
  const float PI = 3.14159265359;

  // ---------------------------------------------------------------- noise --
  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }
  float hash31(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }
  float vnoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i), hash31(i + vec3(1, 0, 0)), f.x),
          mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), f.x),
          mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float a = 0.5;
    float s = 0.0;
    for (int i = 0; i < FBM_OCTAVES; i++) {
      s += a * vnoise(p);
      p = p * 2.03 + vec3(17.1, 3.7, 9.2);
      a *= 0.5;
    }
    return s;
  }

  // ----------------------------------------------------------------- sky --
  vec3 starLayer(vec3 d, float scale, float density, float seed) {
    vec3 q = d * scale + seed;
    vec3 id = floor(q);
    vec3 f = fract(q) - 0.5;
    vec3 rnd = hash33(id + seed);
    float present = step(1.0 - density, rnd.x);
    vec3 offs = (hash33(id + 7.31) - 0.5) * 0.6;
    float dist = length(f - offs);
    float size = mix(0.035, 0.11, rnd.y * rnd.y);
    float core = smoothstep(size, 0.0, dist);
    float twinkle = 0.75 + 0.25 * sin(uTime * (0.6 + rnd.z * 2.2) + rnd.y * 40.0);
    vec3 tint = mix(vec3(1.0, 0.82, 0.62), vec3(0.72, 0.84, 1.0), rnd.z);
    tint = mix(vec3(1.0), tint, 0.55);
    return tint * core * core * present * twinkle * (0.5 + 2.2 * rnd.y);
  }

  vec3 skyColor(vec3 d) {
    // A soft galactic band gives the field a direction instead of even static.
    vec3 bandN = normalize(vec3(0.32, 0.88, -0.34));
    float lat = dot(d, bandN);
    float band = exp(-lat * lat * 9.0);

    vec3 col = vec3(0.0);
    col += starLayer(d, 46.0, 0.060 + 0.08 * band, 0.0) * 1.8;
    col += starLayer(d, 92.0, 0.080 + 0.14 * band, 19.0) * 1.2;
    col += starLayer(d, 170.0, 0.100 + 0.24 * band, 43.0) * 0.8;
    col *= uStarGain;

    // Nebular dust: warm near the band, falling to cold blue-black away from it.
    float n = fbm(d * 2.1 + vec3(3.1, 0.0, 1.7));
    float n2 = fbm(d * 5.3 - vec3(0.0, 2.2, 4.0));
    float cloud = smoothstep(0.50, 0.98, n * 0.74 + n2 * 0.44) * (0.06 + 0.94 * band);
    vec3 warm = vec3(0.30, 0.115, 0.04);
    vec3 cold = vec3(0.025, 0.05, 0.10);
    vec3 neb = mix(cold, warm, smoothstep(0.35, 0.95, n2 + band * 0.3)) * cloud * 0.55;

    if (uNebulaTex > 0.5) {
      vec2 uv = vec2(atan(d.z, d.x) / (2.0 * PI) + 0.5, acos(clamp(d.y, -1.0, 1.0)) / PI);
      uv.x = abs(uv.x * 2.0 - 1.0); // mirror, so a non-tiling image has no seam
      vec3 tex = texture2D(uNebula, uv).rgb;
      tex = pow(tex, vec3(2.2));
      float poles = smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.78, uv.y);
      neb = mix(neb, tex * 0.85, 0.7 * poles);
    }

    col += neb * uNebulaGain;
    return col;
  }

  // ---------------------------------------------------------------- disk --
  float streaks(float ang, float r, float seed) {
    vec3 p = vec3(cos(ang) * 3.4, sin(ang) * 3.4, r * 0.85 + seed);
    float n = fbm(p);
    float fine = vnoise(vec3(cos(ang) * 12.0, sin(ang) * 12.0, r * 3.0 + seed * 3.0));
    return n * 0.7 + fine * 0.3;
  }

  // rgb = emitted radiance (HDR), a = opacity
  vec4 diskSample(vec3 hit, vec3 v) {
    float r = length(hit.xz);
    float x = (r - R_IN) / (R_OUT - R_IN);
    float edge = smoothstep(0.0, 0.05, x) * (1.0 - smoothstep(0.55, 1.0, x));

    float ang = atan(hit.z, hit.x);
    float omega = 1.0 / pow(r, 1.5);

    // Two cross-faded phases let the differential rotation shear forever
    // without the pattern winding itself into noise.
    float T = uTime * 0.045;
    float ph1 = fract(T);
    float ph2 = fract(T + 0.5);
    float w1 = 1.0 - abs(2.0 * ph1 - 1.0);
    float rigid = uTime * 0.02;
    float n1 = streaks(ang - rigid - omega * (ph1 - 0.5) * 34.0, r, 0.0);
    float n2 = streaks(ang - rigid - omega * (ph2 - 0.5) * 34.0, r, 11.7);
    float n = mix(n2, n1, w1);

    float rings = 0.8 + 0.2 * sin(r * 4.6 + n * 13.0);
    float density = edge * smoothstep(0.14, 0.64, n) * rings;

    // Temperature falls off outward: white-hot -> amber -> ember.
    float temp = pow(R_IN / r, 0.9);
    vec3 cool = vec3(0.62, 0.10, 0.02);
    vec3 mid = vec3(1.00, 0.46, 0.12);
    vec3 hot = vec3(1.00, 0.90, 0.76);
    vec3 col = mix(cool, mid, smoothstep(0.18, 0.55, temp));
    col = mix(col, hot, smoothstep(0.55, 1.0, temp));

    // Relativistic beaming: the side rotating towards the camera is brighter.
    vec3 vel = normalize(vec3(-hit.z, 0.0, hit.x));
    float beta = 0.40 * sqrt(R_IN / r);
    float doppler = 1.0 / max(0.25, 1.0 - beta * dot(vel, -v));
    float boost = pow(doppler, 3.0);
    col = mix(col, col * vec3(1.08, 1.0, 0.9) + vec3(0.06, 0.07, 0.10), clamp(doppler - 1.0, 0.0, 1.0));
    col = mix(col, col * vec3(1.0, 0.72, 0.55), clamp(1.0 - doppler, 0.0, 1.0));

    float radiance = pow(R_IN / r, 1.55) * 3.0 * boost;
    float alpha = clamp(density * 1.35, 0.0, 1.0);
    return vec4(col * radiance * (0.35 + 0.65 * n), alpha);
  }

  void main() {
    vec4 ndc = vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
    vec4 viewPos = uProjInv * ndc;
    vec3 rdWorld = normalize((uCamWorld * vec4(viewPos.xyz / viewPos.w, 0.0)).xyz);

    mat3 toLocal = transpose(uDiskRot);
    vec3 p = toLocal * uCamPos;
    vec3 v = toLocal * rdWorld;

    vec3 col = vec3(0.0);
    float trans = 1.0;
    bool captured = false;

    // Only rays that enter the bounding sphere get integrated; everything
    // else is a straight sky lookup, which keeps most of the frame cheap.
    float b = dot(p, v);
    float c = dot(p, p) - R_BOUND * R_BOUND;
    float disc = b * b - c;
    if (disc > 0.0) {
      float sq = sqrt(disc);
      float t0 = -b - sq;
      float t1 = -b + sq;
      if (t1 > 0.0) {
        if (t0 > 0.0) p += v * t0;

        vec3 hv = cross(p, v);
        float h2 = dot(hv, hv);

        for (int i = 0; i < MARCH_STEPS; i++) {
          float r2 = dot(p, p);
          if (r2 < 1.0) { captured = true; break; }
          if (r2 > R_BOUND * R_BOUND * 1.02 && dot(p, v) > 0.0) break;

          float r = sqrt(r2);
          float dt = clamp(0.11 * (r - 0.6), 0.02, 1.1);

          // Ease the pull out towards the bounding sphere so the lensed and
          // unlensed sky meet without a visible seam.
          float reach = smoothstep(R_BOUND, R_BOUND * 0.45, r);
          vec3 acc = -1.5 * h2 * p / (r2 * r2 * r) * reach;
          v += acc * dt;
          vec3 np = p + v * dt;

          if (p.y * np.y < 0.0) {
            float f = p.y / (p.y - np.y);
            vec3 hit = mix(p, np, f);
            float hr = length(hit.xz);
            if (hr > R_IN && hr < R_OUT) {
              vec4 d = diskSample(hit, normalize(v));
              col += trans * d.rgb * d.a * uDiskGain;
              trans *= 1.0 - d.a * 0.92;
            }
          }

          p = np;
          if (trans < 0.02) break;
        }
      }
    }

    if (!captured) {
      col += trans * skyColor(normalize(uDiskRot * v));
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;
