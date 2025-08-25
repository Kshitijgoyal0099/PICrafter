import React, { useEffect, useState, useContext } from "react";
import "./search.css";
import imgLogo from "../../assets/LogoPICrafter.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ImageTile from "./imageTile";
import axios from "axios";
import ParticlesBackground from "../shared/particlesBackground";
import ParticlesBackgroundDark from "../shared/particlesBackgroundDark";
import NoResults from "./noResult";
import Masonry from "react-masonry-css";
import { ThemeContext } from "../../context/ThemeContext";
import Pagination from "./Pagination";

function Search() {
  const breakPointColumnsObject = {
    default: 6,
    1940: 5,
    1620: 4,
    1300: 3,
    980: 2,
    660: 1,
  };

  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get("q");

  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const [inputvalue, setInputValue] = useState(query || "");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (query) {
      setLoading(true);
      axios
        .get(`https://api.unsplash.com/search/photos`, {
          params: {
            query: query,
            per_page: 20,
            page: page,
            client_id: process.env.REACT_APP_UNSPLASH_API_KEY,
          },
        })
        .then((res) => {
          setResults(res.data.results);
          setTotalPages(res.data.total_pages);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching images.", error);
        });
    }
  }, [query, page]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputvalue.trim() !== "") {
      navigate(`/search?q=${inputvalue}`);
    }
  };

  return (
    <>
      <div className="searchPage">
        <div className="searchHeader">
          <Link to="/home">
            <img src={imgLogo} className="searchLogo" alt="PICrafter Logo" />
          </Link>
          <form className="searchForm" onSubmit={handleSubmit}>
            <input
              type="text"
              value={inputvalue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search for images..."
              className="searchInput"
            />
            <button type="submit" className="searchButton">
              Search
            </button>
          </form>
          <button
            className="darkToggle"
            onClick={toggleDarkMode}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
        {darkMode ? <ParticlesBackgroundDark /> : <ParticlesBackground />}

        {loading ? (
          <div className="loading-spinner"></div>
        ) : results.length > 0 ? (
          <>
            <div className="tile-container">
              <Masonry
                breakpointCols={breakPointColumnsObject}
                className="my-masonry-grid"
                columnClassName="my-masonry-grid_column"
              >
                {results.map((img) => (
                  <ImageTile key={img.id} image={img} />
                ))}
              </Masonry>
            </div>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        ) : (
          // <h2 className="noResultsText">Loading or No Results Found</h2>
          <NoResults query={query} />
        )}
      </div>
    </>
  );
}

export default Search;
