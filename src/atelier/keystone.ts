import * as T from "three";

const ease = T.MathUtils.smoothstep;

// The cuff, wrist, pinch and stone are measured in pixels on the original
// workshop drawing. Solve the arm towards the pinch, never towards the cursor.
export function workshop(scene: T.Scene, painting: T.Texture) {
  const mask = document.createElement("canvas");
  mask.width = 1672;
  mask.height = 941;
  const ctx = mask.getContext("2d")!;
  ctx.fillStyle = "white";
  ctx.fill(
    new Path2D(`M414 512 Q445 491 478 396 Q493 374 534 355
    L567 338 Q593 299 619 287 Q639 278 659 287 L728 314
    Q747 321 754 343 L778 447 Q773 472 749 466 L735 456
    706 399 694 370 687 365 694 430 686 440 Q705 438 720 452 Q728 462 720 476 L688 468 671 456 Q654 488 630 462 Q603 464 591 448
    Q576 440 544 435 Q525 475 536 509 L532 578
    Q477 610 414 512Z`),
  );
  const alpha = new T.CanvasTexture(mask);
  const group = new T.Group();
  scene.add(group);

  // Relief grid over the forearm, with soft weights across both joints.
  const mesh = new T.PlaneGeometry(380, 330, 95, 85);
  mesh.translate(595, -435, 0);
  const pos = mesh.attributes.position;
  const joints = [],
    weights = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = -pos.getY(i);
    mesh.attributes.uv.setXY(i, x / 1672, 1 - y / 941);
    const hand = ease(x - 0.64 * (y - 410), 461, 592);
    const finger = ease(x, 686, 722) * ease(y, 317, 382);
    const round = Math.max(
      0,
      1 - ((x - 596) / 196) ** 2 - ((y - 421) / 172) ** 2,
    );
    pos.setZ(i, 10 * round);
    joints.push(0, 1, 2, 0);
    weights.push(1 - hand, hand * (1 - finger), hand * finger, 0);
  }
  mesh.setAttribute("skinIndex", new T.Uint16BufferAttribute(joints, 4));
  mesh.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
  const arm = new T.SkinnedMesh(
    mesh,
    new T.MeshBasicMaterial({
      map: painting,
      alphaMap: alpha,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    }),
  );
  arm.frustumCulled = false;
  arm.renderOrder = 3;
  const elbow = new T.Bone(),
    wrist = new T.Bone(),
    index = new T.Bone();
  elbow.position.set(473, -552, 0);
  wrist.position.set(52, 139, 0);
  index.position.set(182, 75, 0);
  arm.add(elbow);
  elbow.add(wrist);
  wrist.add(index);
  arm.bind(new T.Skeleton([elbow, wrist, index]));
  group.add(arm);

  const wedge = new T.Shape();
  wedge.moveTo(-30, 0);
  wedge.lineTo(30, 0);
  wedge.lineTo(10, -73);
  wedge.lineTo(-10, -73);
  wedge.closePath();
  const stone = new T.Mesh(
    new T.ExtrudeGeometry(wedge, {
      depth: 9,
      bevelEnabled: true,
      bevelSize: 1.6,
      bevelThickness: 2,
      bevelSegments: 3,
    }),
    new T.MeshStandardMaterial({
      map: painting,
      metalness: 0.13,
      roughness: 0.42,
      transparent: true,
      depthTest: false,
    }),
  );
  // Brush colours sampled inside the painted gold leaf, wrapped onto the
  // moving beveled stone using the original UV space of the desk.
  const uv = stone.geometry.attributes.uv;
  const vertices = stone.geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(
      i,
      (754 + 0.62 * vertices.getX(i)) / 1672,
      1 - (477 - 0.66 * vertices.getY(i)) / 941,
    );
  }

  stone.material.color.setRGB(2.35, 2.35, 2.35);
  stone.renderOrder = 2;
  group.add(stone);
  const forearm = Math.hypot(52, 139),
    palm = Math.hypot(229, 52);
  const initial = Math.atan2(139, 52);
  const rest = Math.atan2(-52, 229) - initial;
  function draw(p: number, aspect: number, phone: boolean, framing: T.Vector4) {
    group.visible = p > 0.119 && p < 0.575;
    if (!group.visible) return;
    const lower = ease(p, 0.248, 0.356);
    const lift = ease(p, 0.368, 0.447);
    const release = ease(p, 0.358, 0.394);
    const dive = ease(p, 0.42, 0.575);
    const width = phone
      ? Math.min(1.24, aspect * 2.06)
      : Math.max(1.78, aspect);
    const startX = phone ? -0.13 * aspect : -0.052 * width;
    const startY = phone ? -0.019 : 0.205;
    // At the end even the corners of the viewport must fit through the
    // arch, with the board below the bottom edge on tall screens.
    const baseScale = width / 1672;
    const throughScale = Math.max(0.0085, Math.hypot(aspect, 1) / 200);
    const scale = baseScale * Math.pow(throughScale / baseScale, dive);
    const cx = startX * (1 - dive),
      cy = startY * (1 - dive);
    framing.set(cx, cy, scale, baseScale);
    // Keep the camera focused on the opening as the bench passes the lens.
    group.position.set(cx - 748 * scale, -cy + 693 * scale, 0);
    group.scale.setScalar(scale);
    const x = 755 - 40 * (1 - lower),
      y = 514 - 113 * (1 - lower);
    stone.position.set(x, -y, -5);
    stone.rotation.set(
      0.13 * (1 - lower),
      -0.26 * (1 - lower),
      0.12 * (1 - lower),
    );
    const dx = x - 473 - 69 * lift,
      dy = 552 - y + 139 * lift;
    const bend = -Math.acos(
      T.MathUtils.clamp(
        (dx * dx + dy * dy - forearm * forearm - palm * palm) /
          (2 * forearm * palm),
        -1,
        1,
      ),
    );
    elbow.rotation.z =
      Math.atan2(dy, dx) -
      Math.atan2(palm * Math.sin(bend), forearm + palm * Math.cos(bend)) -
      initial;
    wrist.rotation.z = bend - rest;
    index.rotation.z = 0.15 * release;
    const opacity = ease(p, 0.184, 0.222);
    stone.material.opacity = arm.material.opacity = opacity;
    stone.material.emissive
      .setRGB(0.65, 0.31, 0.025)
      .multiplyScalar(ease(p, 0.334, 0.356) * (1 - ease(p, 0.36, 0.4)));
  }
  return {
    draw,
    dispose() {
      mesh.dispose();
      arm.skeleton.dispose();
      arm.material.dispose();
      alpha.dispose();
      stone.geometry.dispose();
      stone.material.dispose();
    },
  };
}
