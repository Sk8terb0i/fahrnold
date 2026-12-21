import React, { useEffect, useRef, useState } from 'react';

interface RoadmapProps {
  base: string;
  prices?: { min45: number; min60: number; insurance: number };
  serviceAreas?: string[];
  whatsappNumber?: string;
}

const STEPS = [
  { id: 'schritt-1', num: '01', label: 'Nothelfer' },
  { id: 'schritt-2', num: '02', label: 'Sehtest' },
  { id: 'schritt-3', num: '03', label: 'VKU' },
  { id: 'schritt-4', num: '04', label: 'Theorie' },
  { id: 'station-5', num: '05', label: 'Fahrstunden' },
  { id: 'schritt-6', num: '06', label: 'Prüfung' },
  { id: 'schritt-7', num: '07', label: 'WAB-Kurs' },
];

/* Minimalistische Schweizer Verkehrsschilder (SVG) */
function SignFirstAid() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 drop-shadow-sm" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="5" fill="#0071CE" stroke="#E4E8EC" strokeWidth="2.5" />
      <rect x="11" y="11" width="26" height="26" rx="2" fill="#E4E8EC" />
      <rect x="21" y="15" width="6" height="18" fill="#D52B1E" />
      <rect x="15" y="21" width="18" height="6" fill="#D52B1E" />
    </svg>
  );
}

function SignEyeTest() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 drop-shadow-sm" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="5" fill="#0071CE" stroke="#E4E8EC" strokeWidth="2.5" />
      <circle cx="17" cy="20" r="5.5" fill="none" stroke="#E4E8EC" strokeWidth="2.6" />
      <circle cx="31" cy="20" r="5.5" fill="none" stroke="#E4E8EC" strokeWidth="2.6" />
      <path d="M22.5 20h3" stroke="#E4E8EC" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M11.5 20H9.5M36.5 20h2" stroke="#E4E8EC" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="13" y="30" width="22" height="2.6" rx="1.3" fill="#E4E8EC" />
      <rect x="17" y="35" width="14" height="2.6" rx="1.3" fill="#E4E8EC" fillOpacity="0.8" />
    </svg>
  );
}

function SignVkuInfo() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 drop-shadow-sm" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="5" fill="#0071CE" stroke="#E4E8EC" strokeWidth="2.5" />
      <circle cx="24" cy="15" r="3" fill="#E4E8EC" />
      <rect x="21.5" y="21" width="5" height="15" rx="1.5" fill="#E4E8EC" />
    </svg>
  );
}

function SignTheory() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 drop-shadow-sm" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#0071CE" stroke="#E4E8EC" strokeWidth="2.5" />
      <text x="24" y="31" textAnchor="middle" fill="#E4E8EC" fontSize="22" fontWeight="800" fontFamily="system-ui, sans-serif">§</text>
    </svg>
  );
}

function SignLearnerL() {
  return (
    <svg viewBox="0 0 56 56" className="w-10 h-10 md:w-14 md:h-14 shrink-0 drop-shadow-sm" aria-hidden="true">
      <rect x="2" y="2" width="52" height="52" rx="6" fill="#0071CE" stroke="#E4E8EC" strokeWidth="3" />
      <text x="28" y="40" textAnchor="middle" fill="#E4E8EC" fontSize="34" fontWeight="900" fontFamily="system-ui, sans-serif">L</text>
    </svg>
  );
}

function SignExam() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 drop-shadow-sm" aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill="#0071CE" stroke="#E4E8EC" strokeWidth="3" />
      <path d="M16 24.5L21.5 30L33 18.5" fill="none" stroke="#E4E8EC" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SignParking() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 drop-shadow-sm" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="5" fill="#0071CE" stroke="#E4E8EC" strokeWidth="2.5" />
      <text x="24" y="34" textAnchor="middle" fill="#E4E8EC" fontSize="28" fontWeight="900" fontFamily="system-ui, sans-serif">P</text>
    </svg>
  );
}

function IconClock() {
  return (
    <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0 text-[#0071CE]" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="10" cy="10" r="8" />
      <path d="M10 6v4l2.5 2" strokeLinecap="round" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0 text-[#0071CE]" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="14" height="13" rx="2" />
      <path d="M7 2v3M13 2v3M3 8h14" strokeLinecap="round" />
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Roadmap2027({
  base,
  prices = { min45: 85, min60: 105, insurance: 100 },
  serviceAreas = [
    'Wetzikon', 'Gossau', 'Grüningen', 'Bubikon', 'Wolfhausen',
    'Hombrechtikon', 'Rüti', 'Wald', 'Dürnten', 'Hinwil', 'Aathal',
  ],
  whatsappNumber = '41790000000',
}: RoadmapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const station5Ref = useRef<HTMLDivElement>(null);

  const isSteppingRef = useRef(false);
  const activeStepRef = useRef(0);

  const [isReady, setIsReady] = useState(false);
  const [geo, setGeo] = useState({
    width: 1000,
    height: 2600,
    isMobile: false,
    step1Y: 160,
    s4Bottom: 1050,
    s5Top: 1200,
    s5Bottom: 1700,
    s6Top: 1850,
    step7Y: 2350,
  });

  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [show2026Hint, setShow2026Hint] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const waVku = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hoi Martin, ich interessiere mich für den VKU (auf Anfrage). Wann wäre der nächste Termin?'
  )}`;

  // Beim Laden / Neuladen immer ganz oben starten
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  // Rahmenfarbe: nur aktiver Schritt blau (Schritt 05 immer blau)
  const getStepCardClass = (idx: number, align: 'left' | 'right') => {
    const isActive = activeStepIndex === idx;
    const alignClass = align === 'left' ? 'md:mr-auto' : 'md:ml-auto';
    const borderClass = isActive
      ? 'border-[#0071CE] shadow-xl'
      : 'border-[#242830]/15 shadow-lg';
    return `w-full md:w-[39%] ${alignClass} bg-[#E4E8EC] rounded-2xl border-2 p-5 sm:p-6 transition-colors duration-300 ${borderClass}`;
  };

  // Sanfte Scroll-Animation zu einer Ziel-Y-Position
  const smoothScrollTo = (targetY: number, duration = 680, onDone?: () => void) => {
    const startY = window.scrollY;
    const clampedTarget = Math.max(
      0,
      Math.min(targetY, document.documentElement.scrollHeight - window.innerHeight)
    );
    const diff = clampedTarget - startY;
    const startTime = performance.now();

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      window.scrollTo(0, startY + diff * easeInOutCubic(t));
      if (t < 1) {
        requestAnimationFrame(tick);
      } else if (onDone) {
        onDone();
      }
    };
    requestAnimationFrame(tick);
  };

  const scrollToStepIndex = (idx: number, duration = 680) => {
    const step = STEPS[idx];
    if (!step) return;
    const el = document.getElementById(step.id);
    if (!el) return;

    activeStepRef.current = idx;
    setActiveStepIndex(idx);
    isSteppingRef.current = true;

    const rect = el.getBoundingClientRect();
    const targetY = rect.top + window.scrollY - (window.innerHeight - rect.height) / 2;

    smoothScrollTo(targetY, duration, () => {
      setTimeout(() => {
        isSteppingRef.current = false;
      }, 100);
    });
  };

  // 1. Container & Stationen exakt vermessen (erst danach wird die Strasse eingeblendet)
  useEffect(() => {
    const measure = () => {
      const container = containerRef.current;
      const s1 = document.getElementById('schritt-1');
      const s4 = document.getElementById('schritt-4');
      const s5 = document.getElementById('station-5');
      const s6 = document.getElementById('schritt-6');
      const s7 = document.getElementById('schritt-7');
      if (!container || !s1 || !s4 || !s5 || !s6 || !s7) return;

      const cRect = container.getBoundingClientRect();
      const s1Rect = s1.getBoundingClientRect();
      const s4Rect = s4.getBoundingClientRect();
      const s5Rect = s5.getBoundingClientRect();
      const s6Rect = s6.getBoundingClientRect();
      const s7Rect = s7.getBoundingClientRect();

      setGeo({
        width: Math.round(cRect.width),
        height: Math.round(cRect.height),
        isMobile: window.innerWidth < 768,
        step1Y: Math.round(s1Rect.top - cRect.top + s1Rect.height / 2),
        s4Bottom: Math.round(s4Rect.bottom - cRect.top),
        s5Top: Math.round(s5Rect.top - cRect.top),
        s5Bottom: Math.round(s5Rect.bottom - cRect.top),
        s6Top: Math.round(s6Rect.top - cRect.top),
        step7Y: Math.round(s7Rect.top - cRect.top + s7Rect.height / 2),
      });
      setIsReady(true);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [show2026Hint]);

  // 2. Desktop: 1 Scroll-Impuls = 1 Schritt, Geschwindigkeit passt sich an Scroll-Stärke an
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return;
      const intensity = Math.abs(e.deltaY);
      if (intensity < 8) return;

      if (isSteppingRef.current) {
        e.preventDefault();
        return;
      }

      const clamped = Math.max(20, Math.min(240, intensity));
      const speedFactor = (clamped - 20) / 220;
      const dynamicDuration = Math.round(920 - speedFactor * 520);

      const dir = e.deltaY > 0 ? 1 : -1;
      const cur = activeStepRef.current;

      const s1 = document.getElementById('schritt-1');
      if (s1 && dir === 1) {
        const s1Center = s1.getBoundingClientRect().top + s1.getBoundingClientRect().height / 2;
        if (s1Center > window.innerHeight * 0.68) {
          e.preventDefault();
          scrollToStepIndex(0, dynamicDuration);
          return;
        }
      }

      if (cur === 0 && dir === -1) return;
      if (cur === STEPS.length - 1 && dir === 1) return;

      e.preventDefault();
      const nextIdx = Math.max(0, Math.min(STEPS.length - 1, cur + dir));
      scrollToStepIndex(nextIdx, dynamicDuration);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  // Aktiven Schritt bei normalem Scrollen synchron halten
  useEffect(() => {
    const onScroll = () => {
      if (isSteppingRef.current) return;
      const targetCenter = window.innerHeight * 0.48;
      let closestIdx = 0;
      let closestDist = Infinity;

      STEPS.forEach((step, idx) => {
        const el = document.getElementById(step.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - targetCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      activeStepRef.current = closestIdx;
      setActiveStepIndex(closestIdx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 3. Strassenpfad
  const roadX = geo.isMobile ? 34 : geo.width / 2;
  const parkingX = roadX;
  const parkingY = geo.step7Y;

  const buildRoadPath = () => {
    if (geo.isMobile) {
      const lx = 34;
      const cx = geo.width / 2;
      const inStart = geo.s4Bottom + 16;
      const inEnd = geo.s5Top - 10;
      const inMid = (inStart + inEnd) / 2;

      const outStart = geo.s5Bottom + 10;
      const outEnd = geo.s6Top - 16;
      const outMid = (outStart + outEnd) / 2;

      return [
        `M ${lx} -140`,
        `L ${lx} ${inStart}`,
        `C ${lx} ${inMid}, ${cx} ${inMid}, ${cx} ${inEnd}`,
        `L ${cx} ${outStart}`,
        `C ${cx} ${outMid}, ${lx} ${outMid}, ${lx} ${outEnd}`,
        `L ${lx} ${parkingY}`,
      ].join(' ');
    }

    const cx = geo.width / 2;
    const amp = 56;
    const seg = parkingY / 6;
    return [
      `M ${cx} -140`,
      `C ${cx} ${seg * 0.1}, ${cx + amp} ${seg * 0.45}, ${cx + amp} ${seg * 0.85}`,
      `C ${cx + amp} ${seg * 1.25}, ${cx - amp} ${seg * 1.65}, ${cx - amp} ${seg * 2.05}`,
      `C ${cx - amp} ${seg * 2.45}, ${cx + amp} ${seg * 2.85}, ${cx + amp} ${seg * 3.25}`,
      `C ${cx + amp} ${seg * 3.65}, ${cx - amp} ${seg * 4.05}, ${cx - amp} ${seg * 4.45}`,
      `C ${cx - amp} ${seg * 4.85}, ${cx} ${seg * 5.35}, ${cx} ${parkingY}`,
    ].join(' ');
  };

  const roadPathD = buildRoadPath();

  // 4. 100 % kontinuierliche Auto-Fahrt exakt zwischen den einzelnen Schritten
  useEffect(() => {
    let rafId: number;
    let currentY = geo.step1Y;
    let direction = 1;
    let currentLaneOffset = geo.isMobile ? 12 : 18;
    let currentHeadingFlip = 0;
    let lastScrollY = window.scrollY;

    const getLengthForY = (path: SVGPathElement, targetY: number) => {
      const total = path.getTotalLength();
      let low = 0;
      let high = total;
      for (let i = 0; i < 16; i++) {
        const mid = (low + high) / 2;
        if (path.getPointAtLength(mid).y < targetY) {
          low = mid;
        } else {
          high = mid;
        }
      }
      return (low + high) / 2;
    };

    const computeTargetY = () => {
      const container = containerRef.current;
      if (!container) return geo.step1Y;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollY = Math.max(0, Math.min(maxScroll, window.scrollY));
      const cTop = container.getBoundingClientRect().top + window.scrollY;

      const points = STEPS.map((step, idx) => {
        const el = document.getElementById(step.id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        const centerDocY = rect.top + window.scrollY + rect.height / 2;
        const carY = idx === STEPS.length - 1 ? parkingY : centerDocY - cTop;
        const targetScrollY =
          idx === 0
            ? 0
            : idx === STEPS.length - 1
            ? maxScroll
            : Math.max(0, Math.min(maxScroll, centerDocY - window.innerHeight / 2));
        return { scrollY: targetScrollY, carY };
      }).filter(Boolean) as { scrollY: number; carY: number }[];

      if (points.length < 2) return geo.step1Y;

      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i];
        const b = points[i + 1];
        if (scrollY <= b.scrollY || i === points.length - 2) {
          const span = Math.max(1, b.scrollY - a.scrollY);
          const t = Math.max(0, Math.min(1, (scrollY - a.scrollY) / span));
          return a.carY + t * (b.carY - a.carY);
        }
      }
      return parkingY;
    };

    currentY = computeTargetY();

    const animate = () => {
      const nowScrollY = window.scrollY;
      if (Math.abs(nowScrollY - lastScrollY) > 0.5) {
        direction = nowScrollY > lastScrollY ? 1 : -1;
        lastScrollY = nowScrollY;
      }

      const targetY = computeTargetY();
      currentY += (targetY - currentY) * 0.14;

      const isParked = Math.abs(parkingY - currentY) < 22;
      const laneDist = geo.isMobile ? 12 : 18;
      const targetLane = isParked ? 0 : direction * laneDist;
      const targetFlip = isParked ? 0 : direction === 1 ? 0 : 180;

      currentLaneOffset += (targetLane - currentLaneOffset) * 0.14;
      currentHeadingFlip += (targetFlip - currentHeadingFlip) * 0.16;

      const path = pathRef.current;
      const car = carRef.current;
      if (path && car) {
        const total = path.getTotalLength();
        const len = getLengthForY(path, currentY);
        const pt = path.getPointAtLength(len);
        const nextPt = path.getPointAtLength(Math.min(total, len + 8));

        const dx = nextPt.x - pt.x;
        const dy = nextPt.y - pt.y;
        const segLen = Math.hypot(dx, dy) || 1;
        const nx = -dy / segLen;
        const ny = dx / segLen;

        const carX = pt.x + nx * currentLaneOffset;
        const carY = pt.y + ny * currentLaneOffset;
        const angle = isParked ? 90 : (Math.atan2(dy, dx) * 180) / Math.PI;

        car.setAttribute(
          'transform',
          `translate(${carX}, ${carY}) rotate(${angle - 90 + currentHeadingFlip})`
        );
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [geo, parkingY]);

  // 5. Automatisches Scrollen bei jedem Seitenstart (sofort unterbrechbar)
  useEffect(() => {
    let animId: number | null = null;
    let cancelled = false;

    const cancelAutoScroll = () => {
      cancelled = true;
      if (animId !== null) cancelAnimationFrame(animId);
      setIsAutoScrolling(false);
    };

    window.addEventListener('wheel', cancelAutoScroll, { passive: true, once: true });
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true, once: true });
    window.addEventListener('keydown', cancelAutoScroll, { once: true });

    const startTimeout = setTimeout(() => {
      if (cancelled || !station5Ref.current) return;
      setIsAutoScrolling(true);
      activeStepRef.current = 4;
      setActiveStepIndex(4);

      const startY = window.scrollY;
      const rect = station5Ref.current.getBoundingClientRect();
      const targetY = rect.top + window.scrollY - (window.innerHeight - rect.height) / 2;
      const duration = 2600;
      const startTime = performance.now();

      const easeInOutQuart = (t: number) =>
        t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

      const step = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - startTime) / duration);
        window.scrollTo(0, startY + (targetY - startY) * easeInOutQuart(t));
        if (t < 1) {
          animId = requestAnimationFrame(step);
        } else {
          setIsAutoScrolling(false);
        }
      };

      animId = requestAnimationFrame(step);
    }, 550);

    return () => {
      clearTimeout(startTimeout);
      cancelAutoScroll();
      window.removeEventListener('wheel', cancelAutoScroll);
      window.removeEventListener('touchstart', cancelAutoScroll);
      window.removeEventListener('keydown', cancelAutoScroll);
    };
  }, []);

  const roadOuterW = geo.isMobile ? 60 : 96;
  const roadAsphaltW = geo.isMobile ? 52 : 86;
  const roadLineW = geo.isMobile ? 44 : 76;
  const roadInnerW = geo.isMobile ? 40 : 72;

  return (
    <div className="relative overflow-hidden -mb-16 pb-6 md:pb-20">
      {/* Schritt-Navigation (Desktop rechts am Rand) */}
      <nav
        aria-label="Schritte zum Führerschein"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-1.5 bg-[#242830]/95 backdrop-blur border border-[#E4E8EC]/20 p-2 rounded-xl shadow-xl"
      >
        {STEPS.map((step, idx) => {
          const isActive = idx === activeStepIndex;
          return (
            <button
              key={step.id}
              onClick={() => scrollToStepIndex(idx)}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs font-bold transition cursor-pointer ${
                isActive
                  ? 'bg-[#0071CE] text-[#E4E8EC]'
                  : 'text-[#A8B2BE] hover:bg-[#E4E8EC]/10 hover:text-[#E4E8EC]'
              }`}
            >
              <span className="font-mono text-[10px] opacity-80">{step.num}</span>
              <span>{step.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Skip-Button während der automatischen Fahrt */}
      {isAutoScrolling && (
        <button
          onClick={() => {
            setIsAutoScrolling(false);
            scrollToStepIndex(4);
          }}
          className="fixed bottom-6 right-6 z-50 bg-[#242830] text-[#E4E8EC] border-2 border-[#E4E8EC] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg shadow-xl hover:bg-[#0071CE] transition cursor-pointer"
        >
          Direkt zu den Fahrstunden ↓
        </button>
      )}

      <div ref={containerRef} className="relative max-w-6xl mx-auto px-3 sm:px-4 pt-12 pb-10 md:pb-28">
        {/* Vollflächiges 1:1 SVG für die Strasse (erst sichtbar, sobald exakt vermessen) */}
        <svg
          width={geo.width}
          height={geo.height}
          viewBox={`0 0 ${geo.width} ${geo.height}`}
          className={`pointer-events-none absolute inset-0 w-full h-full overflow-visible z-0 transition-opacity duration-200 ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <defs>
            <linearGradient id="headlightBeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E4E8EC" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#E4E8EC" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Strasse */}
          <path d={roadPathD} fill="none" stroke="#181B20" strokeWidth={roadOuterW} strokeLinecap="round" />
          <path ref={pathRef} d={roadPathD} fill="none" stroke="#2D323B" strokeWidth={roadAsphaltW} strokeLinecap="round" />
          <path d={roadPathD} fill="none" stroke="#E4E8EC" strokeOpacity="0.45" strokeWidth={roadLineW} strokeLinecap="round" />
          <path d={roadPathD} fill="none" stroke="#2D323B" strokeWidth={roadInnerW} strokeLinecap="round" />
          <path d={roadPathD} fill="none" stroke="#E4E8EC" strokeWidth={geo.isMobile ? 2.5 : 3.5} strokeDasharray="16 20" />

          {/* Parkplatz exakt auf Höhe von Schritt 07 */}
          <g transform={`translate(${parkingX}, ${parkingY})`}>
            <rect
              x={geo.isMobile ? -30 : -48}
              y={geo.isMobile ? -40 : -52}
              width={geo.isMobile ? 60 : 96}
              height={geo.isMobile ? 88 : 108}
              rx="12"
              fill="#181B20"
            />
            <rect
              x={geo.isMobile ? -26 : -43}
              y={geo.isMobile ? -36 : -47}
              width={geo.isMobile ? 52 : 86}
              height={geo.isMobile ? 80 : 98}
              rx="9"
              fill="#2D323B"
            />
            <path
              d={geo.isMobile ? 'M -18 -20 L -18 32 L 18 32 L 18 -20' : 'M -28 -26 L -28 38 L 28 38 L 28 -26'}
              fill="none"
              stroke="#E4E8EC"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="0"
              y={geo.isMobile ? 16 : 20}
              textAnchor="middle"
              fill="#E4E8EC"
              fillOpacity="0.25"
              fontSize={geo.isMobile ? 28 : 40}
              fontWeight="900"
              fontFamily="system-ui, sans-serif"
            >
              P
            </text>
          </g>

          {/* Auto */}
          <g ref={carRef} transform={`translate(${roadX}, ${geo.step1Y})`}>
            <g transform={geo.isMobile ? 'scale(0.75)' : 'scale(1)'}>
              <polygon points="-12,26 -24,72 24,72 12,26" fill="url(#headlightBeam)" />
              <rect x="-15" y="-27" width="32" height="58" rx="9" fill="#000000" fillOpacity="0.45" />
              <rect x="-16" y="-29" width="32" height="58" rx="9" fill="#0071CE" stroke="#E4E8EC" strokeWidth="2.5" />
              <rect x="-11" y="-14" width="22" height="27" rx="5" fill="#1F242B" />
              <rect x="-9" y="-9" width="18" height="15" rx="3" fill="#0058A3" />
              <rect x="-19" y="3" width="3" height="7" rx="1.5" fill="#E4E8EC" />
              <rect x="16" y="3" width="3" height="7" rx="1.5" fill="#E4E8EC" />
              <rect x="-12" y="25" width="7" height="3.5" rx="1.5" fill="#E4E8EC" />
              <rect x="5" y="25" width="7" height="3.5" rx="1.5" fill="#E4E8EC" />
              <rect x="-12" y="-28" width="7" height="3" rx="1" fill="#D52B1E" />
              <rect x="5" y="-28" width="7" height="3" rx="1" fill="#D52B1E" />
            </g>
          </g>
        </svg>

        {/* Die 7 Schritte */}
        <div className="relative z-10 space-y-20 md:space-y-32">
          {/* SCHRITT 1 */}
          <div id="schritt-1" className="pl-[76px] md:pl-0">
            <article className={getStepCardClass(0, 'left')}>
              <div className="flex items-start gap-3">
                <SignFirstAid />
                <div>
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-[#0071CE]">Schritt 01</span>
                  <h2 className="text-lg sm:text-xl font-black text-[#1F242B] leading-tight mt-0.5">Nothelferkurs</h2>
                </div>
              </div>
              <p className="text-sm text-[#374151] mt-3 leading-relaxed">
                10 Stunden Erste Hilfe als Basis für das Gesuch um den Lernfahrausweis.
              </p>
              <div className="mt-3 grid grid-cols-1 gap-1.5 bg-[#D7DCE2] rounded-xl p-3 text-xs text-[#1F242B]">
                <div className="flex items-center gap-2"><IconCalendar /><span><strong>Gültigkeit:</strong> 6 Jahre ab Kursdatum</span></div>
                <div className="flex items-center gap-2"><IconClock /><span><strong>Zeitpunkt:</strong> Vor dem Gesuch absolvieren</span></div>
              </div>
              <a
                href="https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/fahren-lernen/nothelferkurs.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-[#242830] hover:bg-[#0071CE] text-[#E4E8EC] text-xs font-bold px-4 py-2 rounded-lg transition"
              >
                <span>Offizielle Infos (StVA Zürich)</span>
                <IconArrowRight />
              </a>
            </article>
          </div>

          {/* SCHRITT 2 */}
          <div id="schritt-2" className="pl-[76px] md:pl-0">
            <article className={getStepCardClass(1, 'right')}>
              <div className="flex items-start gap-3">
                <SignEyeTest />
                <div>
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-[#0071CE]">Schritt 02</span>
                  <h2 className="text-lg sm:text-xl font-black text-[#1F242B] leading-tight mt-0.5">Gesuch & Sehtest</h2>
                </div>
              </div>
              <p className="text-sm text-[#374151] mt-3 leading-relaxed">
                Gesuchsformular ausfüllen, Sehtest beim Optiker machen und mit Passfoto sowie Nothelferausweis einreichen.
              </p>
              <div className="mt-3 grid grid-cols-1 gap-1.5 bg-[#D7DCE2] rounded-xl p-3 text-xs text-[#1F242B]">
                <div className="flex items-center gap-2"><IconCalendar /><span><strong>Sehtest:</strong> 24 Monate gültig</span></div>
                <div className="flex items-center gap-2"><IconClock /><span><strong>Start:</strong> Frühestens 1 Monat vor dem 17. Geburtstag</span></div>
              </div>
              <a
                href="https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/fahren-lernen/lernfahrausweis-beantragen.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-[#242830] hover:bg-[#0071CE] text-[#E4E8EC] text-xs font-bold px-4 py-2 rounded-lg transition"
              >
                <span>Gesuchsformular (StVA Zürich)</span>
                <IconArrowRight />
              </a>
            </article>
          </div>

          {/* SCHRITT 3: VKU */}
          <div id="schritt-3" className="pl-[76px] md:pl-0">
            <article className={getStepCardClass(2, 'left')}>
              <div className="flex items-start gap-3">
                <SignVkuInfo />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0071CE]">Schritt 03 · Neu ab 2027</span>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#242830] text-[#E4E8EC] px-2 py-0.5 rounded">Auf Anfrage</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-[#1F242B] leading-tight mt-0.5">VKU (Verkehrskunde)</h2>
                </div>
              </div>
              <p className="text-sm text-[#374151] mt-3 leading-relaxed">
                Ab 2027 zwingend <strong>vor der Theorieprüfung</strong> (4 × 2 Stunden an 4 Tagen, ohne Lernfahrausweis besuchbar).
              </p>
              <div className="mt-3 grid grid-cols-1 gap-1.5 bg-[#D7DCE2] rounded-xl p-3 text-xs text-[#1F242B]">
                <div className="flex items-center gap-2"><IconCalendar /><span><strong>Gültigkeit:</strong> Unbeschränkt gültig</span></div>
                <div className="flex items-center gap-2"><IconClock /><span><strong>Start:</strong> Frühestens 6 Monate vor dem Mindestalter</span></div>
              </div>
              <a
                href={waVku}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-[#0071CE] hover:bg-[#0058A3] text-[#E4E8EC] text-xs font-bold px-4 py-2 rounded-lg transition shadow-sm"
              >
                <span>VKU per WhatsApp anfragen</span>
                <IconArrowRight />
              </a>
            </article>
          </div>

          {/* SCHRITT 4: Theorie */}
          <div id="schritt-4" className="pl-[76px] md:pl-0">
            <article className={getStepCardClass(3, 'right')}>
              <div className="flex items-start gap-3">
                <SignTheory />
                <div>
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-[#0071CE]">Schritt 04</span>
                  <h2 className="text-lg sm:text-xl font-black text-[#1F242B] leading-tight mt-0.5">Basistheorieprüfung</h2>
                </div>
              </div>
              <p className="text-sm text-[#374151] mt-3 leading-relaxed">
                Offizielle Theorieprüfung mit 55 Fragen inklusive VKU und Assistenzsystemen. Direkt danach folgt der Lernfahrausweis.
              </p>
              <div className="mt-3 grid grid-cols-1 gap-1.5 bg-[#D7DCE2] rounded-xl p-3 text-xs text-[#1F242B]">
                <div className="flex items-center gap-2"><IconCalendar /><span><strong>Theorieprüfung:</strong> Unbeschränkt gültig</span></div>
                <div className="flex items-center gap-2"><IconClock /><span><strong>Lernfahrausweis Kat. B:</strong> 24 Monate gültig</span></div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href="https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/fahren-lernen/theoriepruefung.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#242830] hover:bg-[#0071CE] text-[#E4E8EC] text-xs font-bold px-4 py-2 rounded-lg transition"
                >
                  <span>Anmeldung (StVA Zürich)</span>
                  <IconArrowRight />
                </a>
                <button
                  onClick={() => setShow2026Hint(!show2026Hint)}
                  className="text-xs font-bold text-[#374151] hover:text-[#0071CE] underline cursor-pointer"
                >
                  {show2026Hint ? 'Hinweis schliessen' : 'Theorie bereits 2026 bestanden?'}
                </button>
              </div>
              {show2026Hint && (
                <p className="mt-3 text-xs bg-[#D7DCE2] p-3 rounded-lg text-[#1F242B] border-l-4 border-[#0071CE]">
                  Übergangsregelung: Wer die Theorieprüfung bis Ende 2026 bestanden hat, besucht den VKU regulär vor der praktischen Prüfung.
                </p>
              )}
            </article>
          </div>

          {/* SCHRITT 5: HAUPTSTATION FAHRSTUNDEN */}
          <div id="station-5" ref={station5Ref} className="py-16 md:py-8">
            <section className="max-w-4xl mx-auto bg-[#E4E8EC] rounded-2xl md:rounded-3xl shadow-2xl border-4 border-[#0071CE] p-4 md:p-10">
              <div className="flex md:flex-col items-center justify-center gap-3 text-left md:text-center">
                <SignLearnerL />
                <div>
                  <span className="inline-block bg-[#242830] text-[#E4E8EC] text-[10px] md:text-xs font-extrabold uppercase tracking-widest px-2.5 py-0.5 md:px-3.5 md:py-1 rounded">
                    Schritt 05 · Praxis Automatik
                  </span>
                  <h2 className="text-xl md:text-4xl font-black text-[#1F242B] leading-tight mt-0.5 md:mt-2">
                    Fahrstunden bei Martin Arnold
                  </h2>
                  <p className="hidden md:block text-base text-[#374151] mt-2">
                    Ruhig, strukturiert und zu 100 % auf Automatik im Zürcher Oberland.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8 mt-5 md:mt-10 max-w-3xl mx-auto items-stretch">
                {/* 45 Minuten */}
                <div className="rounded-xl md:rounded-2xl bg-[#242830] text-[#E4E8EC] p-1.5 md:p-2 shadow-md">
                  <div className="rounded-lg md:rounded-xl border border-[#E4E8EC]/30 p-3.5 md:p-6 flex flex-row md:flex-col items-center md:items-stretch justify-between gap-3 md:gap-0 text-left md:text-center h-full">
                    <div>
                      <span className="text-[10px] md:text-xs font-extrabold uppercase tracking-wider text-[#A8B2BE]">
                        Standard-Lektion
                      </span>
                      <h3 className="text-lg md:text-2xl font-black mt-0.5 md:mt-1">45 Minuten</h3>
                      <p className="md:hidden text-xs font-semibold text-[#A8B2BE] mt-0.5">
                        CHF {(prices.min45 / 45).toFixed(2)} pro Minute
                      </p>
                    </div>

                    <div className="flex flex-col items-end md:items-stretch shrink-0">
                      <div className="md:my-5 md:py-4 md:border-y md:border-[#E4E8EC]/20">
                        <span className="text-2xl md:text-5xl font-black">{prices.min45}</span>
                        <span className="text-xs md:text-lg font-bold text-[#A8B2BE] ml-1">CHF</span>
                        <p className="hidden md:block text-sm font-semibold text-[#A8B2BE] mt-2">
                          CHF {(prices.min45 / 45).toFixed(2)} pro Minute
                        </p>
                      </div>
                      <a
                        href={`${base}/portal`}
                        className="mt-2 md:mt-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 md:w-full md:py-3.5 rounded-lg text-xs md:text-base font-extrabold bg-[#E4E8EC] text-[#1F242B] hover:bg-[#D7DCE2] transition"
                      >
                        <span className="md:hidden">Buchen</span>
                        <span className="hidden md:inline">45 Min. buchen</span>
                        <IconArrowRight />
                      </a>
                    </div>
                  </div>
                </div>

                {/* 60 Minuten */}
                <div className="rounded-xl md:rounded-2xl bg-[#0071CE] text-[#E4E8EC] p-1.5 md:p-2 shadow-lg">
                  <div className="rounded-lg md:rounded-xl border-2 border-[#E4E8EC] p-3.5 md:p-6 flex flex-row md:flex-col items-center md:items-stretch justify-between gap-3 md:gap-0 text-left md:text-center h-full">
                    <div>
                      <span className="text-[10px] md:text-xs font-extrabold uppercase tracking-wider text-[#C7E0F4]">
                        Meistgewählt · Effizienter lernen
                      </span>
                      <h3 className="text-lg md:text-2xl font-black mt-0.5 md:mt-1">60 Minuten</h3>
                      <p className="md:hidden text-xs font-bold text-[#E4E8EC] mt-0.5">
                        Nur CHF {(prices.min60 / 60).toFixed(2)} pro Minute
                      </p>
                    </div>

                    <div className="flex flex-col items-end md:items-stretch shrink-0">
                      <div className="md:my-5 md:py-4 md:border-y md:border-[#E4E8EC]/35">
                        <span className="text-2xl md:text-5xl font-black">{prices.min60}</span>
                        <span className="text-xs md:text-lg font-bold text-[#C7E0F4] ml-1">CHF</span>
                        <p className="hidden md:block text-sm font-bold text-[#E4E8EC] mt-2">
                          Nur CHF {(prices.min60 / 60).toFixed(2)} pro Minute
                        </p>
                      </div>
                      <a
                        href={`${base}/portal`}
                        className="mt-2 md:mt-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 md:w-full md:py-3.5 rounded-lg text-xs md:text-base font-black bg-[#E4E8EC] text-[#0071CE] hover:bg-[#D7DCE2] transition shadow"
                      >
                        <span className="md:hidden">Buchen</span>
                        <span className="hidden md:inline">60 Min. buchen</span>
                        <IconArrowRight />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 md:mt-8 md:pt-6 md:border-t-2 md:border-[#242830]/15 flex flex-col items-center gap-3 md:gap-4 text-center">
                <p className="text-[11px] md:text-sm font-semibold text-[#1F242B] bg-[#D7DCE2] px-3 md:px-4 py-1.5 md:py-2 rounded-lg">
                  Einmalige obligatorische Versicherungspauschale: <strong>CHF {prices.insurance}</strong> (bei der 1. Lektion)
                </p>

                <div className="flex flex-wrap justify-center gap-1 md:gap-1.5">
                  {serviceAreas.map((ort) => (
                    <span key={ort} className="text-[10px] md:text-xs bg-[#242830] text-[#E4E8EC] font-semibold px-2 md:px-3 py-0.5 md:py-1 rounded">
                      {ort}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* SCHRITT 6: Praktische Prüfung */}
          <div id="schritt-6" className="pl-[76px] md:pl-0">
            <article className={getStepCardClass(5, 'left')}>
              <div className="flex items-start gap-3">
                <SignExam />
                <div>
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-[#0071CE]">Schritt 06</span>
                  <h2 className="text-lg sm:text-xl font-black text-[#1F242B] leading-tight mt-0.5">Praktische Führerprüfung</h2>
                </div>
              </div>
              <p className="text-sm text-[#374151] mt-3 leading-relaxed">
                Sobald du sicher und selbstständig fährst, melde ich dich zur praktischen Prüfung an. Danach erhältst du den Führerausweis auf Probe.
              </p>
              <div className="mt-3 grid grid-cols-1 gap-1.5 bg-[#D7DCE2] rounded-xl p-3 text-xs text-[#1F242B]">
                <div className="flex items-center gap-2"><IconCalendar /><span><strong>Probezeit:</strong> 3 Jahre</span></div>
                <div className="flex items-center gap-2"><IconClock /><span><strong>Unter 20 Jahren:</strong> Mind. 12 Monate Lernphase</span></div>
              </div>
              <a
                href="https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/fahren-lernen/praktische-fuehrerpruefung.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-[#242830] hover:bg-[#0071CE] text-[#E4E8EC] text-xs font-bold px-4 py-2 rounded-lg transition"
              >
                <span>Infos zur Prüfung (StVA Zürich)</span>
                <IconArrowRight />
              </a>
            </article>
          </div>

          {/* SCHRITT 7: WAB-Kurs (Parkplatz / Ziel) */}
          <div id="schritt-7" className="pl-[76px] md:pl-0">
            <article className={getStepCardClass(6, 'right')}>
              <div className="flex items-start gap-3">
                <SignParking />
                <div>
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-[#0071CE]">Schritt 07 · Ziel erreicht</span>
                  <h2 className="text-lg sm:text-xl font-black text-[#1F242B] leading-tight mt-0.5">WAB-Kurs (2-Phasen)</h2>
                </div>
              </div>
              <p className="text-sm text-[#374151] mt-3 leading-relaxed">
                Obligatorischer Kurstag mit praktischen Übungen (Notbremsung, sicheres und umweltschonendes Fahren).
              </p>
              <div className="mt-3 grid grid-cols-1 gap-1.5 bg-[#D7DCE2] rounded-xl p-3 text-xs text-[#1F242B]">
                <div className="flex items-center gap-2"><IconCalendar /><span><strong>Frist:</strong> Innerhalb von 12 Monaten nach der Prüfung</span></div>
                <div className="flex items-center gap-2"><IconClock /><span><strong>Abschluss:</strong> Unbefristeter Ausweis nach 3 Jahren</span></div>
              </div>
              <a
                href="https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/fahren-lernen/2-phasen-ausbildung.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-[#242830] hover:bg-[#0071CE] text-[#E4E8EC] text-xs font-bold px-4 py-2 rounded-lg transition"
              >
                <span>Offizielle Infos (StVA Zürich)</span>
                <IconArrowRight />
              </a>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}