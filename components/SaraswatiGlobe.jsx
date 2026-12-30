
"use client";

import { useEffect, useRef, useState } from "react";

const roles = [
  { name: "Admin", number: "1", color: "#D91B70" },
  { name: "Teacher", number: "2", color: "#2864D9" },
  { name: "Student", number: "3", color: "#D77A08" },
  { name: "Principal", number: "4", color: "#07966F" },
  { name: "Parent", number: "5", color: "#6529B8" },
];

const orbits = [
  { width: 42, height: 44, tilt: -12, type: "solid" },
  { width: 55, height: 53, tilt: -12, type: "solid" },
  { width: 68, height: 62, tilt: -12, type: "solid" },
  { width: 81, height: 71, tilt: 9, type: "dashed" },
  { width: 94, height: 80, tilt: 9, type: "dashed" },
];

const initialAngles = [-90, -18, 54, 126, 198];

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
  const [speed, setSpeed] = useState("normal");
  const [paused, setPaused] = useState(false);

  const stageRef = useRef(null);
  const badgeRefs = useRef([]);

  const anglesRef = useRef(
    initialAngles.map((angle) => (angle * Math.PI) / 180)
  );

  const speedRef = useRef(speed);
  speedRef.current = speed;

  useEffect(() => {
    if (paused) return;

    let frameId;
    let previousTime = 0;

    const speedMultipliers = {
      slow: 1.8,
      normal: 1,
      fast: 0.55,
    };

    const duration = 58;

    const animate = (time) => {
      const stage = stageRef.current;

      if (stage) {
        const delta = previousTime
          ? Math.min(time - previousTime, 50)
          : 0;

        previousTime = time;

        const multiplier = speedMultipliers[speedRef.current];

        roles.forEach((role, index) => {
          const badge = badgeRefs.current[index];
          const orbit = orbits[index];

          if (!badge || !orbit) return;

          anglesRef.current[index] +=
            (delta / (duration * multiplier * 1000)) *
            Math.PI *
            2;

          const angle = anglesRef.current[index];
          const tilt = (orbit.tilt * Math.PI) / 180;

          const radiusX = (stage.clientWidth * orbit.width) / 200;
          const radiusY = (stage.clientHeight * orbit.height) / 200;

          const x = radiusX * Math.cos(angle);
          const y = radiusY * Math.sin(angle);

          const rotatedX =
            x * Math.cos(tilt) - y * Math.sin(tilt);

          const rotatedY =
            x * Math.sin(tilt) + y * Math.cos(tilt);

          badge.style.transform = `
            translate3d(
              calc(-50% + ${rotatedX}px),
              calc(-50% + ${rotatedY}px),
              0
            )
          `;
        });
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [paused]);

  return (
    <section
      id="platform-overview"
      className="saraswati-platform"
    >
      <div className="platform-layout">

        {/* LEFT: ORBIT ANIMATION */}

        <div className="feature-panel">
          <div className="orbit-stage" ref={stageRef}>

            {/* FIVE ELLIPTICAL ORBITS */}

            {orbits.map((orbit, index) => (
              <div
                key={index}
                className={`orbit-line orbit-${index + 1} ${orbit.type}`}
                style={{
                  width: `${orbit.width}%`,
                  height: `${orbit.height}%`,
                  "--orbit-tilt": `${orbit.tilt}deg`,
                }}
              />
            ))}

            {/* BACKGROUND GLOW */}

            <div className="globe-glow" />

            {/* PULSING CIRCLE */}

            <div className="globe-pulse-ring" />

            {/* ROLE BADGES - ALWAYS ABOVE THE CENTER GLOBE */}

            {roles.map((role, index) => (
              <div
                key={role.name}
                ref={(element) => {
                  badgeRefs.current[index] = element;
                }}
                className="role-position"
                style={{
                  zIndex: 30 + index,
                }}
              >
                <div className="role-badge">
                  <span
                    className="role-number"
                    style={{ backgroundColor: role.color }}
                  >
                    {role.number}
                  </span>

                  <span className="role-name">
                    {role.name}
                  </span>
                </div>
              </div>
            ))}

            {/* CENTRAL SWAIS LOGO */}

            <div className="globe-center">
              <div className="globe-inner">

                <div className="globe-logo">
                  SWA<span className="logo-i" />S
                </div>

                <div className="globe-subtitle">
                  SARASWATI
                </div>

              </div>
            </div>
          </div>

          {/* ANIMATION CONTROLS */}

          <div className="animation-controls">
            <span
              className={`status-dot ${paused ? "paused" : ""}`}
            />

            <button
              type="button"
              className="control-button pause-button"
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "Play" : "Pause"}
            </button>

            {["slow", "normal", "fast"].map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={speed === item}
                className={`control-button speed-button ${
                  speed === item ? "active" : ""
                }`}
                onClick={() => setSpeed(item)}
              >
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: PLATFORM DESCRIPTION */}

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
              <span className="benefit-badge" key={item}>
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
          background: #faf6ee;
          overflow: hidden;
          scroll-margin-top: 100px;
        }

        /* TWO-COLUMN DESKTOP LAYOUT */

        .platform-layout {
          width: 100%;
          max-width: 1450px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 65px;
        }

        /* LEFT ORBIT PANEL */

        .feature-panel {
          min-width: 0;
          width: 100%;
          padding: 28px 20px 18px;
          box-sizing: border-box;
          border: 1px solid #e9decd;
          border-radius: 25px;
          background: rgba(255, 255, 255, 0.32);
        }

        .orbit-stage {
          position: relative;
          width: 100%;
          max-width: 650px;
          aspect-ratio: 1.55 / 1;
          margin: 0 auto;
          isolation: isolate;
        }

        /* ELLIPTICAL ORBIT RINGS */

        .orbit-line {
          position: absolute;
          top: 50%;
          left: 50%;
          box-sizing: border-box;
          border-radius: 50%;
          transform:
            translate(-50%, -50%)
            rotate(var(--orbit-tilt));
          pointer-events: none;
          z-index: 1;
        }

        .orbit-line.solid {
          border: 1.8px solid rgba(224, 105, 48, 0.78);
        }

        .orbit-line.dashed {
          border: 2px dashed rgba(195, 111, 71, 0.75);
        }

        .orbit-1 {
          border-color: rgba(224, 105, 48, 0.42) !important;
        }

        .orbit-2 {
          border-color: rgba(224, 105, 48, 0.65) !important;
        }

        .orbit-3 {
          border-color: rgba(224, 105, 48, 0.85) !important;
        }

        /* GLOW */

        .globe-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 34%;
          aspect-ratio: 1;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(232, 115, 54, 0.20),
            rgba(232, 115, 54, 0.08) 50%,
            transparent 75%
          );
          pointer-events: none;
          z-index: 2;
        }

        /* PULSING CIRCLE */

        .globe-pulse-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 26%;
          aspect-ratio: 1;
          transform: translate(-50%, -50%);
          border: 1.5px solid rgba(31, 96, 174, 0.4);
          border-radius: 50%;
          animation: globePulse 3s ease-in-out infinite;
          pointer-events: none;
          z-index: 3;
        }

        @keyframes globePulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.8;
          }

          50% {
            transform: translate(-50%, -50%) scale(1.12);
            opacity: 0.3;
          }
        }

        /* ROLE BADGES */

        .role-position {
          position: absolute;
          top: 50%;
          left: 50%;
          width: max-content;
          pointer-events: none;
          will-change: transform;
        }

        .role-badge {
          display: flex;
          align-items: center;
          gap: 9px;
          min-height: 42px;
          padding: 5px 14px 5px 5px;
          box-sizing: border-box;
          border: 1px solid #eee8df;
          border-radius: 40px;
          background: #fff;
          box-shadow: 0 5px 15px rgba(35, 25, 20, 0.13);
          white-space: nowrap;
        }

        .role-number {
          width: 32px;
          height: 32px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 50%;
          color: #fff;
          font-size: 15px;
          font-weight: 700;
        }

        .role-name {
          color: #211d39;
          font-size: 14px;
          font-weight: 650;
        }

        /* SMALLER CENTRAL GLOBE */

        .globe-center {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 22%;
          aspect-ratio: 1;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          border: 7px solid #1255b7;
          border-radius: 50%;
          background: #fff;
          box-shadow:
            0 0 0 4px rgba(255, 255, 255, 0.85),
            0 8px 24px rgba(10, 61, 132, 0.23),
            inset 0 0 15px rgba(20, 75, 150, 0.09);
          z-index: 12;
        }

        .globe-inner {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          box-sizing: border-box;
          overflow: hidden;
          border-radius: 50%;
          background: radial-gradient(
            circle at 40% 30%,
            #fff,
            #f2f8ff 75%
          );
        }

        /* SWAIS TEXT LOGO */

        .globe-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #073d8c;
          font-size: clamp(15px, 2.1vw, 26px);
          font-weight: 900;
          letter-spacing: 0.7px;
          line-height: 1.1;
          white-space: nowrap;
        }

        /* DIAGONALLY CUT STYLIZED I */

        .logo-i {
          display: inline-block;
          width: 0.17em;
          height: 0.78em;
          margin: 0 0.035em;
          
          background: linear-gradient(
          35deg,
          #073d8c 0 55%,
          transparent 55% 68%,
          #073d8c 68% 100%
        );
          flex-shrink: 0;
        }

        .globe-subtitle {
          margin-top: 3px;
          color: #073d8c;
          font-size: clamp(7px, 0.8vw, 10px);
          font-weight: 800;
          letter-spacing: 1px;
          white-space: nowrap;
        }

        /* CONTROLS */

        .animation-controls {
          position: relative;
          z-index: 40;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          width: fit-content;
          max-width: 100%;
          margin: 18px auto 5px;
          padding: 7px 10px;
          box-sizing: border-box;
          border-radius: 50px;
          background: #fff;
          box-shadow: 0 4px 14px rgba(30, 20, 10, 0.1);
        }

        .status-dot {
          width: 9px;
          height: 9px;
          margin: 0 5px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #079d78;
        }

        .status-dot.paused {
          background: #e96b2b;
        }

        .control-button {
          border: 0;
          border-radius: 30px;
          padding: 10px 14px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }

        .pause-button {
          color: #fff;
          background: #21163f;
        }

        .speed-button {
          color: #25213b;
          background: #f4f1eb;
        }

        .speed-button.active {
          color: #fff;
          background: #e96b2b;
        }

        /* RIGHT DESCRIPTION */

        .platform-description {
          min-width: 0;
        }

        .description-eyebrow {
          margin: 0 0 22px;
          color: #a45e37;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 2px;
        }

        .platform-description h2 {
          margin: 0 0 28px;
          color: #19172e;
          font-size: clamp(32px, 3.4vw, 53px);
          font-weight: 750;
          line-height: 1.14;
          letter-spacing: -1.3px;
        }

        .platform-description h2 span {
          color: #e96b2b;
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
          border: 1px solid #e5d7c5;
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
            padding: 22px 12px;
          }

          .platform-description h2 {
            font-size: 36px;
          }

          .description-paragraph {
            font-size: 14px;
          }

          .role-badge {
            gap: 6px;
            min-height: 37px;
            padding: 4px 10px 4px 4px;
          }

          .role-number {
            width: 28px;
            height: 28px;
            font-size: 13px;
          }

          .role-name {
            font-size: 12px;
          }
        }

        /* MOBILE */

        @media (max-width: 760px) {
          .saraswati-platform {
            padding: 35px 12px;
          }

          .platform-layout {
            grid-template-columns: 1fr;
            gap: 38px;
          }

          .feature-panel {
            width: 100%;
            padding: 22px 8px 16px;
            border-radius: 19px;
          }

          .orbit-stage {
            width: 100%;
            max-width: 520px;
            aspect-ratio: 1.5 / 1;
          }

          .globe-center {
            width: 22%;
            border-width: 5px;
          }

          .globe-pulse-ring {
            width: 26%;
          }

          .globe-logo {
            font-size: clamp(14px, 4vw, 21px);
          }

          .globe-subtitle {
            font-size: 7px;
            letter-spacing: 0.8px;
          }

          .role-badge {
            gap: 5px;
            min-height: 32px;
            padding: 3px 9px 3px 3px;
          }

          .role-number {
            width: 24px;
            height: 24px;
            font-size: 11px;
          }

          .role-name {
            font-size: 10px;
          }

          .animation-controls {
            gap: 4px;
            margin: 12px auto 4px;
            padding: 6px;
          }

          .control-button {
            padding: 9px 10px;
            font-size: 11px;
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

        /* SMALL MOBILE */

        @media (max-width: 380px) {
          .saraswati-platform {
            padding: 28px 8px;
          }

          .feature-panel {
            padding-left: 5px;
            padding-right: 5px;
          }

          .orbit-stage {
            width: 100%;
            aspect-ratio: 1.5 / 1;
          }

          .globe-center {
            width: 22%;
            border-width: 4px;
          }

          .globe-logo {
            font-size: 14px;
            letter-spacing: 0.3px;
          }

          .globe-subtitle {
            font-size: 6px;
          }

          .role-badge {
            gap: 3px;
            min-height: 28px;
            padding: 2px 6px 2px 2px;
          }

          .role-number {
            width: 21px;
            height: 21px;
            font-size: 10px;
          }

          .role-name {
            font-size: 9px;
          }

          .animation-controls {
            gap: 3px;
          }

          .control-button {
            padding: 8px;
            font-size: 10px;
          }

          .status-dot {
            width: 7px;
            height: 7px;
            margin: 0 3px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .globe-pulse-ring {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
