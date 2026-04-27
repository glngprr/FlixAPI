import { useState, useEffect, useRef } from "react";
import useDebounce from "../hooks/useDebounce";
import ViewAllIcon from "../assets/front-icon.svg";

export default function Navbar({ searchQuery, setSearchQuery, searchMovies }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [dropdownResults, setDropdownResults] = useState([]);
  const [isSearchingQuick, setIsSearchingQuick] = useState(false);

  const dropdownRef = useRef(null); // Untuk mendeteksi klik di luar dropdown

  // Menggunakan debounce: Tunggu 500ms setelah user berhenti ngetik
  const debouncedSearch = useDebounce(searchQuery, 500);

  // Efek untuk memanggil API khusus Dropdown saat debouncedSearch berubah
  useEffect(() => {
    if (debouncedSearch.trim() === "") {
      setDropdownResults([]);
      setIsDropdownOpen(false);
      return;
    }

    const fetchQuickResults = async () => {
      setIsSearchingQuick(true);
      try {
        const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
        const response = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${debouncedSearch}`,
        );
        const data = await response.json();

        // Ambil maksimal 5 hasil saja untuk preview
        setDropdownResults(data.results.slice(0, 5));
        setIsDropdownOpen(true);
      } catch (err) {
        console.error("Quick search error:", err);
      } finally {
        setIsSearchingQuick(false);
      }
    };

    fetchQuickResults();
  }, [debouncedSearch]);

  // Efek untuk menutup dropdown kalau user klik di luar form
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handler saat tombol Enter ditekan atau "View All Results" diklik
  const handleFullSearch = (e) => {
    if (e) e.preventDefault();
    setIsDropdownOpen(false);
    searchMovies(null, false); // Panggil fungsi dari App.jsx untuk search full
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1.2rem 5%",
        background: "rgba(9, 9, 11, 0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      {/* Brand Logo */}
      <h1
        onClick={() => {
          setSearchQuery("");
          searchMovies(null, true);
          setIsDropdownOpen(false);
        }}
        style={{
          margin: 0,
          fontSize: "2rem",
          fontWeight: 800,
          color: "var(--text-primary)",
          letterSpacing: "-1px",
          cursor: "pointer",
        }}
      >
        Flix<span style={{ color: "var(--accent-gold)" }}>API</span>
      </h1>

      {/* Modern Search Bar Container */}
      <div ref={dropdownRef} style={{ position: "relative" }}>
        <form
          onSubmit={handleFullSearch}
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => {
              if (dropdownResults.length > 0) setIsDropdownOpen(true);
            }}
            style={{
              padding: "10px 45px 10px 20px", // Padding kanan dibesarkan untuk icon
              borderRadius: "8px",
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-surface)",
              color: "var(--text-primary)",
              outline: "none",
              fontSize: "0.95rem",
              width: "320px", // Sedikit dilebarkan
              transition: "all 0.2s",
            }}
          />
          {/* Tombol Kaca Pembesar ala gambar referensi */}
          <button
            type="submit"
            style={{
              position: "absolute",
              right: "12px",
              background: "transparent",
              border: "none",
              color: "var(--accent-gold)", // Kaca pembesar warna emas/kuning
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* SVG Icon Magnifying Glass */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </form>

        {/* 🔻 THE DROPDOWN PANEL 🔻 */}
        {isDropdownOpen && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 8px)", // Muncul tepat di bawah form
              right: 0,
              width: "100%",
              background: "var(--bg-surface)", // Warna abu-abu gelap
              borderRadius: "8px",
              border: "1px solid var(--border-subtle)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
              overflow: "hidden",
              animation: "fadeIn 0.2s ease-out",
            }}
          >
            {isSearchingQuick ? (
              <p
                style={{
                  padding: "15px",
                  textAlign: "center",
                  color: "var(--text-muted)",
                  margin: 0,
                }}
              >
                Searching...
              </p>
            ) : dropdownResults.length > 0 ? (
              <>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {dropdownResults.map((movie) => (
                    <div
                      key={movie.id}
                      onClick={() => {
                        // Kalau di-klik, langsung set query dan lakukan full search
                        setSearchQuery(movie.title);
                        setIsDropdownOpen(false);
                        searchMovies(null, false);
                      }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                        padding: "10px 15px",
                        cursor: "pointer",
                        borderBottom: "1px solid rgba(255,255,255,0.03)",
                        transition: "background 0.2s",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.background =
                          "rgba(255,255,255,0.05)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.background = "transparent")
                      }
                    >
                      {/* Mini Poster */}
                      <img
                        src={
                          movie.poster_path
                            ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                            : "https://via.placeholder.com/50x75"
                        }
                        alt={movie.title}
                        style={{
                          width: "40px",
                          height: "40px",
                          objectFit: "cover",
                          borderRadius: "4px",
                        }}
                      />
                      {/* Teks Judul dan Tahun */}
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <span
                          style={{
                            fontWeight: 600,
                            fontSize: "0.95rem",
                            color: "var(--text-primary)",
                          }}
                        >
                          {movie.title}
                        </span>
                        <span
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--text-muted)",
                          }}
                        >
                          Movie •{" "}
                          {movie.release_date
                            ? movie.release_date.substring(0, 4)
                            : "N/A"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 🔻 Tombol View All Results 🔻 */}
                <div
                  onClick={handleFullSearch}
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    cursor: "pointer",
                    background: "rgba(0,0,0,0.2)",
                    borderTop: "1px solid var(--border-subtle)",
                    color: "var(--accent-gold)",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px", // 👈 Sedikit dilebarkan biar proporsional
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "rgba(0,0,0,0.4)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "rgba(0,0,0,0.2)")
                  }
                >
                  View All Results
                  {/* 👇 THE FIX: Ganti SVG lama dengan tag img ini 👇 */}
                  <img
                    src={ViewAllIcon}
                    alt="View All Results"
                    style={{
                      width: "18px", // Sesuaikan ukurannya kalau dirasa kurang besar/kecil
                      height: "18px",
                      objectFit: "contain",
                    }}
                  />
                </div>
              </>
            ) : (
              <p
                style={{
                  padding: "15px",
                  textAlign: "center",
                  color: "var(--text-muted)",
                  margin: 0,
                }}
              >
                No results found.
              </p>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
