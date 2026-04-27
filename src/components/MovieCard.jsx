import { useNavigate } from "react-router-dom";
// 👇 IMPORT Ikon SVG Kamu di Sini 👇
import StarIcon from "../assets/star-icon.svg";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  return (
    <div
      className="movie-card"
      onClick={() => navigate(`/movie/${movie.id}`)}
      style={{ position: "relative" }}
    >
      <img
        src={
          movie.poster_path
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : "https://via.placeholder.com/500x750?text=No+Poster"
        }
        alt={movie.title}
        className="movie-poster"
      />

      <div className="movie-card-overlay">
        <p className="movie-overview-text">
          {movie.overview || "No overview available."}
        </p>
      </div>

      <div
        style={{
          padding: "1.2rem",
          position: "relative",
          zIndex: 2,
          background: "var(--bg-surface)",
        }}
      >
        <h3
          style={{
            margin: "0 0 10px 0",
            fontSize: "1.1rem",
            fontWeight: 600,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {movie.title}
        </h3>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            {movie.release_date ? movie.release_date.substring(0, 4) : "N/A"}
          </span>

          {/* 👇 THE FIX: NEW PRECISION RATING STYLE (Perfectly aligned) 👇 */}
          {/* 👇 THE FIX: OPTICAL ALIGNMENT 👇 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "var(--text-primary)",
              fontSize: "0.95rem",
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {/* 1. Kotak Pembungkus Ikon */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "18px",
                height: "18px",
                lineHeight: 0,
              }}
            >
              <img
                src={StarIcon}
                alt="Rating"
                style={{
                  width: "16px",
                  height: "16px",
                  objectFit: "contain",
                }}
              />
            </div>

            {/* 2. Angka - THE NUDGE (Mendorong paksa angka ke bawah) */}
            <span
              style={{
                display: "block",
                position: "relative",
                top: "1px" /* 👈 THE MAGIC: Geser angka 1px ke bawah. Kalau kurang, jadikan 2px! */,
                fontFamily: "'Roboto', sans-serif",
                color: "#B4B4B4",
              }}
            >
              {movie.vote_average ? movie.vote_average.toFixed(1) : "NR"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
