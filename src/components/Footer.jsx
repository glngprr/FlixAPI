export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg-obsidian)",
        borderTop: "1px solid var(--border-subtle)",
        padding: "3rem 5% 2rem 5%",
        marginTop: "auto", // Mendorong footer ke paling bawah
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.5rem",
        }}
      >
        {/* Brand Logo */}
        <h2
          style={{
            margin: 0,
            fontSize: "1.8rem",
            fontWeight: 800,
            color: "var(--text-primary)",
            letterSpacing: "-1px",
          }}
        >
          Flix<span style={{ color: "var(--accent-gold)" }}>API</span>
        </h2>

        {/* Links */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            color: "var(--text-muted)",
            fontSize: "0.95rem",
          }}
        >
          <span
            style={{ cursor: "pointer", transition: "color 0.2s" }}
            onMouseOver={(e) => (e.target.style.color = "white")}
            onMouseOut={(e) => (e.target.style.color = "var(--text-muted)")}
          >
            About Us
          </span>
          <span
            style={{ cursor: "pointer", transition: "color 0.2s" }}
            onMouseOver={(e) => (e.target.style.color = "white")}
            onMouseOut={(e) => (e.target.style.color = "var(--text-muted)")}
          >
            Terms of Service
          </span>
          <span
            style={{ cursor: "pointer", transition: "color 0.2s" }}
            onMouseOver={(e) => (e.target.style.color = "white")}
            onMouseOut={(e) => (e.target.style.color = "var(--text-muted)")}
          >
            Privacy Policy
          </span>
        </div>

        {/* TMDB Attribution */}
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.85rem",
            opacity: 0.7,
            textAlign: "center",
            maxWidth: "600px",
            lineHeight: 1.6,
          }}
        >
          This product uses the TMDB API but is not endorsed or certified by
          TMDB. Designed and built as a premium portfolio project.
        </p>

        {/* Copyright */}
        <div
          style={{
            width: "100%",
            borderTop: "1px solid var(--border-subtle)",
            marginTop: "1rem",
            paddingTop: "1.5rem",
            textAlign: "center",
            color: "var(--text-muted)",
            fontSize: "0.85rem",
          }}
        >
          &copy; {new Date().getFullYear()} FlixAPI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
