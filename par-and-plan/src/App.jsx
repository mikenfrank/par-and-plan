import { useState, useEffect, useRef } from "react";

const NAV_ITEMS = ["Services", "The Blueprint", "Equipment Guides", "Consultation"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── Subtle grid SVG pattern ─── */
const GridBg = () => (
  <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.04, pointerEvents: "none" }}>
    <defs>
      <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#fff" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
);

/* ─── Topographic line accent ─── */
const TopoAccent = ({ style }) => (
  <svg viewBox="0 0 400 120" fill="none" style={{ position: "absolute", opacity: 0.06, pointerEvents: "none", ...style }}>
    {[0, 15, 30, 45, 60].map((y, i) => (
      <path key={i} d={`M0 ${60 + y * 0.5} Q100 ${20 + i * 12} 200 ${55 + y * 0.4} T400 ${40 + i * 10}`} stroke="#4ade80" strokeWidth="1" />
    ))}
  </svg>
);

/* ─── Nav ─── */
function Nav({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(10,15,12,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(74,222,128,0.1)" : "1px solid transparent",
        transition: "all 0.4s ease",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
            background: "linear-gradient(135deg, #166534, #22c55e)", fontSize: 18, fontWeight: 800, color: "#fff",
            fontFamily: "'Playfair Display', Georgia, serif",
          }}>P</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 17, color: "#fff", lineHeight: 1.1, letterSpacing: "-0.02em" }}>Par & Plan</div>
            <div style={{ fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(74,222,128,0.7)", fontWeight: 600 }}>The Garage Pro</div>
          </div>
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="nav-desktop">
          {NAV_ITEMS.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              style={{
                color: activeSection === item ? "#4ade80" : "rgba(255,255,255,0.65)",
                fontSize: 13, fontWeight: 500, textDecoration: "none", letterSpacing: "0.04em", textTransform: "uppercase",
                transition: "color 0.3s", fontFamily: "'DM Sans', sans-serif",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#4ade80")}
              onMouseLeave={(e) => (e.target.style.color = activeSection === item ? "#4ade80" : "rgba(255,255,255,0.65)")}
            >{item}</a>
          ))}
          <a href="#consultation" style={{
            padding: "10px 22px", borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: "none",
            background: "linear-gradient(135deg, #166534, #15803d)", color: "#fff", letterSpacing: "0.03em",
            border: "1px solid rgba(74,222,128,0.25)", transition: "all 0.3s",
          }}
            onMouseEnter={(e) => { e.target.style.background = "linear-gradient(135deg, #15803d, #22c55e)"; e.target.style.boxShadow = "0 0 24px rgba(34,197,94,0.3)"; }}
            onMouseLeave={(e) => { e.target.style.background = "linear-gradient(135deg, #166534, #15803d)"; e.target.style.boxShadow = "none"; }}
          >Get Your Blueprint</a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="nav-mobile-btn"
          style={{ display: "none", background: "none", border: "none", color: "#fff", fontSize: 28, cursor: "pointer", padding: 4 }}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: "rgba(10,15,12,0.97)", padding: "16px 24px 24px", borderTop: "1px solid rgba(74,222,128,0.1)" }} className="nav-mobile-menu">
          {NAV_ITEMS.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setMobileOpen(false)}
              style={{ display: "block", padding: "12px 0", color: "rgba(255,255,255,0.8)", textDecoration: "none", fontSize: 15, borderBottom: "1px solid rgba(255,255,255,0.05)" }}
            >{item}</a>
          ))}
          <a href="#consultation" onClick={() => setMobileOpen(false)} style={{
            display: "block", marginTop: 16, padding: "12px 0", textAlign: "center", borderRadius: 6,
            background: "linear-gradient(135deg, #166534, #15803d)", color: "#fff", textDecoration: "none", fontWeight: 600, fontSize: 14,
          }}>Get Your Blueprint</a>
        </div>
      )}
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "linear-gradient(165deg, #070d09 0%, #0a1a0f 40%, #0d1f13 100%)" }}>
      <GridBg />
      <TopoAccent style={{ width: 600, top: "10%", right: "-5%", transform: "rotate(-8deg)" }} />
      <TopoAccent style={{ width: 500, bottom: "5%", left: "-10%", transform: "rotate(12deg)" }} />

      {/* Glow orb */}
      <div style={{
        position: "absolute", width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(22,101,52,0.25) 0%, transparent 70%)",
        top: "20%", right: "10%", filter: "blur(60px)", pointerEvents: "none",
      }} />

      <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", padding: "140px 24px 80px", width: "100%" }}>
        <FadeIn>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 100,
            background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.15)", marginBottom: 28,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e" }} />
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4ade80", fontFamily: "'DM Sans', sans-serif" }}>
              Trusted by 200+ Home Builds Nationwide
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(40px, 6vw, 76px)", fontWeight: 700,
            lineHeight: 1.05, color: "#fff", maxWidth: 780, letterSpacing: "-0.03em", marginBottom: 24,
          }}>
            The Ultimate Indoor Golf Sanctuary, <span style={{ color: "#4ade80" }}>Engineered.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p style={{
            fontSize: "clamp(16px, 2vw, 20px)", lineHeight: 1.65, color: "rgba(255,255,255,0.6)", maxWidth: 600, marginBottom: 40,
            fontFamily: "'DM Sans', sans-serif",
          }}>
            Don't guess on 4K throw ratios or launch monitor compatibility. We design custom DIY blueprints for homeowners who want a tour-grade setup without the trial and error.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
            <a href="#consultation" style={{
              padding: "16px 36px", borderRadius: 8, fontSize: 15, fontWeight: 700, textDecoration: "none",
              background: "linear-gradient(135deg, #166534, #22c55e)", color: "#fff", letterSpacing: "0.02em",
              boxShadow: "0 4px 24px rgba(34,197,94,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
              transition: "all 0.3s", display: "inline-flex", alignItems: "center", gap: 8,
            }}
              onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 32px rgba(34,197,94,0.4), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 24px rgba(34,197,94,0.3), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
            >
              Get Your Custom Blueprint <span style={{ fontSize: 18 }}>→</span>
            </a>
            <a href="#the-blueprint" style={{
              padding: "16px 28px", borderRadius: 8, fontSize: 15, fontWeight: 600, textDecoration: "none",
              color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.12)", transition: "all 0.3s",
            }}
              onMouseEnter={(e) => { e.target.style.borderColor = "rgba(74,222,128,0.4)"; e.target.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.color = "rgba(255,255,255,0.7)"; }}
            >
              See Our Process
            </a>
          </div>
        </FadeIn>

        {/* Stats bar */}
        <FadeIn delay={0.45}>
          <div style={{
            display: "flex", flexWrap: "wrap", gap: 0, marginTop: 72, padding: "28px 0",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}>
            {[
              { value: "200+", label: "Blueprints Delivered" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "$0", label: "Costly Mistakes Avoided" },
            ].map((s, i) => (
              <div key={i} style={{ flex: "1 1 160px", textAlign: i === 0 ? "left" : "center", padding: "0 20px", borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
                <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 32, fontWeight: 700, color: "#4ade80", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 6, fontFamily: "'DM Sans', sans-serif" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── Authority Matrix ─── */
function AuthorityMatrix() {
  const cards = [
    {
      icon: "◫",
      title: "Space Optimization",
      subtitle: "Dimensions That Deliver",
      desc: "We calculate optimal ceiling height clearances, required depth for ball flight, and minimum width for a full swing arc. Every inch matters when you're building inside a Carl's Place C-Series Enclosure — we ensure your garage or basement dimensions are dialed in before you order a single component.",
      specs: ["Min. ceiling: 9'6\" recommended", "Depth: 16'+ for driver", "Width: 12'+ for full swing"],
    },
    {
      icon: "⬡",
      title: "Tech Integration",
      subtitle: "Zero Latency. Zero Guesswork.",
      desc: "From matching your PC's GPU to the rendering demands of GSPro or E6 Connect, to ensuring your launch monitor's data feed syncs without lag — we spec every cable, HDMI splitter, and projector setting. Our blueprints include exact throw-ratio calculations matched to your DIY Impact Screen dimensions.",
      specs: ["PC build specs per software", "Projector throw ratio mapping", "Launch monitor placement"],
    },
    {
      icon: "△",
      title: "Safety First",
      subtitle: "Shank-Proof Confidence",
      desc: "A mis-hit at 170 mph can damage walls, windows, and projectors. We design shank-proof enclosure layouts using Carl's Place side barrier netting and ceiling baffles, with proper bounce-back prevention so every shot stays contained inside your hitting bay.",
      specs: ["Side-netting coverage zones", "Projector protection planning", "Bounce-back elimination"],
    },
  ];

  return (
    <section id="services" style={{ position: "relative", padding: "120px 24px", background: "#080e0a" }}>
      <GridBg />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#4ade80", fontFamily: "'DM Sans', sans-serif" }}>
              The Authority Matrix
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 700, color: "#fff", marginTop: 12, letterSpacing: "-0.02em" }}>
              Three Pillars of a Perfect Build
            </h2>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {cards.map((card, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div style={{
                background: "linear-gradient(180deg, rgba(22,101,52,0.08) 0%, rgba(10,15,12,0.6) 100%)",
                border: "1px solid rgba(74,222,128,0.1)", borderRadius: 16, padding: 36, height: "100%",
                transition: "all 0.4s", cursor: "default", position: "relative", overflow: "hidden",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(74,222,128,0.3)"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.3)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(74,222,128,0.1)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
                  background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.15)", fontSize: 22, color: "#4ade80", marginBottom: 24,
                }}>{card.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{card.title}</h3>
                <p style={{ fontSize: 13, color: "#4ade80", fontWeight: 600, letterSpacing: "0.04em", marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>{card.subtitle}</p>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans', sans-serif", marginBottom: 24 }}>{card.desc}</p>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
                  {card.specs.map((s, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#22c55e", flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Build Packages ─── */
function BuildPackages() {
  const tiers = [
    {
      name: "The Weekend Warrior",
      tag: "Budget-Friendly",
      price: "Starting at $2,500",
      desc: "A rock-solid starter setup for the golfer who wants year-round practice without breaking the bank. We spec affordable impact screens and value projectors with real playability.",
      features: [
        "Carl's Place C-Series Enclosure (10×10)",
        "Budget short-throw projector recommendation",
        "Basic hitting mat selection",
        "SkyTrak or Garmin R10 integration guide",
        "Room dimension verification",
        "GSPro PC minimum-spec build list",
      ],
      highlight: false,
    },
    {
      name: "The Prosumer",
      tag: "Most Popular — The Carl's Place DIY Sweet Spot",
      price: "Starting at $5,500",
      desc: "The build we recommend most. Full Carl's Place DIY Impact Screen with C-Series enclosure, mid-range projector with proper throw ratio, and a launch monitor that balances accuracy with value.",
      features: [
        "Carl's Place C-Series Pro Enclosure (full bay)",
        "Carl's Place DIY Impact Screen (custom-fitted)",
        "Optimized 4K short-throw projector pairing",
        "Bushnell Launch Pro / Garmin R10 setup",
        "Complete PC build with GPU recommendation",
        "Full wiring diagram & HDMI routing plan",
        "GSPro + E6 Connect dual-software config",
        "Side barrier netting & safety layout",
      ],
      highlight: true,
    },
    {
      name: "The Tour Suite",
      tag: "Premium Overhead",
      price: "Starting at $15,000",
      desc: "For the homeowner who wants nothing short of a tour-grade experience. Overhead launch monitors, ultra-short-throw projectors, acoustic treatments, and a finished aesthetic that rivals commercial facilities.",
      features: [
        "Carl's Place Premium Enclosure (ceiling-mounted)",
        "Carl's Place Pro Impact Screen",
        "4K ultra-short-throw projector (ceiling-mounted)",
        "Uneekor EYE XO2 / Foresight GCQuad overhead setup",
        "Custom gaming PC build (RTX 4070+ spec)",
        "Acoustic panel layout for sound dampening",
        "Integrated lighting & turf design plan",
        "Dedicated electrical circuit planning",
      ],
      highlight: false,
    },
  ];

  return (
    <section id="the-blueprint" style={{ position: "relative", padding: "120px 24px", background: "linear-gradient(180deg, #0a120c 0%, #080e0a 100%)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#4ade80", fontFamily: "'DM Sans', sans-serif" }}>
              Sample Build Packages
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 700, color: "#fff", marginTop: 12, letterSpacing: "-0.02em" }}>
              Your Tier. Your Budget. Our Expertise.
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", maxWidth: 560, margin: "16px auto 0", lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>
              Every blueprint includes exact product links, wiring diagrams, and installation sequencing — so you buy once and build right.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24, alignItems: "stretch" }}>
          {tiers.map((tier, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div style={{
                background: tier.highlight
                  ? "linear-gradient(180deg, rgba(22,101,52,0.18) 0%, rgba(10,15,12,0.8) 100%)"
                  : "rgba(255,255,255,0.02)",
                border: tier.highlight ? "2px solid rgba(74,222,128,0.35)" : "1px solid rgba(255,255,255,0.06)",
                borderRadius: 16, padding: 36, display: "flex", flexDirection: "column", height: "100%",
                position: "relative", overflow: "hidden", transition: "all 0.4s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = tier.highlight ? "0 20px 60px rgba(34,197,94,0.15)" : "0 16px 48px rgba(0,0,0,0.3)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                {tier.highlight && (
                  <div style={{
                    position: "absolute", top: 16, right: -32, background: "#22c55e", color: "#052e16", fontSize: 10,
                    fontWeight: 800, padding: "4px 40px", transform: "rotate(45deg)", letterSpacing: "0.08em", textTransform: "uppercase",
                  }}>Recommended</div>
                )}

                <div style={{
                  display: "inline-flex", padding: "5px 14px", borderRadius: 100, fontSize: 11, fontWeight: 700,
                  letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16,
                  background: tier.highlight ? "rgba(74,222,128,0.12)" : "rgba(255,255,255,0.05)",
                  color: tier.highlight ? "#4ade80" : "rgba(255,255,255,0.5)",
                  border: `1px solid ${tier.highlight ? "rgba(74,222,128,0.2)" : "rgba(255,255,255,0.08)"}`,
                  alignSelf: "flex-start", fontFamily: "'DM Sans', sans-serif",
                }}>{tier.tag}</div>

                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{tier.name}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 22, fontWeight: 700, color: "#4ade80", marginBottom: 16 }}>{tier.price}</p>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif", marginBottom: 24 }}>{tier.desc}</p>

                <div style={{ flex: 1 }}>
                  {tier.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                      <span style={{ color: "#22c55e", fontSize: 14, lineHeight: "20px", flexShrink: 0 }}>✓</span>
                      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: "20px", fontFamily: "'DM Sans', sans-serif" }}>{f}</span>
                    </div>
                  ))}
                </div>

                <a href="#consultation" style={{
                  display: "block", textAlign: "center", padding: "14px 24px", borderRadius: 8, marginTop: 28,
                  fontSize: 14, fontWeight: 700, textDecoration: "none", transition: "all 0.3s",
                  background: tier.highlight ? "linear-gradient(135deg, #166534, #22c55e)" : "transparent",
                  color: tier.highlight ? "#fff" : "rgba(255,255,255,0.7)",
                  border: tier.highlight ? "none" : "1px solid rgba(255,255,255,0.12)",
                  boxShadow: tier.highlight ? "0 4px 20px rgba(34,197,94,0.25)" : "none",
                }}
                  onMouseEnter={(e) => {
                    if (tier.highlight) { e.target.style.boxShadow = "0 8px 32px rgba(34,197,94,0.4)"; }
                    else { e.target.style.borderColor = "rgba(74,222,128,0.4)"; e.target.style.color = "#fff"; }
                  }}
                  onMouseLeave={(e) => {
                    if (tier.highlight) { e.target.style.boxShadow = "0 4px 20px rgba(34,197,94,0.25)"; }
                    else { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.color = "rgba(255,255,255,0.7)"; }
                  }}
                >
                  {tier.highlight ? "Start Your Prosumer Build →" : "Learn More"}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Mini Blog ─── */
function MiniBlog() {
  const posts = [
    {
      tag: "Projector Science",
      title: "Why Throw Ratio Is the Most Important Number in Your Garage",
      excerpt: "Your screen size, projector distance, and image clarity all hinge on one spec most DIYers overlook. We break down how to calculate it for Carl's Place DIY Impact Screens of every size.",
      read: "8 min read",
    },
    {
      tag: "Software Showdown",
      title: "The 2026 Guide to GSPro vs. E6 Connect",
      excerpt: "Both platforms have evolved dramatically. We compare course libraries, launch monitor compatibility, graphics fidelity, and the PC specs you actually need for each.",
      read: "12 min read",
    },
    {
      tag: "Room Build",
      title: "Ceiling Height: The Silent Deal-Breaker for Indoor Golf",
      excerpt: "Think 8-foot ceilings are enough? For most drivers, they're not. Learn the minimum clearances for a safe, full-speed swing inside a Carl's Place C-Series Enclosure.",
      read: "6 min read",
    },
    {
      tag: "Buyer's Guide",
      title: "Impact Screen Showdown: Woven vs. Knitted — What Carl's Place Gets Right",
      excerpt: "The material science behind why Carl's Place impact screens minimize bounce-back and maximize image quality for projected gameplay.",
      read: "10 min read",
    },
  ];

  return (
    <section id="equipment-guides" style={{ position: "relative", padding: "120px 24px", background: "#080e0a" }}>
      <GridBg />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#4ade80", fontFamily: "'DM Sans', sans-serif" }}>
              The Knowledge Base
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 700, color: "#fff", marginTop: 12, letterSpacing: "-0.02em" }}>
              Equipment Guides & Deep Dives
            </h2>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {posts.map((post, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14,
                padding: 28, height: "100%", display: "flex", flexDirection: "column", transition: "all 0.4s", cursor: "pointer",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(74,222,128,0.25)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <span style={{
                    fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                    color: "#4ade80", padding: "4px 10px", borderRadius: 4, background: "rgba(74,222,128,0.08)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}>{post.tag}</span>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans', sans-serif" }}>{post.read}</span>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, fontWeight: 700, color: "#fff", lineHeight: 1.3, marginBottom: 12 }}>{post.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.45)", flex: 1, fontFamily: "'DM Sans', sans-serif" }}>{post.excerpt}</p>
                <div style={{ marginTop: 20, fontSize: 13, fontWeight: 600, color: "#4ade80", fontFamily: "'DM Sans', sans-serif" }}>
                  Read Guide →
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Consultation CTA ─── */
function ConsultationCTA() {
  return (
    <section id="consultation" style={{ position: "relative", padding: "120px 24px", background: "linear-gradient(180deg, #0a120c 0%, #0d1f13 50%, #0a120c 100%)", overflow: "hidden" }}>
      <div style={{
        position: "absolute", width: 700, height: 700, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(22,101,52,0.2) 0%, transparent 70%)",
        top: "50%", left: "50%", transform: "translate(-50%, -50%)", filter: "blur(80px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <FadeIn>
          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#4ade80", fontFamily: "'DM Sans', sans-serif" }}>
            Book Your Consultation
          </span>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(30px, 4.5vw, 52px)", fontWeight: 700, color: "#fff", marginTop: 12, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            Stop Researching.<br />Start Building.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: "rgba(255,255,255,0.55)", marginTop: 20, fontFamily: "'DM Sans', sans-serif" }}>
            Share your room dimensions, budget, and goals. We'll deliver a complete blueprint — down to the exact Carl's Place enclosure model, projector mount position, and PC parts list — so you can build with total confidence.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginTop: 40,
            padding: 24, borderRadius: 16, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          }}>
            {[
              { icon: "📐", label: "Room Dimensions & Photos" },
              { icon: "🎯", label: "Budget & Priority Goals" },
              { icon: "📋", label: "Complete Blueprint in 48h" },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "12px 0" }}>
                <span style={{ fontSize: 28 }}>{s.icon}</span>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans', sans-serif", textAlign: "center" }}>{s.label}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.25}>
          <a href="mailto:hello@parandplan.com" style={{
            display: "inline-flex", alignItems: "center", gap: 10, marginTop: 36,
            padding: "18px 44px", borderRadius: 10, fontSize: 16, fontWeight: 700, textDecoration: "none",
            background: "linear-gradient(135deg, #166534, #22c55e)", color: "#fff",
            boxShadow: "0 4px 24px rgba(34,197,94,0.35), inset 0 1px 0 rgba(255,255,255,0.15)",
            transition: "all 0.3s",
          }}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 10px 40px rgba(34,197,94,0.45), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 24px rgba(34,197,94,0.35), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
          >
            Get Your Custom Blueprint <span style={{ fontSize: 20 }}>→</span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer style={{ background: "#060a07", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "48px 24px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 40, marginBottom: 40 }}>
          <div style={{ maxWidth: 320 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center",
                background: "linear-gradient(135deg, #166534, #22c55e)", fontSize: 16, fontWeight: 800, color: "#fff",
                fontFamily: "'Playfair Display', Georgia, serif",
              }}>P</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>Par & Plan</div>
                <div style={{ fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(74,222,128,0.6)", fontWeight: 600 }}>The Garage Pro</div>
              </div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}>
              Expert indoor golf simulator consulting. We design custom blueprints so you can build your dream setup with confidence — from room prep to first swing.
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 48 }}>
            {[
              { title: "Navigation", links: ["Services", "The Blueprint", "Equipment Guides", "Consultation"] },
              { title: "Resources", links: ["Projector Calculator", "PC Build Guide", "Room Planner", "FAQ"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Affiliate Disclosure", "Contact Us"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>{col.title}</h4>
                {col.links.map((link, j) => (
                  <a key={j} href="#" style={{ display: "block", fontSize: 14, color: "rgba(255,255,255,0.35)", textDecoration: "none", marginBottom: 10, fontFamily: "'DM Sans', sans-serif", transition: "color 0.3s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#4ade80")}
                    onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.35)")}
                  >{link}</a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Affiliate Disclosure */}
        <div style={{
          padding: "20px 24px", borderRadius: 10, background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)", marginBottom: 32,
        }}>
          <h5 style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>
            Affiliate Disclosure
          </h5>
          <p style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans', sans-serif" }}>
            Par & Plan is a participant in affiliate advertising programs, including the Carl's Place affiliate program. When you purchase products through our links — such as Carl's Place C-Series Enclosures, DIY Impact Screens, and accessories — we may earn a commission at no additional cost to you. Our recommendations are based solely on our independent testing, expertise, and commitment to helping you build the best indoor golf setup for your space and budget. We only recommend products we have personally vetted and believe in.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", fontFamily: "'DM Sans', sans-serif" }}>
            © 2026 Par & Plan — The Garage Pro. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", fontFamily: "'DM Sans', sans-serif" }}>
            Not affiliated with any launch monitor or software manufacturer. Carl's Place is a registered trademark of Carl's Place LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── App ─── */
export default function App() {
  return (
    <div style={{ background: "#070d09", color: "#fff", fontFamily: "'DM Sans', sans-serif", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { -webkit-font-smoothing: antialiased; }
        ::selection { background: rgba(34,197,94,0.3); color: #fff; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
        @media (min-width: 769px) {
          .nav-mobile-btn { display: none !important; }
          .nav-mobile-menu { display: none !important; }
        }
      `}</style>
      <Nav />
      <Hero />
      <AuthorityMatrix />
      <BuildPackages />
      <MiniBlog />
      <ConsultationCTA />
      <Footer />
    </div>
  );
}
