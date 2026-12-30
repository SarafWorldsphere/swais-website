
"use client";

import { useEffect, useRef, useState } from "react";

const roles = [
  { name: "Admin", number: "1", color: "#D91B70", w: 48, h: 48, angle: 85, tilt: -12 },
  { name: "Teacher", number: "2", color: "#2864D9", w: 56, h: 56, angle: 190, tilt: -12 },
  { name: "Student", number: "3", color: "#D77A08", w: 64, h: 64, angle: 230, tilt: -12 },
  { name: "Principal", number: "4", color: "#07966F", w: 72, h: 72, angle: 310, tilt: 9 },
  { name: "Parent", number: "5", color: "#6529B8", w: 80, h: 80, angle: 5, tilt: 9 },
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
  const [speed, setSpeed] = useState("normal");
  const [paused, setPaused] = useState(false);

  const stageRef = useRef(null);
  const badgeRefs = useRef([]);
  const speedRef = useRef("normal");

  const angles = useRef(
    roles.map(role => role.angle * Math.PI / 180)
  );

  speedRef.current = speed;

  useEffect(() => {
    if (paused) return;

    let frame;
    let last = 0;

    const multipliers = {
      slow: 1.7,
      normal: 1,
      fast: 0.55,
    };

    const duration = 58;

    const animate = (now) => {
      const stage = stageRef.current;

      if (stage) {
        const dt = last
          ? Math.min(now - last, 50)
          : 0;

        last = now;

        const rate = multipliers[speedRef.current];

        roles.forEach((role, i) => {
          const badge = badgeRefs.current[i];

          if (!badge) return;

          // Every role follows its own orbit.
          // All roles have the same angular speed.
          angles.current[i] +=
            (dt / (duration * rate * 1000)) *
            Math.PI * 2;

          const angle = angles.current[i];
          const tilt = role.tilt * Math.PI / 180;

          // Exact dimensions of the corresponding orbit.
          const rx = stage.clientWidth * role.w / 200;
          const ry = stage.clientHeight * role.h / 200;

          const x = rx * Math.cos(angle);
          const y = ry * Math.sin(angle);

          // Rotate the elliptical path.
          const rotatedX =
            x * Math.cos(tilt) -
            y * Math.sin(tilt);

          const rotatedY =
            x * Math.sin(tilt) +
            y * Math.cos(tilt);

          badge.style.transform =
            `translate3d(
              calc(-50% + ${rotatedX}px),
              calc(-50% + ${rotatedY}px),
              0
            )`;
        });
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [paused]);

  return (
    <section
      id="platform-overview"
      className="saraswati-platform"
    >
      <div className="platform-layout">

        {/* LEFT PANEL */}

        <div className="feature-panel">

          <div className="feature-heading">
            <p className="eyebrow">
              ONE PLATFORM · FIVE ROLES
            </p>

            <h3>Functional & AI Features</h3>

            <p className="subheading">
              Mapped to your live campus data flow.
            </p>
          </div>

          {/* ORBIT SYSTEM */}

          <div
            className="orbit-stage"
            ref={stageRef}
          >

            {/* FIVE SEPARATE OVAL RINGS */}

            {roles.map((role, i) => (
              <div
                key={role.name}
                className={`orbit-line orbit-${i}`}
                style={{
                  width: `${role.w}%`,
                  height: `${role.h}%`,
                  "--tilt": `${role.tilt}deg`,
                }}
              />
            ))}

            {/* BACKGROUND GLOW */}

            <div className="globe-glow" />

            {/* PULSING CIRCLE */}

            <div className="globe-pulse-ring" />

            {/* ONE ROLE ON ONE RING */}

            {roles.map((role, i) => (
              <div
                key={role.name}
                ref={el => {
                  badgeRefs.current[i] = el;
                }}
                className="role-position"
                style={{
                  zIndex: 6 + i,
                }}
              >
                <div className="role-badge">

                  <span
                    className="role-number"
                    style={{
                      backgroundColor: role.color,
                    }}
                  >
                    {role.number}
                  </span>

                  <span className="role-name">
                    {role.name}
                  </span>

                </div>
              </div>
            ))}

            {/* CENTER SWAIS LOGO */}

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

          {/* SPEED CONTROLS */}

          <div className="animation-controls">

            <span
              className={`status-dot ${
                paused ? "paused" : ""
              }`}
            />

            <button
              type="button"
              className="control-button pause-button"
              onClick={() => setPaused(p => !p)}
            >
              {paused ? "Play" : "Pause"}
            </button>

            {["slow", "normal", "fast"].map(item => (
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

        {/* RIGHT DESCRIPTION */}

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
            {benefits.map(item => (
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
          background: #faf6ee;
          overflow: hidden;
          scroll-margin-top: 100px;
        }

        .platform-layout {
          max-width: 1450px;
          margin: auto;
          display: grid;
          grid-template-columns: .95fr 1.05fr;
          align-items: center;
          gap: 65px;
        }

        /* LEFT PANEL */

        .feature-panel {
          min-width: 0;
          padding: 28px 25px;
          border: 1px solid #e9decd;
          border-radius: 25px;
          background: rgba(255,255,255,.32);
        }

        .feature-heading {
          text-align: center;
        }

        .eyebrow {
          font-size: 12px;
          letter-spacing: 1.6px;
          color: #a66b42;
        }

        .feature-heading h3 {
          margin: 12px 0;
          font-size: clamp(21px,2.1vw,29px);
          color: #19172e;
          font-weight: 700;
        }

        .subheading {
          font-size: 13px;
          color: #716a72;
        }

        /* OVAL ORBIT STAGE */

        .orbit-stage {
          position: relative;
          width: 100%;
          max-width: 580px;
          aspect-ratio: 1.3 / 1;
          margin: 35px auto 25px;
          isolation: isolate;
        }

        /* EACH RING HAS ITS OWN SIZE AND ANGLE */

        .orbit-line {
          position: absolute;
          left: 50%;
          top: 50%;
          transform:
            translate(-50%,-50%)
            rotate(var(--tilt));

          border-radius: 50%;
          box-sizing: border-box;
          pointer-events: none;
          z-index: 1;
        }

        /* THREE SOLID ORBITS */

        .orbit-0,
        .orbit-1,
        .orbit-2 {
          border: 1.8px solid rgba(224,105,48,.85);
        }

        /* TWO DIFFERENT-ANGLE DASHED ORBITS */

        .orbit-3,
        .orbit-4 {
          border: 2px dashed rgba(174,91,48,.95);
        }

        /* GLOBE BACKGROUND GLOW */

        .globe-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 39%;
          aspect-ratio: 1;
          transform: translate(-50%,-50%);
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(232,115,54,.20),
            rgba(232,115,54,.08) 50%,
            transparent 75%
          );
          pointer-events: none;
          z-index: 2;
        }

        /* CENTER PULSE */

        .globe-pulse-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 30%;
          aspect-ratio: 1;
          transform: translate(-50%,-50%);
          border: 1.5px solid rgba(31,96,174,.5);
          border-radius: 50%;
          animation: globePulse 3s ease-in-out infinite;
          pointer-events: none;
          z-index: 3;
        }

        @keyframes globePulse {
          0%,100% {
            transform: translate(-50%,-50%) scale(1);
            opacity: .8;
          }

          50% {
            transform: translate(-50%,-50%) scale(1.12);
            opacity: .3;
          }
        }

        /* ROLE BADGES */

        .role-position {
          position: absolute;
          left: 50%;
          top: 50%;
          width: max-content;
          pointer-events: none;
          will-change: transform;
        }

        .role-badge {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 5px 13px 5px 5px;
          background: #fff;
          border: 1px solid #eee8df;
          border-radius: 40px;
          box-shadow: 0 5px 15px rgba(35,25,20,.13);
          white-space: nowrap;
        }

        .role-number {
          width: 32px;
          height: 32px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 50%;
          color: white;
          font-size: 15px;
          font-weight: 700;
        }

        .role-name {
          font-size: 14px;
          font-weight: 650;
          color: #211d39;
        }

        /* SWAIS CENTRAL LOGO */

        .globe-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%,-50%);
          width: 27%;
          aspect-ratio: 1;
          border-radius: 50%;
          border: 8px solid #1255b7;
          background: linear-gradient(
            145deg,
            #fff 10%,
            #e9f3ff 55%,
            #d7e9ff
          );
          box-shadow:
            0 0 0 4px rgba(255,255,255,.85),
            0 8px 24px rgba(10,61,132,.23),
            inset 0 0 15px rgba(20,75,150,.09);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 12;
        }

        .globe-inner {
          width: 100%;
          height: 100%;
          border: 1px solid #b8d1ec;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          background: radial-gradient(
            circle at 40% 30%,
            #fff,
            #f2f8ff 75%
          );
        }

        .globe-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #073d8c;
          font-size: clamp(15px,2.4vw,29px);
          font-weight: 900;
          letter-spacing: 1px;
          line-height: 1.1;
          white-space: nowrap;
        }

        /* DIAGONAL I LOGO DETAIL */

        .logo-i {
          display: inline-block;
          width: .16em;
          height: .76em;
          margin: 0 .035em;
          background: linear-gradient(
            145deg,
            #073d8c 0 42%,
            transparent 42% 57%,
            #073d8c 57% 100%
          );
        }

        .globe-subtitle {
          color: #073d8c;
          font-size: clamp(7px,.85vw,11px);
          font-weight: 800;
          letter-spacing: 1.1px;
          margin-top: 4px;
          white-space: nowrap;
        }

        /* CONTROLS */

        .animation-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          width: fit-content;
          max-width: 100%;
          margin: 15px auto 28px;
          padding: 7px 10px;
          border-radius: 50px;
          background: white;
          box-shadow: 0 4px 14px rgba(30,20,10,.1);
        }

        .status-dot {
          width: 9px;
          height: 9px;
          margin: 0 5px;
          border-radius: 50%;
          background: #079d78;
          flex-shrink: 0;
        }

        .status-dot.paused {
          background: #e96b2b;
        }

        .control-button {
          border: 0;
          border-radius: 30px;
          padding: 10px 14px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }

        .pause-button {
          background: #21163f;
          color: white;
        }

        .speed-button {
          background: #f4f1eb;
          color: #25213b;
        }

        .speed-button.active {
          background: #e96b2b;
          color: white;
        }

        /* RIGHT DESCRIPTION */

        .platform-description {
          min-width: 0;
        }

        .description-eyebrow {
          color: #a45e37;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          margin-bottom: 22px;
        }

        .platform-description h2 {
          color: #19172e;
          font-size: clamp(32px,3.4vw,53px);
          font-weight: 750;
          line-height: 1.14;
          letter-spacing: -1.3px;
          margin-bottom: 28px;
        }

        .platform-description h2 span {
          color: #e96b2b;
        }

        .description-paragraph {
          color: #393642;
          font-size: 16px;
          line-height: 1.75;
          margin-bottom: 20px;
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
          background: rgba(255,255,255,.42);
          color: #282334;
          font-size: 13px;
          white-space: nowrap;
        }

        /* TABLET */

        @media(max-width:1050px) {
          .platform-layout {
            gap: 35px;
          }

          .feature-panel {
            padding: 22px 15px;
          }

          .platform-description h2 {
            font-size: 36px;
          }

          .description-paragraph {
            font-size: 14px;
          }
        }

        /* MOBILE */

        @media(max-width:760px) {

          .saraswati-platform {
            padding: 35px 12px;
          }

          .platform-layout {
            grid-template-columns: 1fr;
            gap: 38px;
          }

          .feature-panel {
            width: 100%;
            box-sizing: border-box;
            padding: 22px 10px;
            border-radius: 19px;
          }

          .feature-heading h3 {
            font-size: 23px;
          }

          .orbit-stage {
            width: 100%;
            max-width: 430px;
            aspect-ratio: 1.25 / 1;
            margin: 38px auto 28px;
          }

          .globe-center {
            width: 27%;
            border-width: 6px;
          }

          .globe-pulse-ring {
            width: 30%;
          }

          .role-badge {
            gap: 5px;
            padding: 4px 9px 4px 4px;
          }

          .role-number {
            width: 27px;
            height: 27px;
            font-size: 12px;
          }

          .role-name {
            font-size: 11px;
          }

          .animation-controls {
            gap: 4px;
            padding: 6px;
            margin: 12px auto 20px;
          }

          .control-button {
            font-size: 11px;
            padding: 9px 10px;
          }

          .platform-description {
            padding: 0 5px;
          }

          .platform-description h2 {
            font-size: 35px;
          }

          .description-paragraph {
            font-size: 15px;
            line-height: 1.7;
          }

          .benefit-list {
            gap: 8px;
          }

          .benefit-badge {
            padding: 10px 13px;
            font-size: 12px;
          }
        }

        /* SMALL MOBILE */

        @media(max-width:380px) {

          .feature-panel {
            padding-left: 7px;
            padding-right: 7px;
          }

          .orbit-stage {
            width: 100%;
            aspect-ratio: 1.25 / 1;
          }

          .role-badge {
            gap: 4px;
            padding: 3px 7px 3px 3px;
          }

          .role-number {
            width: 24px;
            height: 24px;
            font-size: 11px;
          }

          .role-name {
            font-size: 10px;
          }

          .globe-center {
            width: 28%;
            border-width: 5px;
          }

          .globe-logo {
            font-size: 14px;
            letter-spacing: .5px;
          }

          .globe-subtitle {
            font-size: 7px;
            letter-spacing: .7px;
          }

          .control-button {
            padding: 8px;
            font-size: 10px;
          }

          .animation-controls {
            gap: 3px;
          }
        }

        @media(prefers-reduced-motion:reduce) {
          .globe-pulse-ring {
            animation: none;
          }
        }

      `}</style>
    </section>
  );
}
