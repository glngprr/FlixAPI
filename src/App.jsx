import { useState, useEffect, useCallback } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";
import Skeleton from "./components/Skeleton";
import Hero from "./components/Hero";
import MovieDetails from "./pages/MovieDetails";
import Footer from "./components/Footer";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [topRated, setTopRated] = useState([]); // 👈 Hanya Top Rated yang tersisa

  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const navigate = useNavigate();

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const BASE_URL = "https://api.themoviedb.org/3";

  const fetchAllMovies = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setIsSearching(false);
    try {
      // 👈 THE FIX: Hanya fetch 2 endpoint secara paralel
      const [trendingRes, topRatedRes] = await Promise.all([
        fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`),
        fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`),
      ]);

      if (!trendingRes.ok || !topRatedRes.ok) {
        throw new Error("Failed to fetch movie data.");
      }

      const trendingData = await trendingRes.json();
      const topRatedData = await topRatedRes.json();

      setMovies(trendingData.results);
      setTopRated(topRatedData.results.slice(0, 10));
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [API_KEY, BASE_URL]);

  const searchMovies = async (e, forceTrending = false) => {
    if (e) e.preventDefault();
    navigate("/");

    if (forceTrending || !searchQuery.trim()) {
      fetchAllMovies();
      setSearchQuery("");
      return;
    }

    setIsLoading(true);
    setError(null);
    setIsSearching(true);
    try {
      const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${searchQuery}`,
      );
      if (!response.ok) throw new Error("Failed to search movies.");
      const data = await response.json();
      setMovies(data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllMovies();
  }, [fetchAllMovies]);

  const featuredMovie = movies.length > 0 ? movies[0] : null;
  const gridMovies = isSearching ? movies : movies.slice(1, 11);

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchMovies={searchMovies}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              {!isSearching && !isLoading && !error && featuredMovie && (
                <Hero movie={featuredMovie} />
              )}

              <main style={{ minHeight: "80vh", paddingBottom: "4rem" }}>
                {/* SKENARIO 1: HOMEPAGE (MENGGUNAKAN HORIZONTAL ROWS) */}
                {!isSearching && !isLoading && !error && (
                  <>
                    {/* ROW 1: TRENDING */}
                    <div
                      style={{
                        padding: "2.5rem 5% 0 5%",
                        position: "relative",
                        zIndex: 5,
                      }}
                    >
                      <h2
                        style={{
                          fontSize: "1.8rem",
                          fontWeight: 700,
                          borderLeft: "4px solid var(--accent-gold)",
                          paddingLeft: "12px",
                        }}
                      >
                        Top Picks For You
                      </h2>
                    </div>
                    <div className="movie-row">
                      {gridMovies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                      ))}
                    </div>

                    {/* ROW 2: TOP RATED */}
                    {topRated.length > 0 && (
                      <>
                        <div
                          style={{
                            padding: "1rem 5% 0 5%",
                            position: "relative",
                            zIndex: 5,
                          }}
                        >
                          <h2
                            style={{
                              fontSize: "1.8rem",
                              fontWeight: 700,
                              borderLeft: "4px solid var(--accent-gold)",
                              paddingLeft: "12px",
                            }}
                          >
                            All-Time Masterpieces
                          </h2>
                        </div>
                        <div className="movie-row">
                          {topRated.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}

                {/* SKENARIO 2: SEARCH RESULTS (MENGGUNAKAN VERTICAL GRID) */}
                {isSearching && (
                  <>
                    <div style={{ padding: "2.5rem 5% 1.5rem 5%" }}>
                      <h2
                        style={{
                          fontSize: "1.8rem",
                          fontWeight: 700,
                          borderLeft: "4px solid var(--accent-gold)",
                          paddingLeft: "12px",
                        }}
                      >
                        Search Results for "{searchQuery}"
                      </h2>
                    </div>

                    {!isLoading && !error && (
                      <div className="movie-grid">
                        {movies.length > 0 ? (
                          movies.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                          ))
                        ) : (
                          <div
                            style={{
                              gridColumn: "1 / -1",
                              textAlign: "center",
                              padding: "4rem",
                              color: "var(--text-muted)",
                            }}
                          >
                            <h2 style={{ fontSize: "1.5rem", fontWeight: 500 }}>
                              No movies found! Try another keyword. 🎬
                            </h2>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}

                {isLoading && (
                  <div className="movie-grid" style={{ marginTop: "2rem" }}>
                    {[...Array(10)].map((_, index) => (
                      <Skeleton key={index} />
                    ))}
                  </div>
                )}

                {error && (
                  <div
                    style={{
                      margin: "2rem 5%",
                      padding: "1rem",
                      background: "rgba(229,9,20,0.1)",
                      border: "1px solid rgba(229,9,20,0.2)",
                      borderRadius: "8px",
                      color: "var(--text-primary)",
                    }}
                  >
                    <p>⚠️ {error}</p>
                  </div>
                )}
              </main>
            </>
          }
        />

        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>

      <Footer />
    </div>
  );
}
