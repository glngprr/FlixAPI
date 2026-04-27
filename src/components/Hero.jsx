import { useNavigate } from "react-router-dom";
import StarIcon from "../assets/star-icon.svg";

export default function Hero({ movie }) {
  const navigate = useNavigate();

  if (!movie) return null;

  // Kita gunakan '/original' untuk backdrop agar kualitasnya pecah/blur di layar besar
  const BACKDROP_URL = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "70vh", // Mengisi 70% tinggi layar
        minHeight: "500px",
        backgroundImage: `url(${BACKDROP_URL})`,
        backgroundSize: "cover",
        backgroundPosition: "top center",
        display: "flex",
        alignItems: "flex-end",
        paddingBottom: "4rem",
      }}
    >
      {/* Gradient Overlay: Membuat transisi halus dari gambar ke warna background kita */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(to top, var(--bg-obsidian) 0%, rgba(9,9,11,0.4) 50%, rgba(9,9,11,0.1) 100%)",
        }}
      ></div>

      {/* Hero Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "0 5%",
          maxWidth: "800px",
          animation: "fadeIn 1s ease-out",
        }}
      >
        <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`}</style>

        <h1
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)", // Responsive font size
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: "1rem",
            textShadow: "0 2px 10px rgba(0,0,0,0.5)",
          }}
        >
          {movie.title}
        </h1>

        <div
          style={{
            display: "flex",
            gap: "15px",
            alignItems: "center",
            marginBottom: "1.5rem",
            color: "var(--text-muted)",
          }}
        >
          <span
            style={{
              border: "1px solid var(--border-subtle)",
              padding: "2px 8px",
              borderRadius: "4px",
              fontSize: "0.85rem",
            }}
          >
            Trending #1
          </span>
          {/* 👇 NEW BRANDED RATING FOR HERO 👇 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "var(--text-primary)",
              fontSize: "1.1rem",
              fontWeight: 700,
              lineHeight: 1,
              textShadow:
                "0 2px 4px rgba(0, 0, 0, 0.5)" /* Biar tetap terbaca di atas backdrop */,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "22px",
                height: "22px",
                lineHeight: 0,
              }}
            >
              <img
                src={StarIcon}
                alt="Rating"
                style={{ width: "20px", height: "20px", objectFit: "contain" }}
              />
            </div>
            <span
              style={{
                fontFamily: "'Roboto', sans-serif",
                display: "block",
                position: "relative",
                top: "1px",
                color: "#B4B4B4",
              }}
            >
              {movie.vote_average ? movie.vote_average.toFixed(1) : "NR"}
            </span>
          </div>
          <span>{movie.release_date.substring(0, 4)}</span>
        </div>

        <p
          style={{
            fontSize: "1.1rem",
            color: "var(--text-primary)",
            opacity: 0.9,
            lineHeight: 1.6,
            marginBottom: "2rem",
            display: "-webkit-box",
            WebkitLineClamp: 3, // Maksimal 3 baris
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {movie.overview}
        </p>

        <div style={{ display: "flex", gap: "1rem" }}>
          <button
            style={{
              padding: "12px 28px",
              borderRadius: "8px",
              border: "none",
              background: "var(--text-primary)",
              color: "var(--bg-obsidian)",
              fontSize: "1.05rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "opacity 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.opacity = 0.8)}
            onMouseOut={(e) => (e.target.style.opacity = 1)}
          >
            ▶ Play Trailer
          </button>
          <button
            onClick={() => navigate(`/movie/${movie.id}`)}
            style={{
              padding: "12px 28px",
              borderRadius: "8px",
              border: "1px solid var(--border-subtle)",
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              color: "var(--text-primary)",
              fontSize: "1.05rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseOver={(e) =>
              (e.target.style.background = "rgba(255,255,255,0.2)")
            }
            onMouseOut={(e) =>
              (e.target.style.background = "rgba(255,255,255,0.1)")
            }
          >
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}
