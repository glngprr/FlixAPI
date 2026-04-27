import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Skeleton from "../components/Skeleton";
import StarIcon from "../assets/star-icon.svg";

// 👇 1. IMPORT Ikon Baru Kamu di Sini 👇
import BackIcon from "../assets/back-icon.svg";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&append_to_response=videos`,
        );
        const data = await response.json();
        setMovie(data);
      } catch (err) {
        console.error("Error fetching movie details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: "5rem 5%", maxWidth: "1400px", margin: "0 auto" }}>
        <Skeleton />
      </div>
    );
  }

  if (!movie)
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "5rem" }}>
        Movie not found.
      </h2>
    );

  const BACKDROP_URL = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  const POSTER_URL = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  const trailer = movie.videos?.results?.find(
    (vid) => vid.type === "Trailer" && vid.site === "YouTube",
  );

  return (
    <div style={{ animation: "fadeIn 0.5s ease-out", paddingBottom: "4rem" }}>
      {/* 1. CINEMATIC BACKDROP HEADER */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "60vh",
          minHeight: "400px",
          backgroundImage: `url(${BACKDROP_URL})`,
          backgroundSize: "cover",
          backgroundPosition: "center 20%",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "linear-gradient(to top, var(--bg-obsidian) 0%, rgba(9,9,11,0.6) 100%)",
          }}
        ></div>
      </div>

      {/* 2. THE CONTENT SECTION */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1200px",
          margin: "-20vh auto 0",
          padding: "0 5%",
          display: "flex",
          gap: "3rem",
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        {/* Kiri: Poster Film */}
        <img
          src={POSTER_URL}
          alt={movie.title}
          style={{
            width: "300px",
            borderRadius: "16px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
            border: "1px solid var(--border-subtle)",
          }}
        />

        {/* Kanan: Informasi Film */}
        <div
          style={{ flex: "1", minWidth: "300px", color: "var(--text-primary)" }}
        >
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: "0.5rem",
            }}
          >
            {movie.title}{" "}
            <span style={{ fontWeight: 400, opacity: 0.7 }}>
              ({movie.release_date?.substring(0, 4)})
            </span>
          </h1>

          {movie.tagline && (
            <p
              style={{
                fontSize: "1.2rem",
                color: "var(--text-muted)",
                fontStyle: "italic",
                marginBottom: "1.5rem",
              }}
            >
              "{movie.tagline}"
            </p>
          )}

          <div
            style={{
              display: "flex",
              gap: "15px",
              flexWrap: "wrap",
              alignItems: "center",
              marginBottom: "2rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--text-primary)",
                fontSize: "1.1rem",
                fontWeight: 700,
                lineHeight: 1,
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
                  style={{
                    width: "20px",
                    height: "20px",
                    objectFit: "contain",
                  }}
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
            <span
              style={{
                color: "var(--text-muted)",
                border: "1px solid var(--border-subtle)",
                padding: "4px 12px",
                borderRadius: "8px",
              }}
            >
              {movie.runtime} min
            </span>
            {movie.genres?.map((genre) => (
              <span
                key={genre.id}
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  padding: "4px 12px",
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                }}
              >
                {genre.name}
              </span>
            ))}
          </div>

          <h3
            style={{ fontSize: "1.3rem", marginBottom: "10px", color: "white" }}
          >
            Overview
          </h3>
          <p
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.6,
              color: "var(--text-muted)",
            }}
          >
            {movie.overview}
          </p>

          {/* 👇 TOMBOL YANG SUDAH DIPERBARUI DENGAN IKON PNG 👇 */}
          <div
            onClick={() => navigate("/")} // Pulang ke Home
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
              color: "var(--accent-gold)",
              textDecoration: "none",
              marginTop: "2.5rem",
              transition: "opacity 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = 0.8)}
            onMouseOut={(e) => (e.currentTarget.style.opacity = 1)}
          >
            {/* THE FIX: Menggunakan <img> tag untuk ikon PNG kamu */}
            <img
              src={BackIcon}
              alt="Back to Home"
              style={{
                width: "38px", // Menyamakan ukuran lingkaran
                height: "38px",
                objectFit: "contain",
              }}
            />

            <span
              style={{
                fontSize: "0.95rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              EXPLORE ALL FILMS
            </span>
          </div>
          {/* 👆 AKHIR TOMBOL DIPERBARUI 👆 */}
        </div>
      </div>

      {/* 3. TRAILER SECTION */}
      {trailer && (
        <div
          style={{ maxWidth: "1200px", margin: "4rem auto 0", padding: "0 5%" }}
        >
          <h2
            style={{
              fontSize: "1.8rem",
              marginBottom: "1.5rem",
              borderLeft: "4px solid var(--accent-red)",
              paddingLeft: "12px",
            }}
          >
            Official Trailer
          </h2>
          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
              borderRadius: "16px",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <iframe
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
              }}
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
