/* Claude Code Expert — 3D landing scene (module "planets" you orbit and click).
   Exposes window.Home3D = { supported, show, hide }. Reads globals from app.js
   (MODULES, progress, navTo, completedLessons, totalLessons, xpData). */
(function () {
  var S = null; // live scene state, or null when hidden

  var PALETTE = [0xc15f3c, 0x5b63c4, 0x2e9e6b, 0xd79a2b, 0x7c53c9, 0x3b94c4, 0xc44a6b];

  function webglOK() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }
  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function supported() { return !!window.THREE && webglOK() && !reducedMotion(); }

  function modProg(m) {
    var done = 0;
    m.lessons.forEach(function (l) { if (window.progress && window.progress[l.id]) done++; });
    return { done: done, total: m.lessons.length, pct: m.lessons.length ? done / m.lessons.length : 0 };
  }

  function enter(m) { hide(); if (window.navTo) window.navTo(m.id, m.lessons[0].id); }

  function show(container) {
    if (S) hide();
    var THREE = window.THREE;
    var mods = window.MODULES || [];

    var w = container.clientWidth || window.innerWidth;
    var h = container.clientHeight || Math.max(520, window.innerHeight - 80);

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1020, 0.014);

    var camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 1000);
    var cam = { radius: 22, theta: 0.4, phi: 1.15, tRadius: 22, tTheta: 0.4, tPhi: 1.15 };

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.domElement.className = 'home3d-canvas';
    container.appendChild(renderer.domElement);

    // lights
    scene.add(new THREE.AmbientLight(0x5566aa, 0.9));
    var dir = new THREE.DirectionalLight(0xffffff, 0.8); dir.position.set(6, 10, 8); scene.add(dir);
    var core = new THREE.PointLight(0xffb27a, 1.6, 60); scene.add(core);

    // central "sun" core
    var sun = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xffa368 })
    );
    scene.add(sun);
    var glow = new THREE.Mesh(
      new THREE.SphereGeometry(2.4, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xff8a4c, transparent: true, opacity: 0.18 })
    );
    scene.add(glow);

    // starfield
    var starGeo = new THREE.BufferGeometry();
    var N = 1600, pos = new Float32Array(N * 3);
    for (var i = 0; i < N; i++) {
      var r = 60 + Math.random() * 120, a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(b) * Math.cos(a);
      pos[i * 3 + 1] = r * Math.cos(b);
      pos[i * 3 + 2] = r * Math.sin(b) * Math.sin(a);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xbcccff, size: 0.35, sizeAttenuation: true, transparent: true, opacity: 0.9 }));
    scene.add(stars);

    // planets on a ring
    var ring = new THREE.Group(); scene.add(ring);
    var planets = [], R = 9.5, disposables = [starGeo, stars.material, sun.geometry, sun.material, glow.geometry, glow.material];
    var labelLayer = document.createElement('div'); labelLayer.className = 'home3d-labels'; container.appendChild(labelLayer);

    mods.forEach(function (m, idx) {
      var ang = (idx / mods.length) * Math.PI * 2;
      var p = modProg(m);
      var col = PALETTE[idx % PALETTE.length];
      var geo = new THREE.SphereGeometry(1.15, 40, 40);
      var mat = new THREE.MeshStandardMaterial({
        color: col, roughness: 0.55, metalness: 0.15,
        emissive: col, emissiveIntensity: 0.12 + p.pct * 0.4
      });
      var mesh = new THREE.Mesh(geo, mat);
      var baseY = (idx % 2 ? 1 : -1) * (0.6 + Math.random() * 0.8);
      mesh.position.set(Math.cos(ang) * R, baseY, Math.sin(ang) * R);
      ring.add(mesh);
      disposables.push(geo, mat);

      // progress ring (torus) for started/completed modules
      var torus = null;
      if (p.done > 0) {
        var tgeo = new THREE.TorusGeometry(1.75, 0.05, 12, 48);
        var tmat = new THREE.MeshBasicMaterial({ color: p.pct >= 1 ? 0xffd27a : col, transparent: true, opacity: p.pct >= 1 ? 0.95 : 0.5 });
        torus = new THREE.Mesh(tgeo, tmat); torus.rotation.x = Math.PI / 2.3;
        mesh.add(torus); disposables.push(tgeo, tmat);
      }

      // HTML label
      var el = document.createElement('button');
      el.className = 'planet-label';
      el.innerHTML = '<span class="pl-ico">' + m.icon + '</span><span class="pl-title">' + m.title +
        '</span><span class="pl-meta">' + p.done + '/' + p.total + (p.pct >= 1 ? ' &#10003;' : '') + '</span>';
      el.onclick = function (ev) { ev.stopPropagation(); enter(m); };
      el.onmouseenter = function () { hovered = rec; };
      el.onmouseleave = function () { if (hovered === rec) hovered = null; };
      labelLayer.appendChild(el);

      var rec = { mesh: mesh, mod: m, baseY: baseY, ang: ang, phase: Math.random() * 6.28, el: el, torus: torus };
      planets.push(rec);
    });

    // interaction
    var ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hovered = null;
    var dragging = false, moved = false, lastX = 0, lastY = 0;

    function setCam() {
      cam.radius += (cam.tRadius - cam.radius) * 0.08;
      cam.theta += (cam.tTheta - cam.theta) * 0.08;
      cam.phi += (cam.tPhi - cam.phi) * 0.08;
      var ph = Math.max(0.35, Math.min(Math.PI - 0.35, cam.phi));
      camera.position.set(
        cam.radius * Math.sin(ph) * Math.sin(cam.theta),
        cam.radius * Math.cos(ph),
        cam.radius * Math.sin(ph) * Math.cos(cam.theta)
      );
      camera.lookAt(0, 0, 0);
    }
    function onDown(e) { dragging = true; moved = false; var t = e.touches ? e.touches[0] : e; lastX = t.clientX; lastY = t.clientY; }
    function onMove(e) {
      var t = e.touches ? e.touches[0] : e;
      var rect = renderer.domElement.getBoundingClientRect();
      ndc.x = ((t.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((t.clientY - rect.top) / rect.height) * 2 + 1;
      if (dragging) {
        var dx = t.clientX - lastX, dy = t.clientY - lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
        cam.tTheta -= dx * 0.005; cam.tPhi -= dy * 0.005; lastX = t.clientX; lastY = t.clientY;
      }
    }
    function onUp() {
      if (!moved && hovered) enter(hovered.mod);
      dragging = false;
    }
    function onWheel(e) { e.preventDefault(); cam.tRadius = Math.max(13, Math.min(34, cam.tRadius + (e.deltaY > 0 ? 2 : -2))); }
    var cv = renderer.domElement;
    cv.addEventListener('mousedown', onDown); cv.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('mousemove', onMove); cv.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('mouseup', onUp); cv.addEventListener('touchend', onUp);
    cv.addEventListener('wheel', onWheel, { passive: false });

    function onResize() {
      var nw = container.clientWidth || window.innerWidth, nh = container.clientHeight || h;
      camera.aspect = nw / nh; camera.updateProjectionMatrix(); renderer.setSize(nw, nh);
    }
    window.addEventListener('resize', onResize);

    var raf = 0, clock = new THREE.Clock(), running = true;
    function loop() {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      var t = clock.getElapsedTime();
      ring.rotation.y = t * 0.06;
      stars.rotation.y = t * 0.01;
      glow.scale.setScalar(1 + Math.sin(t * 1.5) * 0.04);
      core.position.set(0, 0, 0);

      // raycast hover (only when not dragging)
      if (!dragging) {
        ray.setFromCamera(ndc, camera);
        var hits = ray.intersectObjects(planets.map(function (p) { return p.mesh; }));
        var hm = hits.length ? hits[0].object : null;
        hovered = hm ? planets.filter(function (p) { return p.mesh === hm; })[0] : (hovered && hovered._fromLabel ? hovered : null);
      }
      cv.style.cursor = hovered ? 'pointer' : 'grab';

      planets.forEach(function (p) {
        p.mesh.position.y = p.baseY + Math.sin(t * 0.9 + p.phase) * 0.35;
        p.mesh.rotation.y += 0.004;
        var tgt = (hovered === p) ? 1.32 : 1;
        var s = p.mesh.scale.x + (tgt - p.mesh.scale.x) * 0.15;
        p.mesh.scale.setScalar(s);
        if (p.torus) p.torus.rotation.z += 0.01;
        // project label
        var v = p.mesh.getWorldPosition(new THREE.Vector3()); v.project(camera);
        if (v.z > 1) { p.el.style.display = 'none'; return; }
        p.el.style.display = 'flex';
        var sx = (v.x * 0.5 + 0.5) * cv.clientWidth, sy = (-v.y * 0.5 + 0.5) * cv.clientHeight;
        var depth = Math.max(0.55, Math.min(1, 1.25 - v.z));
        p.el.style.transform = 'translate(-50%,-50%) translate(' + sx + 'px,' + sy + 'px) scale(' + depth + ')';
        p.el.style.opacity = depth < 0.6 ? 0.55 : 1;
        p.el.classList.toggle('on', hovered === p);
      });

      setCam();
      renderer.render(scene, camera);
    }

    function onVis() {
      if (document.hidden) { running = false; if (raf) cancelAnimationFrame(raf); }
      else if (S) { running = true; clock.getDelta(); loop(); }
    }
    document.addEventListener('visibilitychange', onVis);

    S = {
      container: container, renderer: renderer, labelLayer: labelLayer, disposables: disposables,
      cleanup: function () {
        running = false; if (raf) cancelAnimationFrame(raf);
        window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp);
        window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis);
      }
    };
    loop();
  }

  function hide() {
    if (!S) return;
    var st = S; S = null;
    try { st.cleanup(); } catch (e) {}
    try { st.disposables.forEach(function (d) { if (d && d.dispose) d.dispose(); }); } catch (e) {}
    try { st.renderer.dispose(); } catch (e) {}
    try { if (st.labelLayer && st.labelLayer.parentNode) st.labelLayer.parentNode.removeChild(st.labelLayer); } catch (e) {}
    try { var c = st.renderer.domElement; if (c && c.parentNode) c.parentNode.removeChild(c); } catch (e) {}
  }

  window.Home3D = { supported: supported, show: show, hide: hide };
})();
