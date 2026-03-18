import { useEffect, useState } from "react";

// ─── Intersection Observer hook for scroll animations ───────────────────────
function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    const elements = document.querySelectorAll(".fade-in-up, .fade-in");
    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);
}

// ─── Navbar ─────────────────────────────────────────────────────────────────
function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      data-ocid="navbar.link"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Lato', sans-serif",
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.14em",
        color: hovered ? "#C9A96E" : "#2A2724",
        textDecoration: "none",
        textTransform: "uppercase" as const,
        transition: "color 0.2s ease",
      }}
    >
      {children}
    </a>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "HOME", href: "#home" },
    { label: "SERVICES", href: "#services" },
    { label: "EXPERIENCE", href: "#experience" },
    { label: "GALLERY", href: "#gallery" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <>
      {/* Announcement strip */}
      <div
        style={{
          backgroundColor: "#C9A96E",
          color: "#FBF8F3",
          textAlign: "center",
          padding: "8px 16px",
          fontSize: "11px",
          letterSpacing: "0.12em",
          fontFamily: "'Lato', sans-serif",
          fontWeight: 400,
          textTransform: "uppercase" as const,
        }}
      >
        Experience Luxury Hair &amp; Beauty&nbsp;&nbsp;|&nbsp;&nbsp;New York
      </div>

      {/* Main navbar */}
      <nav
        data-ocid="navbar.section"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          backgroundColor: scrolled ? "rgba(244, 237, 227, 0.97)" : "#F4EDE3",
          boxShadow: scrolled ? "0 2px 20px rgba(180,140,90,0.12)" : "none",
          transition: "all 0.3s ease",
          borderBottom: "1px solid #D8CBB8",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "72px",
          }}
        >
          {/* Logo */}
          <a
            href="#home"
            data-ocid="navbar.link"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "22px",
              fontWeight: 600,
              color: "#C9A96E",
              textDecoration: "none",
              letterSpacing: "0.06em",
            }}
          >
            The Salon
          </a>

          {/* Desktop nav links */}
          <div
            style={{ display: "flex", gap: "36px", alignItems: "center" }}
            className="hidden md:flex"
          >
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Phone number */}
          <a
            href="tel:+15551234567"
            data-ocid="navbar.link"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "13px",
              fontWeight: 700,
              color: "#C9A96E",
              textDecoration: "none",
              letterSpacing: "0.05em",
            }}
            className="hidden md:block"
          >
            +1 (555) 123-4567
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            data-ocid="navbar.toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
            }}
            aria-label="Toggle menu"
          >
            <div
              style={{
                width: 24,
                height: 2,
                background: "#C9A96E",
                marginBottom: 6,
              }}
            />
            <div
              style={{
                width: 24,
                height: 2,
                background: "#C9A96E",
                marginBottom: 6,
              }}
            />
            <div style={{ width: 24, height: 2, background: "#C9A96E" }} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            style={{
              backgroundColor: "#F4EDE3",
              borderTop: "1px solid #D8CBB8",
              padding: "16px 24px 24px",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "#2A2724",
                  textDecoration: "none",
                  textTransform: "uppercase" as const,
                  padding: "12px 0",
                  borderBottom: "1px solid #D8CBB8",
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+15551234567"
              style={{
                display: "block",
                fontFamily: "'Lato', sans-serif",
                fontSize: "14px",
                fontWeight: 700,
                color: "#C9A96E",
                textDecoration: "none",
                padding: "16px 0 0",
              }}
            >
              +1 (555) 123-4567
            </a>
          </div>
        )}
      </nav>
    </>
  );
}

// ─── Hero Section ────────────────────────────────────────────────────────────
function HeroPhoneLink() {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href="tel:+15551234567"
      className="fade-in"
      data-ocid="hero.link"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "20px",
        fontWeight: 500,
        color: hovered ? "#B89255" : "#C9A96E",
        textDecoration: "none",
        letterSpacing: "0.04em",
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        opacity: 0,
        animationDelay: "0.6s",
        transition: "color 0.3s ease",
      }}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <title>Phone</title>
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.86 9.6 19.79 19.79 0 01.79 1 2 2 0 012.78 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.56a16 16 0 006.29 6.29l.96-.95a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
      +1 (555) 123-4567
    </a>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      data-ocid="hero.section"
      style={{
        backgroundColor: "#F7F2EA",
        minHeight: "calc(100vh - 108px)",
        display: "flex",
        alignItems: "stretch",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "0",
          width: "100%",
          alignItems: "center",
        }}
        className="lg:grid-cols-[45%_55%]"
      >
        {/* Text column */}
        <div
          style={{
            padding: "80px 0",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
          className="lg:pr-16"
        >
          <p
            className="fade-in"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#C9A96E",
              textTransform: "uppercase" as const,
              marginBottom: "20px",
              opacity: 0,
            }}
          >
            Premium Beauty Destination · New York
          </p>

          <h1
            className="fade-in"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(44px, 6vw, 72px)",
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#2A2724",
              textTransform: "uppercase" as const,
              letterSpacing: "0.02em",
              marginBottom: "20px",
              opacity: 0,
            }}
          >
            Luxury Beauty,
            <br />
            Redefined
          </h1>

          {/* Gold accent line */}
          <span className="fade-in gold-line-left" style={{ opacity: 0 }} />

          <p
            className="fade-in"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "17px",
              fontWeight: 300,
              color: "#6B5E52",
              lineHeight: 1.7,
              marginTop: "20px",
              marginBottom: "36px",
              maxWidth: "420px",
              opacity: 0,
            }}
          >
            Experience timeless elegance and personalized care in the heart of
            New York.
          </p>

          <HeroPhoneLink />
        </div>

        {/* Image column */}
        <div
          className="fade-in hidden lg:block"
          style={{
            height: "100%",
            minHeight: "600px",
            position: "relative",
            overflow: "hidden",
            opacity: 0,
          }}
        >
          <img
            src="/assets/generated/hero-model.dim_900x1100.jpg"
            alt="Luxury beauty model"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(90deg, #F7F2EA 0%, transparent 15%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </section>
  );
}

// ─── Salon Interior Section ───────────────────────────────────────────────────
function InteriorSection() {
  return (
    <section
      id="interior"
      data-ocid="interior.section"
      style={{ backgroundColor: "#F7F2EA", padding: "80px 0 0" }}
    >
      <div
        className="fade-in-up"
        style={{ textAlign: "center", marginBottom: "40px", padding: "0 24px" }}
      >
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: "#C9A96E",
            textTransform: "uppercase" as const,
            marginBottom: "12px",
          }}
        >
          Our Space
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(26px, 3.5vw, 38px)",
            fontWeight: 600,
            color: "#2A2724",
            textTransform: "uppercase" as const,
            letterSpacing: "0.06em",
            marginBottom: "16px",
          }}
        >
          Curated Salon Interior
        </h2>
        <span
          className="gold-line"
          style={{ display: "block", margin: "0 auto" }}
        />
      </div>

      {/* Full-width parallax image */}
      <div
        className="fade-in parallax-section"
        style={{
          width: "100%",
          height: "clamp(320px, 50vw, 560px)",
          backgroundImage:
            "url('/assets/generated/salon-interior.dim_1400x800.jpg')",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
          backgroundSize: "cover",
          position: "relative",
          opacity: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(42,39,36,0.6) 0%, rgba(42,39,36,0.1) 60%, transparent 100%)",
          }}
        />
        <div
          className="fade-in-up"
          style={{
            position: "absolute",
            bottom: "48px",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
            width: "100%",
            padding: "0 24px",
          }}
        >
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(20px, 3vw, 30px)",
              fontWeight: 500,
              fontStyle: "italic",
              color: "#FBF8F3",
              letterSpacing: "0.02em",
              textShadow: "0 2px 12px rgba(0,0,0,0.3)",
            }}
          >
            Step into a world of calm luxury
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────
const services = [
  {
    name: "Hair Styling",
    desc: "From classic cuts to avant-garde styles, our master stylists craft looks that express your unique beauty.",
    img: "/assets/generated/service-hair-styling.dim_600x700.jpg",
    imgAlt: "Hair styling service",
  },
  {
    name: "Skincare & Facial",
    desc: "Indulge in bespoke facial treatments using the finest botanical formulas for radiant, luminous skin.",
    img: "/assets/generated/service-skincare.dim_600x700.jpg",
    imgAlt: "Skincare and facial service",
  },
  {
    name: "Makeup",
    desc: "Flawless artistry for every occasion — from soft day looks to dramatic evening elegance.",
    img: "/assets/generated/service-makeup.dim_600x700.jpg",
    imgAlt: "Makeup service",
  },
  {
    name: "Hair Treatment",
    desc: "Restore vitality and luminosity with our signature deep-conditioning and repair treatments.",
    img: "/assets/generated/service-hair-treatment.dim_600x700.jpg",
    imgAlt: "Hair treatment service",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      data-ocid={`services.item.${index + 1}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: "#FBF8F3",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: hovered
          ? "0 16px 48px rgba(180,140,90,0.22)"
          : "0 4px 20px rgba(180,140,90,0.10)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "all 0.3s ease",
        border: "1px solid #D8CBB8",
        height: "100%",
      }}
    >
      <div style={{ overflow: "hidden", height: "260px" }}>
        <img
          src={service.img}
          alt={service.imgAlt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.5s ease",
          }}
        />
      </div>
      <div style={{ padding: "28px 28px 32px" }}>
        <span
          style={{
            display: "block",
            width: "32px",
            height: "1px",
            backgroundColor: "#C9A96E",
            marginBottom: "16px",
          }}
        />
        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "20px",
            fontWeight: 600,
            color: "#2A2724",
            marginBottom: "10px",
            letterSpacing: "0.01em",
          }}
        >
          {service.name}
        </h3>
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "14px",
            color: "#6B5E52",
            lineHeight: 1.7,
            fontWeight: 300,
          }}
        >
          {service.desc}
        </p>
      </div>
    </div>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      data-ocid="services.section"
      style={{ backgroundColor: "#F7F2EA", padding: "100px 24px" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          className="fade-in-up"
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#C9A96E",
              textTransform: "uppercase" as const,
              marginBottom: "12px",
            }}
          >
            What We Offer
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 3.5vw, 38px)",
              fontWeight: 600,
              color: "#2A2724",
              textTransform: "uppercase" as const,
              letterSpacing: "0.06em",
              marginBottom: "16px",
            }}
          >
            Our Services
          </h2>
          <span className="gold-line" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "28px",
          }}
        >
          {services.map((service, i) => (
            <div
              key={service.name}
              className={`fade-in-up delay-${(i + 1) * 100}`}
            >
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Experience / Luxury Section ──────────────────────────────────────────────
function ExperienceSection() {
  return (
    <section
      id="experience"
      data-ocid="experience.section"
      style={{
        backgroundColor: "#FBF8F3",
        padding: "100px 24px",
        borderTop: "1px solid #D8CBB8",
        borderBottom: "1px solid #D8CBB8",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "60px",
          alignItems: "center",
        }}
        className="lg:grid-cols-2"
      >
        <div
          className="fade-in"
          style={{
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 12px 48px rgba(180,140,90,0.14)",
            opacity: 0,
          }}
        >
          <img
            src="/assets/generated/experience-products.dim_900x700.jpg"
            alt="Luxury beauty products"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>

        <div className="fade-in-up" style={{ padding: "20px 0" }}>
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#C9A96E",
              textTransform: "uppercase" as const,
              marginBottom: "16px",
            }}
          >
            Luxury Experience
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 3.5vw, 42px)",
              fontWeight: 600,
              lineHeight: 1.15,
              color: "#2A2724",
              marginBottom: "20px",
            }}
          >
            A Sanctuary of
            <br />
            Sophistication
          </h2>
          <span className="gold-line-left" />
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "15px",
              fontWeight: 300,
              color: "#6B5E52",
              lineHeight: 1.8,
              marginTop: "20px",
              marginBottom: "32px",
            }}
          >
            At The Salon, we believe beauty is a deeply personal journey. Our
            expert team takes time to understand your individual needs, crafting
            personalized treatments that nurture both body and spirit. Every
            product we use is carefully sourced for maximum efficacy and sensory
            delight.
          </p>
          <blockquote
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(17px, 2vw, 21px)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "#C9A96E",
              lineHeight: 1.55,
              borderLeft: "2px solid #C9A96E",
              paddingLeft: "20px",
              margin: 0,
            }}
          >
            &ldquo;Every visit is a ritual of care and elegance.&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}

// ─── Gallery Section ──────────────────────────────────────────────────────────
const galleryImages = [
  {
    src: "/assets/generated/gallery-1.dim_600x600.jpg",
    alt: "Salon interior with arched mirrors",
  },
  {
    src: "/assets/generated/gallery-2.dim_600x600.jpg",
    alt: "Elegant updo hairstyle",
  },
  {
    src: "/assets/generated/gallery-3.dim_600x600.jpg",
    alt: "Premium styling station",
  },
  {
    src: "/assets/generated/gallery-4.dim_600x600.jpg",
    alt: "Luxurious facial treatment",
  },
  {
    src: "/assets/generated/gallery-5.dim_600x600.jpg",
    alt: "Salon lounge area",
  },
  {
    src: "/assets/generated/gallery-6.dim_600x600.jpg",
    alt: "Beautiful styled hair",
  },
];

function GalleryItem({
  img,
  index,
}: {
  img: (typeof galleryImages)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      data-ocid={`gallery.item.${index + 1}`}
      className={`fade-in-up delay-${(index % 3) * 100}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        aspectRatio: "1 / 1",
        boxShadow: hovered
          ? "0 12px 36px rgba(180,140,90,0.20)"
          : "0 4px 16px rgba(180,140,90,0.08)",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <img
        src={img.src}
        alt={img.alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: hovered ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.5s ease",
          display: "block",
        }}
      />
    </div>
  );
}

function GallerySection() {
  return (
    <section
      id="gallery"
      data-ocid="gallery.section"
      style={{ backgroundColor: "#F7F2EA", padding: "100px 24px" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          className="fade-in-up"
          style={{ textAlign: "center", marginBottom: "56px" }}
        >
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#C9A96E",
              textTransform: "uppercase" as const,
              marginBottom: "12px",
            }}
          >
            Our Work
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 3.5vw, 38px)",
              fontWeight: 600,
              color: "#2A2724",
              textTransform: "uppercase" as const,
              letterSpacing: "0.06em",
              marginBottom: "16px",
            }}
          >
            Our Gallery
          </h2>
          <span className="gold-line" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "16px",
          }}
        >
          {galleryImages.map((img, i) => (
            <GalleryItem key={img.src} img={img} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
function CallNowLink() {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href="tel:+15551234567"
      data-ocid="contact.link"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Lato', sans-serif",
        fontSize: "14px",
        fontWeight: 700,
        letterSpacing: "0.18em",
        textTransform: "uppercase" as const,
        color: hovered ? "#B89255" : "#C9A96E",
        textDecoration: "none",
        borderBottom: hovered ? "1px solid #B89255" : "1px solid #C9A96E",
        paddingBottom: "2px",
        transition: "color 0.3s ease, border-color 0.3s ease",
      }}
    >
      Call Now
    </a>
  );
}

function ContactSection() {
  return (
    <section
      id="contact"
      data-ocid="contact.section"
      style={{
        backgroundColor: "#FBF8F3",
        padding: "100px 24px",
        borderTop: "1px solid #D8CBB8",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          className="fade-in-up"
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#C9A96E",
              textTransform: "uppercase" as const,
              marginBottom: "12px",
            }}
          >
            Get In Touch
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 3.5vw, 38px)",
              fontWeight: 600,
              color: "#2A2724",
              textTransform: "uppercase" as const,
              letterSpacing: "0.06em",
              marginBottom: "16px",
            }}
          >
            Visit Us
          </h2>
          <span className="gold-line" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "60px",
            alignItems: "start",
          }}
          className="lg:grid-cols-2"
        >
          <div className="fade-in-up">
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(36px, 4vw, 52px)",
                fontWeight: 600,
                color: "#2A2724",
                lineHeight: 1.1,
                marginBottom: "24px",
                letterSpacing: "0.01em",
              }}
            >
              +1 (555) 123-4567
            </p>

            <CallNowLink />

            <div
              style={{
                marginTop: "48px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    color: "#C9A96E",
                    textTransform: "uppercase" as const,
                    marginBottom: "6px",
                  }}
                >
                  Address
                </p>
                <p
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "15px",
                    color: "#6B5E52",
                    lineHeight: 1.7,
                    fontWeight: 300,
                  }}
                >
                  285 Madison Avenue, Suite 400
                  <br />
                  New York, NY 10017
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    color: "#C9A96E",
                    textTransform: "uppercase" as const,
                    marginBottom: "6px",
                  }}
                >
                  Hours
                </p>
                <p
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "15px",
                    color: "#6B5E52",
                    lineHeight: 1.7,
                    fontWeight: 300,
                  }}
                >
                  Monday – Saturday: 9:00 AM – 8:00 PM
                  <br />
                  Sunday: 10:00 AM – 6:00 PM
                </p>
              </div>
            </div>
          </div>

          <div
            className="fade-in"
            style={{
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(180,140,90,0.14)",
              border: "1px solid #D8CBB8",
              opacity: 0,
            }}
          >
            <iframe
              title="The Salon Location"
              src="https://maps.google.com/maps?q=luxury+salon+new+york&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-ocid="footer.section"
      style={{
        backgroundColor: "#EFE6DA",
        borderTop: "1px solid #D8CBB8",
        padding: "56px 24px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "20px",
        }}
      >
        <a
          href="#home"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "26px",
            fontWeight: 600,
            color: "#C9A96E",
            textDecoration: "none",
            letterSpacing: "0.06em",
          }}
        >
          The Salon
        </a>

        <span
          style={{
            display: "block",
            width: "40px",
            height: "1px",
            backgroundColor: "#C9A96E",
          }}
        />

        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "13px",
            fontWeight: 300,
            color: "#6B5E52",
            letterSpacing: "0.08em",
            fontStyle: "italic",
          }}
        >
          Where elegance meets artistry — New York&apos;s premier beauty
          destination
        </p>

        <a
          href="tel:+15551234567"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "14px",
            fontWeight: 700,
            color: "#C9A96E",
            textDecoration: "none",
            letterSpacing: "0.06em",
          }}
        >
          +1 (555) 123-4567
        </a>

        <div
          style={{
            width: "100%",
            maxWidth: "300px",
            height: "1px",
            backgroundColor: "#D8CBB8",
          }}
        />

        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "12px",
            color: "#6B5E52",
            fontWeight: 400,
            letterSpacing: "0.05em",
          }}
        >
          © {year} The Salon. All Rights Reserved.
        </p>

        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "11px",
            color: "#9B8B7A",
            fontWeight: 300,
          }}
        >
          Built with ♥ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#C9A96E", textDecoration: "none" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  useScrollAnimation();

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#F7F2EA" }}>
      <Navbar />
      <main>
        <HeroSection />
        <InteriorSection />
        <ServicesSection />
        <ExperienceSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
