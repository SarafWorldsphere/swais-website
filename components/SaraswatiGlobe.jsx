
"use client";

import { useEffect, useRef } from "react";

const STAGE_W = 900;
const STAGE_H = 600;
const CX = 450;
const CY = 300;

// Dimensions and angles converted from the supplied HTML.
const orbits = [
  {
    rx: 195,
    ry: 145,
    angleDeg: -8,
    stroke: "#E46A2E",
    opacity: 0.78,
    width: 1.8,
    dash: null,
  },
  {
    rx: 235,
    ry: 170,
    angleDeg: 10,
    stroke: "#D85E24",
    opacity: 0.65,
    width: 1.6,
    dash: "7 7",
  },
  {
    rx: 275,
    ry: 195,
    angleDeg: -12,
    stroke: "#E46A2E",
    opacity: 0.85,
    width: 2,
    dash: null,
  },
  {
    rx: 315,
    ry: 220,
    angleDeg: 8,
    stroke: "#D85E24",
    opacity: 0.7,
    width: 1.7,
    dash: "8 6",
  },
  {
    rx: 352,
    ry: 242,
    angleDeg: -4,
    stroke: "#E46A2E",
    opacity: 0.56,
    width: 1.5,
    dash: null,
  },
];

const roles = [
  {
    id: 1,
    label: "Admin",
    color: "#D81B60",
    orbitIndex: 0,
    startDeg: 0,
  },
  {
    id: 2,
    label: "Teacher",
    color: "#2563EB",
    orbitIndex: 1,
    startDeg: 72,
  },
  {
    id: 3,
    label: "Student",
    color: "#D97706",
    orbitIndex: 2,
    startDeg: 144,
  },
  {
    id: 4,
    label: "Principal",
    color: "#059669",
    orbitIndex: 3,
    startDeg: 216,
  },
  {
    id: 5,
    label: "Parent",
    color: "#5B21B6",
    orbitIndex: 4,
    startDeg: 288,
  },
];

const benefits = [
  "AI-powered",
  "Multi-campus",
  "India-compliant",
  "Data-driven",
  "Multilingual",
  "Privacy-first",
  "Audit-ready",
];

export default function SaraswatiGlobe() {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const roleRefs = useRef([]);
  const animationRef = useRef({
    angles: roles.map((role) => (role.startDeg * Math.PI) / 180),
    lastTime: null,
  });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;

    if (!wrapper || !stage) return;

    let frameId;
    let resizeObserver;

    // Keep the original 900 x 600 geometry proportional
    // on desktop, tablet and mobile.
    const fitStage = () => {
      const rect = wrapper.getBoundingClientRect();

      const scale = Math.min(
        rect.width / STAGE_W,
        rect.height / STAGE_H
      );

      stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
    };

    const positionRoles = () => {
      roles.forEach((role, index) => {
        const element = roleRefs.current[index];
        const orbit = orbits[role.orbitIndex];

        if (!element || !orbit) return;

        const angle = animationRef.current.angles[index];
        const tilt = (orbit.angleDeg * Math.PI) / 180;

        // Exact parametric ellipse calculation from supplied HTML.
        const ex = orbit.rx * Math.cos(angle);
        const ey = orbit.ry * Math.sin(angle);

        const x =
          CX +
          ex * Math.cos(tilt) -
          ey * Math.sin(tilt);

        const y =
          CY +
          ex * Math.sin(tilt) +
          ey * Math.cos(tilt);

        element.style.transform = `
          translate3d(${x}px, ${y}px, 0)
          translate(-50%, -50%)
        `;
      });
    };

    const orbitSpeed = 0.25;

    const animate = (timestamp) => {
      const state = animationRef.current;

      if (state.lastTime === null) {
        state.lastTime = timestamp;
      }

      const delta = Math.min(
        0.05,
        (timestamp - state.lastTime) / 1000
      );

      state.lastTime = timestamp;

      roles.forEach((role, index) => {
        state.angles[index] += orbitSpeed * delta;
      });

      positionRoles();
      frameId = requestAnimationFrame(animate);
    };

    fitStage();
    positionRoles();

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(fitStage);
      resizeObserver.observe(wrapper);
    } else {
      window.addEventListener("resize", fitStage);
    }

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", fitStage);
    };
  }, []);

  return (
    <section
      id="platform-overview"
      className="saraswati-platform"
    >
      <div className="platform-layout">

        {/* LEFT: ORBITAL ECOSYSTEM */}

        <div className="feature-panel">
          <div
            className="orbit-viewport"
            ref={wrapperRef}
          >
            <div
              className="orbit-stage"
              ref={stageRef}
            >

              {/* SVG ORBIT RINGS */}

              <svg
                className="orbit-svg"
                viewBox="0 0 900 600"
                aria-hidden="true"
              >
                {orbits.map((orbit, index) => (
                  <ellipse
                    key={index}
                    cx={CX}
                    cy={CY}
                    rx={orbit.rx}
                    ry={orbit.ry}
                    fill="none"
                    stroke={orbit.stroke}
                    strokeOpacity={orbit.opacity}
                    strokeWidth={orbit.width}
                    strokeDasharray={orbit.dash || undefined}
                    transform={`rotate(${orbit.angleDeg} ${CX} ${CY})`}
                  />
                ))}
              </svg>

              {/* ORANGE GLOBE HALO */}

              <div className="orange-globe-halo" />

              {/* CENTRAL LOGO BADGE */}

              <div className="center-badge">
                <div className="badge-blue-band">
                  <div className="badge-inner">

                    {/* ORIGINAL CUSTOM SWAIS SVG WORDMARK */}

                    <div className="brand-text">
                      <svg
                        className="brand-swais-svg"
                        viewBox="0 0 180 42"
                        width="114"
                        height="27"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        role="img"
                        aria-label="SWAIS"
                      >
                        <defs>
                          <linearGradient
                            id="swaisLogoGradient"
                            x1="0"
                            y1="0"
                            x2="180"
                            y2="0"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop
                              offset="0%"
                              stopColor="#00D4FF"
                            />
                            <stop
                              offset="50%"
                              stopColor="#3B82F6"
                            />
                            <stop
                              offset="100%"
                              stopColor="#A855F7"
                            />
                          </linearGradient>
                        </defs>

                        <g fill="url(#swaisLogoGradient)">

                          {/* S */}

                          <path d="M28.2 12.6C25.8 10.6 22.4 9.5 18.8 9.5C13.8 9.5 10.8 11.7 10.8 14.5C10.8 17.5 14.1 18.5 19.6 19.4C26.4 20.5 31.8 22.4 31.8 28.4C31.8 34.4 26.3 38.2 18.6 38.2C12.8 38.2 7.8 36.2 4.6 33.1L8.9 27.6C11.5 30.1 15 31.6 18.9 31.6C22.9 31.6 24.9 29.8 24.9 27.8C24.9 25.1 21.8 24.2 16.5 23.3C9.6 22.1 4.1 20.1 4.1 14.1C4.1 8.4 9.4 3.8 18.5 3.8C23.8 3.8 28.4 5.2 31.6 7.8L28.2 12.6Z" />

                          {/* W */}

                          <path d="M36.5 4.8H43.9L50.4 27.2L57.5 4.8H63.8L70.9 27.2L77.4 4.8H84.8L74.3 37.2H67.6L60.6 15.8L53.6 37.2H46.9L36.5 4.8Z" />

                          {/* A: OPEN CHEVRON WITHOUT CROSSBAR */}

                          <path d="M101.5 4.8H109.1L123.8 37.2H116.2L105.3 12.2L94.4 37.2H86.8L101.5 4.8Z" />

                          {/* I: DIAGONAL CUT */}

                          <path d="M128.5 4.8H135.8V19.2L128.5 13.8V4.8Z" />

                          <path d="M128.5 18.6L135.8 24.0V37.2H128.5V18.6Z" />

                          {/* FINAL S */}

                          <path d="M167.2 12.6C164.8 10.6 161.4 9.5 157.8 9.5C152.8 9.5 149.8 11.7 149.8 14.5C149.8 17.5 153.1 18.5 158.6 19.4C165.4 20.5 170.8 22.4 170.8 28.4C170.8 34.4 165.3 38.2 157.6 38.2C151.8 38.2 146.8 36.2 143.6 33.1L147.9 27.6C150.5 30.1 154 31.6 157.9 31.6C161.9 31.6 163.9 29.8 163.9 27.8C163.9 25.1 160.8 24.2 155.5 23.3C148.6 22.1 143.1 20.1 143.1 14.1C143.1 8.4 148.4 3.8 157.5 3.8C162.8 3.8 167.4 5.2 170.6 7.8L167.2 12.6Z" />

                        </g>
                      </svg>

                      <span className="brand-saraswati">
                        SARASWATI
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ROLE BADGES */}

              <div className="pills-layer">
                {roles.map((role, index) => (
                  <div
                    key={role.id}
                    ref={(element) => {
                      roleRefs.current[index] = element;
                    }}
                    className="role-pill"
                  >
                    <span
                      className="pill-number"
                      style={{
                        backgroundColor: role.color,
                      }}
                    >
                      {role.id}
                    </span>

                    <span className="pill-label">
                      {role.label}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT: EXISTING CONTENT */}

        <div className="platform-description">
          <p className="description-eyebrow">
            — ONE PLATFORM · FIVE ROLES
          </p>

          <h2>
            Unified intelligence for{" "}
            <span>the whole campus.</span>
          </h2>

          <p className="description-paragraph">
            SWAIS SARASWATI brings a comprehensive,
            intelligence-driven framework that unites
            admins, teachers, students, principals,
            and parents into a single live data ecosystem.
          </p>

          <p className="description-paragraph">
            By connecting 12 core functional and AI
            capabilities—from an adaptive AI core and
            automated multi-standard grading to seamless
            multilingual translation and Indian soil
            compliance—it eliminates operational silos
            while providing deep, actionable insight
            across all five institutional roles.
          </p>

          <div className="benefit-list">
            {benefits.map((item) => (
              <span
                className="benefit-badge"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

      </div>

      <style jsx>{`

        .saraswati-platform {
          width: 100%;
          padding: 65px 5%;
          box-sizing: border-box;
          overflow: hidden;
          background: #FAF6EE;
          color: #231942;
        }

        .platform-layout {
          width: 100%;
          max-width: 1450px;
          margin: 0 auto;
          display: grid;
          grid-template-columns:
            minmax(0, 1.05fr)
            minmax(0, 0.95fr);
          align-items: center;
          gap: 55px;
        }

        /* ORBIT PANEL */

        .feature-panel {
          width: 100%;
          min-width: 0;
          padding: 22px 14px;
          box-sizing: border-box;
          border: 1px solid #E9DECD;
          border-radius: 24px;
          background:
            radial-gradient(
              circle at 50% 50%,
              rgba(228, 106, 46, 0.10),
              transparent 65%
            ),
            #FCF9F2;
        }

        /* RESPONSIVE VIEWPORT */

        .orbit-viewport {
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 2;
          overflow: hidden;
        }

        /* ORIGINAL LOGICAL STAGE */

        .orbit-stage {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 900px;
          height: 600px;
          transform-origin: center center;
        }

        .orbit-svg {
          position: absolute;
          inset: 0;
          width: 900px;
          height: 600px;
          overflow: visible;
          pointer-events: none;
          z-index: 2;
        }

        /* WARM ORANGE HALO */

        .orange-globe-halo {
          position: absolute;
          left: 450px;
          top: 300px;
          width: 248px;
          height: 248px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(228, 106, 46, 0.28) 0%,
            rgba(228, 106, 46, 0.16) 52%,
            rgba(216, 94, 36, 0.08) 74%,
            transparent 100%
          );
          border: 2px solid rgba(228, 106, 46, 0.42);
          box-shadow:
            0 0 40px rgba(228, 106, 46, 0.34),
            inset 0 0 26px rgba(216, 94, 36, 0.22);
          pointer-events: none;
          z-index: 5;
          animation: haloPulse 5s ease-in-out infinite;
        }

        @keyframes haloPulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.92;
          }

          50% {
            transform: translate(-50%, -50%) scale(1.045);
            opacity: 1;
          }
        }

        /* CENTRAL BADGE */

        .center-badge {
          position: absolute;
          left: 450px;
          top: 300px;
          width: 186px;
          height: 186px;
          padding: 10px;
          box-sizing: border-box;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: linear-gradient(
            145deg,
            #FFFFFF 0%,
            #D9DDE3 28%,
            #8C96A5 55%,
            #E8ECF1 78%,
            #A3ACB9 100%
          );
          box-shadow:
            0 14px 34px rgba(35, 25, 66, 0.20),
            0 0 28px rgba(228, 106, 46, 0.24),
            inset 0 2px 5px rgba(255, 255, 255, 0.95),
            inset 0 -3px 6px rgba(15, 23, 42, 0.28);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 15;
        }

        .badge-blue-band {
          width: 100%;
          height: 100%;
          padding: 13px;
          box-sizing: border-box;
          border-radius: 50%;
          background: linear-gradient(
            135deg,
            #00D4FF 0%,
            #3B82F6 50%,
            #A855F7 100%
          );
          box-shadow:
            inset 0 3px 8px rgba(59, 130, 246, 0.35),
            inset 0 -2px 6px rgba(168, 85, 247, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .badge-inner {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(
            circle at 35% 30%,
            #FFFFFF 0%,
            #FAF8FF 72%,
            #F3F0FF 100%
          );
          box-shadow:
            inset 0 2px 8px rgba(91, 33, 182, 0.10),
            0 1px 2px rgba(255, 255, 255, 0.90);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        /* ORIGINAL SVG BRAND */

        .brand-text {
          position: relative;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          text-align: center;
          user-select: none;
          line-height: 1.08;
          padding: 6px;
        }

        .brand-swais-svg {
          display: block;
          width: 114px;
          height: 27px;
          overflow: visible;
        }

        .brand-saraswati {
          display: block;
          margin-top: 4px;
          color: #5B21B6;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          line-height: 1.1;
        }

        /* ROLE PILLS */

        .pills-layer {
          position: absolute;
          inset: 0;
          width: 900px;
          height: 600px;
          z-index: 20;
          pointer-events: none;
        }

        .role-pill {
          position: absolute;
          top: 0;
          left: 0;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 6px 16px 6px 6px;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 1.5px solid rgba(35, 25, 66, 0.08);
          box-shadow:
            0 10px 24px rgba(35, 25, 66, 0.12),
            0 2px 6px rgba(228, 106, 46, 0.08);
          white-space: nowrap;
          user-select: none;
          will-change: transform;
        }

        .pill-number {
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: #FFFFFF;
          font-size: 14.5px;
          font-weight: 800;
          box-shadow: inset 0 -2px 4px rgba(0, 0, 0, 0.16);
        }

        .pill-label {
          color: #231942;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
        }

        /* RIGHT CONTENT */

        .platform-description {
          min-width: 0;
        }

        .description-eyebrow {
          margin: 0 0 22px;
          color: #A45E37;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 2px;
        }

        .platform-description h2 {
          margin: 0 0 28px;
          color: #19172E;
          font-size: clamp(32px, 3.4vw, 53px);
          font-weight: 750;
          line-height: 1.14;
          letter-spacing: -1.3px;
        }

        .platform-description h2 span {
          color: #E96B2B;
        }

        .description-paragraph {
          margin: 0 0 20px;
          color: #393642;
          font-size: 16px;
          line-height: 1.75;
        }

        .benefit-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 30px;
        }

        .benefit-badge {
          padding: 12px 19px;
          border: 1px solid #E5D7C5;
          border-radius: 40px;
          background: rgba(255, 255, 255, 0.42);
          color: #282334;
          font-size: 13px;
          white-space: nowrap;
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .platform-layout {
            gap: 30px;
          }

          .feature-panel {
            padding: 18px 10px;
          }

          .platform-description h2 {
            font-size: 36px;
          }

          .description-paragraph {
            font-size: 14px;
          }
        }

        /* MOBILE: GLOBE ABOVE CONTENT */

        @media (max-width: 760px) {
          .saraswati-platform {
            padding: 35px 12px;
          }

          .platform-layout {
            grid-template-columns: minmax(0, 1fr);
            gap: 38px;
          }

          .feature-panel {
            padding: 12px 6px;
            border-radius: 19px;
          }

          .orbit-viewport {
            aspect-ratio: 3 / 2;
          }

          .platform-description {
            padding: 0 5px;
          }

          .description-eyebrow {
            margin-bottom: 16px;
            font-size: 12px;
          }

          .platform-description h2 {
            margin-bottom: 20px;
            font-size: clamp(30px, 7vw, 39px);
            line-height: 1.16;
          }

          .description-paragraph {
            margin-bottom: 17px;
            font-size: 15px;
            line-height: 1.7;
          }

          .benefit-list {
            gap: 8px;
            margin-top: 22px;
          }

          .benefit-badge {
            padding: 10px 13px;
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .orange-globe-halo {
            animation: none;
          }
        }

      `}</style>
    </section>
  );
}
