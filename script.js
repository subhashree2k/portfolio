/**
 * SUBHASHREE — 3D DEVELOPER PORTFOLIO
 * Core JavaScript Engine:
 * - Three.js 3D Interactive Cyber Core & Constellation
 * - Responsive Parallax & Mouse Drag Rotation
 * - Dynamic Role Typewriter
 * - Interactive 3D Card Tilt System
 * - Scroll Progress & Active Nav Tracking
 * - NPTEL Certificate Viewer Modal & Direct PDF Linkage
 * - Transparent Placement Resume Handler
 * - Contact Form Validation & Mailto Dispatcher
 * - Toast Notification System
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // =========================================================================
  // 1. THREE.JS 3D DEVELOPER CORE SCENE
  // =========================================================================
  const initThreeScene = () => {
    const container = document.getElementById('canvas3dContainer');
    if (!container || typeof THREE === 'undefined') {
      console.warn('Three.js container missing or library not loaded.');
      return;
    }

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Main 3D Holographic Group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // A. Inner Pulsing Core: Geodesic Icosahedron
    const innerGeometry = new THREE.IcosahedronGeometry(1.3, 1);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x0f2438,
      metalness: 0.85,
      roughness: 0.25,
      wireframe: false,
      emissive: 0x0284c7,
      emissiveIntensity: 0.32
    });
    const innerCore = new THREE.Mesh(innerGeometry, innerMaterial);
    coreGroup.add(innerCore);

    // B. Wireframe Lattice Cage (Outer Polyhedron)
    const cageGeometry = new THREE.IcosahedronGeometry(1.7, 1);
    const cageWireframe = new THREE.WireframeGeometry(cageGeometry);
    const cageLine = new THREE.LineSegments(
      cageWireframe,
      new THREE.LineBasicMaterial({
        color: 0x0284c7,
        transparent: true,
        opacity: 0.70,
        linewidth: 1.5
      })
    );
    coreGroup.add(cageLine);

    // C. Octahedron Outer Protective Frame
    const octaGeometry = new THREE.OctahedronGeometry(2.1, 0);
    const octaEdges = new THREE.EdgesGeometry(octaGeometry);
    const octaLine = new THREE.LineSegments(
      octaEdges,
      new THREE.LineBasicMaterial({
        color: 0x7c3aed,
        transparent: true,
        opacity: 0.75
      })
    );
    coreGroup.add(octaLine);

    // D. Orbital Concentric Rings
    const createRing = (radius, tiltX, tiltY, colorHex) => {
      const ringGroup = new THREE.Group();
      ringGroup.rotation.x = tiltX;
      ringGroup.rotation.y = tiltY;

      const curve = new THREE.EllipseCurve(
        0, 0, radius, radius, 0, 2 * Math.PI, false, 0
      );
      const points = curve.getPoints(80);
      const ringGeom = new THREE.BufferGeometry().setFromPoints(
        points.map(p => new THREE.Vector3(p.x, p.y, 0))
      );
      const ringMat = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.55
      });
      const ringMesh = new THREE.Line(ringGeom, ringMat);
      ringGroup.add(ringMesh);

      // Orbiting Satellite Node
      const nodeGeom = new THREE.SphereGeometry(0.08, 16, 16);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: colorHex
      });
      const nodeMesh = new THREE.Mesh(nodeGeom, nodeMat);
      ringGroup.add(nodeMesh);

      coreGroup.add(ringGroup);
      return { ringGroup, nodeMesh, radius };
    };

    const ring1 = createRing(2.5, Math.PI / 3, Math.PI / 6, 0x0284c7);
    const ring2 = createRing(2.9, -Math.PI / 4, Math.PI / 4, 0x7c3aed);
    const ring3 = createRing(3.3, Math.PI / 2.2, -Math.PI / 8, 0x1d4ed8);

    // E. 3D Digital Particle Constellation (1,200 stars)
    const particleCount = 1200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const cyanColor = new THREE.Color(0x0284c7);
    const violetColor = new THREE.Color(0x7c3aed);
    const blueColor = new THREE.Color(0x1d4ed8);

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Distribute in a spherical cloud around the scene
      const r = 4.5 + Math.random() * 9.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);

      particlePositions[i] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i + 2] = r * Math.cos(phi);

      // Color variation between cyan, violet, and deep blue
      const mixRatio = Math.random();
      const chosenColor = mixRatio < 0.4 ? cyanColor : (mixRatio < 0.75 ? violetColor : blueColor);
      particleColors[i] = chosenColor.r;
      particleColors[i + 1] = chosenColor.g;
      particleColors[i + 2] = chosenColor.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.NormalBlending
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // F. Sophisticated Lights
    const ambientLight = new THREE.AmbientLight(0xeaf4fc, 1.4);
    scene.add(ambientLight);

    const cyanPointLight = new THREE.PointLight(0x0284c7, 3.0, 20);
    cyanPointLight.position.set(3, 2, 4);
    scene.add(cyanPointLight);

    const violetPointLight = new THREE.PointLight(0x7c3aed, 3.0, 20);
    violetPointLight.position.set(-3, -2, 3);
    scene.add(violetPointLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // G. Interaction Mechanics (Mouse Parallax & Drag to Rotate)
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let dragVelocity = { x: 0, y: 0 };

    const onPointerMove = (e) => {
      const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;

      // Normalized coordinates (-1 to 1)
      mouseX = (clientX / window.innerWidth) * 2 - 1;
      mouseY = -(clientY / window.innerHeight) * 2 + 1;

      if (isDragging) {
        const deltaX = clientX - previousMousePosition.x;
        const deltaY = clientY - previousMousePosition.y;

        dragVelocity.x = deltaX * 0.005;
        dragVelocity.y = deltaY * 0.005;

        coreGroup.rotation.y += dragVelocity.x;
        coreGroup.rotation.x += dragVelocity.y;

        previousMousePosition = { x: clientX, y: clientY };
      }
    };

    const onPointerDown = (e) => {
      isDragging = true;
      const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });

    container.addEventListener('mousedown', onPointerDown);
    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchend', onPointerUp);

    // Handle Scroll based perspective shift
    let scrollY = window.scrollY;
    window.addEventListener('scroll', () => {
      scrollY = window.scrollY;
    }, { passive: true });

    // Handle Viewport Resize
    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', onResize);

    // Performance Optimization: Pause rendering when offscreen
    let isHeroVisible = true;
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isHeroVisible = entry.isIntersecting;
      });
    }, { threshold: 0.05 });
    const heroSection = document.getElementById('hero');
    if (heroSection) heroObserver.observe(heroSection);

    // H. Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);

      if (!isHeroVisible) return; // Save GPU frames when scrolled away

      const elapsedTime = clock.getElapsedTime();

      // Smooth idle rotation
      if (!isDragging) {
        // Inertia damping
        dragVelocity.x *= 0.95;
        dragVelocity.y *= 0.95;
        coreGroup.rotation.y += dragVelocity.x;
        coreGroup.rotation.x += dragVelocity.y;

        // Mouse Parallax Lerping
        targetRotationY = mouseX * 0.45;
        targetRotationX = -mouseY * 0.35;
        coreGroup.rotation.y += (targetRotationY - coreGroup.rotation.y) * 0.04;
        coreGroup.rotation.x += (targetRotationX - coreGroup.rotation.x) * 0.04;
      }

      // Self rotations
      innerCore.rotation.y = elapsedTime * 0.25;
      innerCore.rotation.x = elapsedTime * 0.15;
      cageLine.rotation.y = -elapsedTime * 0.18;
      octaLine.rotation.z = elapsedTime * 0.12;

      // Orbiting satellites
      const t1 = elapsedTime * 0.8;
      ring1.nodeMesh.position.set(
        Math.cos(t1) * ring1.radius,
        Math.sin(t1) * ring1.radius,
        0
      );

      const t2 = -elapsedTime * 0.65;
      ring2.nodeMesh.position.set(
        Math.cos(t2) * ring2.radius,
        Math.sin(t2) * ring2.radius,
        0
      );

      const t3 = elapsedTime * 0.5;
      ring3.nodeMesh.position.set(
        Math.cos(t3) * ring3.radius,
        Math.sin(t3) * ring3.radius,
        0
      );

      // Light trajectories
      cyanPointLight.position.x = Math.sin(elapsedTime * 0.7) * 4;
      cyanPointLight.position.y = Math.cos(elapsedTime * 0.5) * 3;
      violetPointLight.position.x = -Math.cos(elapsedTime * 0.6) * 4;
      violetPointLight.position.y = -Math.sin(elapsedTime * 0.8) * 3;

      // Subtle particle drifting
      particleSystem.rotation.y = elapsedTime * 0.03;
      particleSystem.rotation.x = Math.sin(elapsedTime * 0.02) * 0.05;

      // Scroll camera reaction
      camera.position.z = 7.5 + scrollY * 0.002;
      camera.position.y = -scrollY * 0.0012;

      renderer.render(scene, camera);
    };

    animate();
  };

  // Run Three.js initializer
  initThreeScene();

  // =========================================================================
  // 2. HERO TYPEWRITER EFFECT
  // =========================================================================
  const initTypewriter = () => {
    const el = document.getElementById('roleTypewriter');
    if (!el) return;

    const phrases = [
      'Aspiring Software Developer',
      '2nd Year B.Tech IT Student',
      'NPTEL Java Elite Certified',
      'NPTEL Python Data Science Certified',
      'C & Algorithms Practitioner'
    ];

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;
    let typingSpeed = 100;

    const type = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        el.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 45;
      } else {
        el.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 85;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2200; // Pause at full phrase
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 400; // Pause before typing new phrase
      }

      setTimeout(type, typingSpeed);
    };

    setTimeout(type, 2000);
  };

  initTypewriter();

  // =========================================================================
  // 3. INTERACTIVE 3D CARD TILT SYSTEM
  // =========================================================================
  const initTiltCards = () => {
    const tiltCards = document.querySelectorAll('[data-tilt]');

    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cardX = e.clientX - rect.left;
        const cardY = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((cardY - centerY) / centerY) * -6.5; // Max 6.5deg
        const rotateY = ((cardX - centerX) / centerX) * 6.5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      });

      card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.1s ease-out';
      });
    });
  };

  initTiltCards();

  // =========================================================================
  // 4. SCROLL PROGRESS & NAVBAR BEHAVIOR
  // =========================================================================
  const progressBar = document.getElementById('scrollProgressBar');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');

  const handleScroll = () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;

    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }

    if (navbar) {
      if (winScroll > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Active Section Tracking
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (winScroll >= sectionTop && winScroll < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // =========================================================================
  // 5. MOBILE DRAWER NAVIGATION
  // =========================================================================
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleDrawer = (forceState) => {
    const isOpen = typeof forceState === 'boolean'
      ? forceState
      : !mobileDrawer.classList.contains('open');

    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', (!isOpen).toString());
    mobileToggle.setAttribute('aria-expanded', isOpen.toString());
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => toggleDrawer());

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }

  // =========================================================================
  // 6. RESUME MODAL HANDLER (Honest, Functional Placement Experience)
  // =========================================================================
  const resumeModal = document.getElementById('resumeModal');
  const closeResumeModal = document.getElementById('closeResumeModal');
  const resumeButtons = document.querySelectorAll('.resume-btn');

  const openResume = () => {
    if (resumeModal) {
      resumeModal.classList.add('active');
      resumeModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeResume = () => {
    if (resumeModal) {
      resumeModal.classList.remove('active');
      resumeModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  };

  resumeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // Check if actual resume file exists in assets/resume/
      // If none, open the respectful placement update modal
      openResume();
    });
  });

  if (closeResumeModal) {
    closeResumeModal.addEventListener('click', closeResume);
  }

  // =========================================================================
  // 7. CERTIFICATE QUICK PREVIEW MODAL (ACTUAL NPTEL DATA)
  // =========================================================================
  const certModal = document.getElementById('certModal');
  const closeCertModal = document.getElementById('closeCertModal');
  const previewCertButtons = document.querySelectorAll('.preview-cert-btn');
  const certViewerContainer = document.getElementById('certViewerContainer');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalOrg = document.getElementById('certModalOrg');
  const certModalInfo = document.getElementById('certModalInfo');
  const certModalViewExternal = document.getElementById('certModalViewExternal');
  const certModalDownload = document.getElementById('certModalDownload');

  const certData = {
    java: {
      title: 'PROGRAMMING IN JAVA',
      org: 'NPTEL · IIT Kharagpur (Funded by MoE, Govt. of India)',
      pdfPath: 'assets/certificates/NPTEL_PROGRAMMING_IN_JAVA.pdf',
      downloadName: 'NPTEL_PROGRAMMING_IN_JAVA.pdf',
      candidate: 'SUBHASHREE R',
      badge: 'ELITE CERTIFICATION',
      score: '77%',
      assignments: '24.25 / 25',
      proctored: '52.5 / 75',
      duration: 'Jul - Oct 2026 (12 week course)',
      registered: '42,917 Candidates Registered',
      credits: '4 Credits Recommended',
      rollNo: 'NPTEL26CS153S1189102059',
      authority: 'Prof. Haimanti Banerji, NPTEL Coordinator, IIT Kharagpur'
    },
    python: {
      title: 'Python for Data Science',
      org: 'NPTEL · IIT Madras (Funded by MoE, Govt. of India)',
      pdfPath: 'assets/certificates/NPTEL_PROGRAMMING_FOR_DATA%20SCIENCE.pdf',
      downloadName: 'NPTEL_PROGRAMMING_FOR_DATA_SCIENCE.pdf',
      candidate: 'SUBHASHREE R',
      badge: 'ELITE CERTIFICATION',
      score: '65%',
      assignments: '25.0 / 25 (100% assignments)',
      proctored: '39.75 / 75',
      duration: 'Jan - Feb 2026 (4 week course)',
      registered: '16,401 Candidates Certified',
      credits: '2 Credits Recommended',
      rollNo: 'NPTEL26CS80S358801041',
      authority: 'Prof. Andrew Thangaraj & Prof. Vignesh Muthuvijayan, IIT Madras'
    }
  };

  const openCertModal = (certKey) => {
    const data = certData[certKey];
    if (!data || !certModal) return;

    certModalTitle.textContent = data.title;
    certModalOrg.textContent = data.org;

    // Set buttons
    certModalViewExternal.href = data.pdfPath;
    certModalDownload.href = data.pdfPath;
    certModalDownload.setAttribute('download', data.downloadName);

    // Embed PDF
    certViewerContainer.innerHTML = `
      <iframe src="${data.pdfPath}#toolbar=0&navpanes=0" title="${data.title} PDF Preview" style="width:100%; height:100%; border:none;">
        <p>Your browser does not support inline PDFs. <a href="${data.pdfPath}" target="_blank">Click here to view PDF directly</a>.</p>
      </iframe>
    `;

    // Metadata details
    certModalInfo.innerHTML = `
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-top: 14px; font-size: 0.85rem;">
        <div style="background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.06);">
          <span style="color:#64748b; display:block; font-size:0.75rem;">Candidate Name</span>
          <strong style="color:#f8fafc;">${data.candidate}</strong>
        </div>
        <div style="background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.06);">
          <span style="color:#64748b; display:block; font-size:0.75rem;">Consolidated Score</span>
          <strong style="color:#00f0ff; font-family:'JetBrains Mono', monospace; font-size:1.1rem;">${data.score}</strong>
        </div>
        <div style="background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.06);">
          <span style="color:#64748b; display:block; font-size:0.75rem;">Online Assignments</span>
          <strong style="color:#e2e8f0;">${data.assignments}</strong>
        </div>
        <div style="background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.06);">
          <span style="color:#64748b; display:block; font-size:0.75rem;">Proctored Exam</span>
          <strong style="color:#e2e8f0;">${data.proctored}</strong>
        </div>
        <div style="background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.06);">
          <span style="color:#64748b; display:block; font-size:0.75rem;">Course Duration</span>
          <span style="color:#cbd5e1;">${data.duration}</span>
        </div>
        <div style="background: rgba(255,255,255,0.03); padding: 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.06);">
          <span style="color:#64748b; display:block; font-size:0.75rem;">Roll Number</span>
          <span style="color:#93c5fd; font-family:'JetBrains Mono', monospace;">${data.rollNo}</span>
        </div>
      </div>
    `;

    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeCert = () => {
    if (certModal) {
      certModal.classList.remove('active');
      certModal.setAttribute('aria-hidden', 'true');
      certViewerContainer.innerHTML = '';
      document.body.style.overflow = '';
    }
  };

  previewCertButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const certKey = btn.getAttribute('data-cert');
      openCertModal(certKey);
    });
  });

  if (closeCertModal) {
    closeCertModal.addEventListener('click', closeCert);
  }

  // Close modals on clicking overlay or pressing Esc
  [resumeModal, certModal].forEach(modal => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeResume();
        closeCert();
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResume();
      closeCert();
      toggleDrawer(false);
    }
  });

  // =========================================================================
  // 8. TOAST NOTIFICATION SYSTEM
  // =========================================================================
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimeout;

  const showToast = (message, duration = 3500) => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('active');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('active');
    }, duration);
  };

  // =========================================================================
  // 9. COPY EMAIL TO CLIPBOARD
  // =========================================================================
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'subhashreeramesh2k@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          // Fallback
          const textArea = document.createElement('textarea');
          textArea.value = email;
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
        }
        showToast('Email address copied to clipboard!');
      } catch (err) {
        showToast('subhashreeramesh2k@gmail.com');
      }
    });
  }

  // =========================================================================
  // 10. CONTACT FORM VALIDATION & DIRECT EMAIL DISPATCH
  // =========================================================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const senderName = document.getElementById('senderName');
    const senderEmail = document.getElementById('senderEmail');
    const messageSubject = document.getElementById('messageSubject');
    const messageBody = document.getElementById('messageBody');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateGroup = (input, condition) => {
      const group = input.closest('.form-group');
      if (condition) {
        group.classList.remove('has-error');
        return true;
      } else {
        group.classList.add('has-error');
        return false;
      }
    };

    senderName.addEventListener('input', () => {
      validateGroup(senderName, senderName.value.trim().length >= 2);
    });

    senderEmail.addEventListener('input', () => {
      validateGroup(senderEmail, emailRegex.test(senderEmail.value.trim()));
    });

    messageSubject.addEventListener('input', () => {
      validateGroup(messageSubject, messageSubject.value.trim().length >= 3);
    });

    messageBody.addEventListener('input', () => {
      validateGroup(messageBody, messageBody.value.trim().length >= 10);
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateGroup(senderName, senderName.value.trim().length >= 2);
      const isEmailValid = validateGroup(senderEmail, emailRegex.test(senderEmail.value.trim()));
      const isSubjectValid = validateGroup(messageSubject, messageSubject.value.trim().length >= 3);
      const isMessageValid = validateGroup(messageBody, messageBody.value.trim().length >= 10);

      if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
        const nameVal = encodeURIComponent(senderName.value.trim());
        const subjectVal = encodeURIComponent(`[Portfolio Inquiry] ${messageSubject.value.trim()}`);
        const bodyVal = encodeURIComponent(
          `Hi Subhashree,\n\n${messageBody.value.trim()}\n\nBest regards,\n${senderName.value.trim()} (${senderEmail.value.trim()})`
        );

        // Mailto trigger for genuine communication
        const mailtoUri = `mailto:subhashreeramesh2k@gmail.com?subject=${subjectVal}&body=${bodyVal}`;

        showToast('Opening your email client to send message...', 4000);

        setTimeout(() => {
          window.location.href = mailtoUri;
          contactForm.reset();
        }, 800);
      } else {
        showToast('Please complete all required fields correctly.');
      }
    });
  }

  // =========================================================================
  // 11. BACK TO TOP BUTTON
  // =========================================================================
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
