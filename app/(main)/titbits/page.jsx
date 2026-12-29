
"use client";

const credentials = [
  {
    name: "Startup India",
    subtitle: "DPIIT Recognised Startup",
    description:
      "Recognised under the Startup India initiative, reflecting SWAIS's participation in India's startup and innovation ecosystem.",
    image: "/assets/startup-india-dpiit-badge.webp",
    accent: "#ff8a35",
  },
  {
    name: "Government e-Marketplace",
    subtitle: "GeM Registered Seller",
    description:
      "Registered on the Government e-Marketplace, enabling participation in eligible government procurement opportunities.",
    image: "/assets/gem-registered-seller-badge.webp",
    accent: "#39c5ff",
  },
  {
    name: "Udyam",
    subtitle: "MSME Registered Enterprise",
    description:
      "Udyam registration identifies SWAIS as a registered enterprise under India's MSME framework.",
    image: "/assets/udyam-logo.png",
    accent: "#36d6b0",
  },
  {
    name: "BHASKAR",
    subtitle: "Registered Startup Identity",
    description:
      "Registered startup identity through the BHASKAR platform, supporting visibility in India's startup ecosystem.",
    image: "/assets/bhaskar-logo.png",
    accent: "#a78bfa",
  },
  {
    name: "D-U-N-S",
    subtitle: "Business Identification Number",
    description:
      "A business identification reference used to support organisational identification and business verification.",
    image: "/assets/duns-logo.png",
    accent: "#f5b942",
  },
  {
    name: "GST",
    subtitle: "Registered Taxpayer",
    description:
      "GST registration reflects SWAIS's registration within India's Goods and Services Tax framework.",
    image: "/assets/gst-logo.png",
    accent: "#38bdf8",
  },
];

export default function TitbitsPage() {
  return (
    <>
      <style jsx global>{`
        .titbits-page {
          min-height: 100vh;
          color: #fff;
          background:
            radial-gradient(
              circle at 15% 10%,
              rgba(0, 224, 255, 0.09),
              transparent 30%
            ),
            radial-gradient(
              circle at 85% 25%,
              rgba(139, 92, 246, 0.10),
              transparent 30%
            ),
            #0a0a0f;
          padding-bottom: 80px;
          overflow: hidden;
        }

        /* HERO SECTION */

        .titbits-hero {
          position: relative;
          text-align: center;
          padding: 110px 20px 75px;
        }

        .titbits-eyebrow {
          display: inline-block;
          padding: 10px 22px;
          border: 1px solid rgba(0, 224, 255, 0.3);
          border-radius: 30px;
          color: #00e0ff;
          background: rgba(0, 224, 255, 0.07);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1.5px;
          margin-bottom: 25px;
        }

        .titbits-hero h1 {
          font-size: clamp(44px, 7vw, 72px);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 22px;
        }

        .titbits-gradient {
          background: linear-gradient(90deg, #00dfff, #9875ff);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .titbits-hero p {
          max-width: 780px;
          margin: auto;
          color: #cbd5e1;
          font-size: 18px;
          line-height: 1.8;
        }

        /* MAIN CONTAINER */

        .titbits-container {
          max-width: 1280px;
          padding: 0 28px;
          margin: auto;
        }

        /* INTRODUCTION */

        .titbits-intro {
          max-width: 1150px;
          margin: 0 auto 75px;
          padding: 42px 35px;
          border: 1px solid rgba(255, 255, 255, 0.10);
          background: rgba(255, 255, 255, 0.035);
          border-radius: 24px;
          text-align: center;
        }

        .titbits-intro h2 {
          font-size: clamp(25px, 3vw, 34px);
          margin-bottom: 18px;
        }

        .titbits-intro p {
          color: #cbd5e1;
          line-height: 1.9;
          font-size: 16px;
        }

        /* SECTION HEADING */

        .titbits-section-heading {
          text-align: center;
          margin-bottom: 55px;
        }

        .titbits-section-heading h2 {
          font-size: 40px;
          margin-bottom: 14px;
        }

        .titbits-section-heading p {
          color: #94a3b8;
          font-size: 16px;
        }

        /* CREDENTIAL GRID */

        .titbits-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          column-gap: 35px;
          row-gap: 65px;
        }

        /* CREDENTIAL ITEM */

        .titbits-card {
          position: relative;
          padding: 18px 20px 30px;
          min-height: 400px;
          text-align: center;
          background: transparent;
          border: none;
          border-radius: 0;
          transition: transform 0.35s ease;
        }

        .titbits-card:hover {
          transform: translateY(-7px);
        }

        .titbits-card::before {
          content: "";
          position: absolute;
          width: 180px;
          height: 180px;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 50%;
          background: var(--accent);
          opacity: 0.10;
          filter: blur(65px);
          pointer-events: none;
          transition: opacity 0.35s ease;
        }

        .titbits-card:hover::before {
          opacity: 0.22;
        }

        /* LARGE LOGO AREA */

        .titbits-logo {
          height: 225px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          margin: 0 auto 22px;
          padding: 8px;
          background: transparent;
          border: none;
        }

        .titbits-logo img {
          position: relative;
          z-index: 1;
          display: block;
          max-width: 245px;
          max-height: 195px;
          width: auto;
          height: auto;
          object-fit: contain;
          transition: transform 0.35s ease;
        }

        .titbits-card:hover .titbits-logo img {
          transform: scale(1.08);
        }

        /* CREDENTIAL DETAILS */

        .titbits-card h3 {
          font-size: 23px;
          line-height: 1.4;
          font-weight: 700;
          margin: 0 0 10px;
          color: #ffffff;
        }

        .titbits-card h4 {
          font-size: 15px;
          color: var(--accent);
          margin-bottom: 15px;
          font-weight: 600;
        }

        .titbits-card p {
          max-width: 350px;
          margin: 0 auto;
          color: #b8c5d5;
          font-size: 14px;
          line-height: 1.9;
        }

        .titbits-card::after {
          content: "";
          display: block;
          width: 42px;
          height: 2px;
          margin: 22px auto 0;
          border-radius: 5px;
          background: linear-gradient(
            90deg,
            var(--accent),
            rgba(255, 255, 255, 0.4)
          );
          transition: width 0.3s ease;
        }

        .titbits-card:hover::after {
          width: 85px;
        }

        /* FOOTER */

        .titbits-footer {
          max-width: 1000px;
          margin: 85px auto 0;
          padding: 55px 30px;
          text-align: center;
          border-radius: 28px;
          background: linear-gradient(
            135deg,
            rgba(0, 224, 255, 0.08),
            rgba(139, 92, 246, 0.10)
          );
          border: 1px solid rgba(255, 255, 255, 0.10);
        }

        .titbits-footer h2 {
          font-size: 34px;
          line-height: 1.4;
          margin-bottom: 18px;
        }

        .titbits-footer p {
          color: #cbd5e1;
          line-height: 1.9;
        }

        /* TABLET */

        @media (max-width: 950px) {
          .titbits-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: 20px;
            row-gap: 45px;
          }

          .titbits-logo {
            height: 205px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .titbits-hero {
            padding: 75px 20px 45px;
          }

          .titbits-hero p {
            font-size: 15px;
          }

          .titbits-grid {
            grid-template-columns: 1fr;
            row-gap: 30px;
          }

          .titbits-container {
            padding: 0 18px;
          }

          .titbits-intro {
            padding: 28px 20px;
            margin-bottom: 55px;
          }

          .titbits-section-heading h2 {
            font-size: 31px;
          }

          .titbits-card {
            min-height: auto;
            padding: 20px 15px 30px;
          }

          .titbits-logo {
            height: 195px;
          }

          .titbits-logo img {
            max-width: 230px;
            max-height: 165px;
          }

          .titbits-card h3 {
            font-size: 21px;
          }

          .titbits-footer {
            margin: 60px 18px 0;
            padding: 38px 22px;
          }

          .titbits-footer h2 {
            font-size: 28px;
          }
        }
      `}</style>

      <main className="titbits-page">

        {/* HERO */}

        <section className="titbits-hero">
          <div className="titbits-eyebrow">
            SWAIS · ORGANISATIONAL HIGHLIGHTS
          </div>

          <h1>
            Interesting{" "}
            <span className="titbits-gradient">Titbits</span>
          </h1>

          <p>
            Discover the registrations, recognitions and business
            credentials that reflect SWAIS's commitment to trust,
            transparency and responsible innovation.
          </p>
        </section>

        <div className="titbits-container">

          {/* INTRODUCTION */}

          <section className="titbits-intro">
            <h2>
              SWAIS – Recognised, Registered &amp;{" "}
              <span className="titbits-gradient">
                Government-Enabled
              </span>
            </h2>

            <p>
              Saraf Worldsphere AI Services Private Limited (SWAIS)
              is committed to building trusted, technology-driven
              solutions for businesses, institutions and
              government-facing initiatives. Our organisational
              credentials and registrations reflect our commitment
              to transparency, regulatory compliance and participation
              in India's growing digital and entrepreneurial ecosystem.
            </p>
          </section>

          {/* CREDENTIALS */}

          <section>
            <div className="titbits-section-heading">
              <h2>Our Credentials</h2>

              <p>
                Registrations and business credentials supporting
                our organisational journey.
              </p>
            </div>

            <div className="titbits-grid">
              {credentials.map((item) => (
                <article
                  className="titbits-card"
                  key={item.name}
                  style={{ "--accent": item.accent }}
                >
                  <div className="titbits-logo">
                    <img
                      src={item.image}
                      alt={`${item.name} logo`}
                      loading="lazy"
                    />
                  </div>

                  <h3>{item.name}</h3>

                  <h4>{item.subtitle}</h4>

                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* FOOTER */}

          <section className="titbits-footer">
            <h2>
              Technology with Purpose.
              <br />

              <span className="titbits-gradient">
                Intelligence in Action.
              </span>
            </h2>

            <p>
              These credentials strengthen our ability to participate
              in business opportunities, institutional partnerships,
              government procurement and India's expanding innovation
              ecosystem.
            </p>
          </section>

        </div>
      </main>
    </>
  );
}
