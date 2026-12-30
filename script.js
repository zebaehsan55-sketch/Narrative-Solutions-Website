import * as THREE from 'three';

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.querySelector('.contact-form');
contactForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('.form-submit');
  const status = contactForm.querySelector('.form-note');
  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(contactForm)
    });
    const result = await response.json();
    if (!response.ok || result.success !== 'true') throw new Error('Form submission failed');
    contactForm.reset();
    status.textContent = 'Thank you! Your message has been sent successfully.';
  } catch {
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Website enquiry — ${data.get('service')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\n${data.get('message')}`);
    status.textContent = 'Direct sending is unavailable right now. Your email app will open with the message prepared.';
    window.location.href = `mailto:sajjadhaidersayyed@gmail.com?subject=${subject}&body=${body}`;
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send your message <span>↗</span>';
  }
});

// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

// Interactive 3D hero: luminous glass-like orb, rings and floating particles.
const canvas = document.querySelector('#hero-canvas');
if (canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const group = new THREE.Group();
  group.position.set(2.15, 0.05, 0);
  scene.add(group);

  const orbGeometry = new THREE.IcosahedronGeometry(1.35, 5);
  const orbMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x244fff, metalness: 0.45, roughness: 0.18,
    transmission: 0.18, thickness: 1.2, clearcoat: 1,
    clearcoatRoughness: 0.12, emissive: 0x092bba, emissiveIntensity: 0.28
  });
  const orb = new THREE.Mesh(orbGeometry, orbMaterial);
  group.add(orb);

  const inner = new THREE.Mesh(
    new THREE.SphereGeometry(0.88, 48, 48),
    new THREE.MeshBasicMaterial({ color: 0x102d91, wireframe: true, transparent: true, opacity: 0.18 })
  );
  group.add(inner);

  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x8eabff, transparent: true, opacity: 0.52 });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.008, 8, 180), ringMaterial);
  ring1.rotation.set(1.05, 0.35, 0.2);
  group.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.006, 8, 180), new THREE.MeshBasicMaterial({ color: 0x3766ff, transparent: true, opacity: 0.42 }));
  ring2.rotation.set(0.35, 1.1, 0.8);
  group.add(ring2);

  scene.add(new THREE.AmbientLight(0x8eaaff, 1.5));
  const keyLight = new THREE.PointLight(0x6f91ff, 65, 20);
  keyLight.position.set(3, 3, 4);
  scene.add(keyLight);
  const blueLight = new THREE.PointLight(0x164cff, 45, 18);
  blueLight.position.set(-3, -2, 2);
  scene.add(blueLight);

  const particleCount = 420;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const radius = 2.2 + Math.random() * 4.4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
    color: 0x8eabff, size: 0.018, transparent: true, opacity: 0.7, sizeAttenuation: true
  }));
  scene.add(particles);

  let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
  window.addEventListener('pointermove', event => {
    targetX = (event.clientX / window.innerWidth - 0.5) * 0.35;
    targetY = (event.clientY / window.innerHeight - 0.5) * 0.22;
  }, { passive: true });

  const resize = () => {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (window.innerWidth < 650) group.position.set(0.8, -0.2, 0);
    else group.position.set(2.15, 0.05, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    pointerX += (targetX - pointerX) * 0.035;
    pointerY += (targetY - pointerY) * 0.035;
    orb.rotation.y = t * 0.12 + pointerX;
    orb.rotation.x = Math.sin(t * 0.22) * 0.12 + pointerY;
    inner.rotation.y = -t * 0.1;
    ring1.rotation.z += 0.0018;
    ring2.rotation.x += 0.0011;
    group.position.y = (window.innerWidth < 650 ? -0.2 : 0.05) + Math.sin(t * 0.55) * 0.08;
    particles.rotation.y = t * 0.012;
    renderer.render(scene, camera);
  };
  animate();
}

// Subtle reveal on scroll, with a graceful fallback for reduced-motion users.
const revealItems = document.querySelectorAll('.service-card, .intro-grid, .founder-grid, .contact-grid, .manifesto-content');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealItems.forEach(item => { item.classList.add('will-reveal'); });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
}
