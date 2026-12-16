const API_KEY = "28962c07";
const BASE_URL = "https://www.omdbapi.com/";
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const movieResults = document.getElementById("movie-results");
const loading = document.getElementById("loading");
const statusMessage = document.getElementById("status-message");
const typeFilter = document.getElementById("type-filter");
const sortFilter = document.getElementById("sort-filter");

let movies = [];

searchForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    searchMovies(searchTerm);
  }
});

async function searchMovies(searchTerm) {

  loading.classList.remove("hidden");
  movieResults.innerHTML = "";
  statusMessage.textContent = "";

  try {

    const params = new URLSearchParams({
      apikey: API_KEY,
      s: searchTerm
    });

    const response = await fetch(`${BASE_URL}?${params}`);
    const data = await response.json();

    if (data.Response === "True") {
      movies = data.Search;
      displayMovies();

    } else {
      movies = [];
      statusMessage.textContent =
        data.Error || "No movies found.";
    }

  } catch (error) {

    statusMessage.textContent =
      "Something went wrong. Please try again.";

    console.error("API Error:", error);

  } finally {

    loading.classList.add("hidden");

  }
}

function displayMovies() {
  movieResults.innerHTML = "";
  let filteredMovies = [...movies];
  const selectedType = typeFilter.value;
  if (selectedType !== "all") {
    filteredMovies = filteredMovies.filter(movie =>
      movie.Type === selectedType
    );
  }

  const sortValue = sortFilter.value;
  if (sortValue === "title") {
    filteredMovies.sort((a, b) =>
      a.Title.localeCompare(b.Title)
    );

  } else if (sortValue === "year-new") {

    filteredMovies.sort((a, b) =>
      parseInt(b.Year) - parseInt(a.Year)
    );

  } else if (sortValue === "year-old") {

    filteredMovies.sort((a, b) =>
      parseInt(a.Year) - parseInt(b.Year)
    );

  }

  if (filteredMovies.length === 0) {

    statusMessage.textContent =
      "No movies match your filter.";

    return;
  }

  statusMessage.textContent =
    `${filteredMovies.length} results found.`;

  filteredMovies.forEach(movie => {
    const card = document.createElement("article");
    card.classList.add("movie-card");

    const poster =
      movie.Poster && movie.Poster !== "N/A"
        ? movie.Poster
        : "https://placehold.co/300x450?text=No+Poster";
        
    card.innerHTML = `
      <img src="${poster}" alt="${movie.Title} poster">

      <div class="movie-info">
        <h3>${movie.Title}</h3>
        <p>Year: ${movie.Year}</p>
        <p>Type: ${movie.Type}</p>
      </div>
    `;
    movieResults.appendChild(card);
  });
}

typeFilter.addEventListener("change", displayMovies);
sortFilter.addEventListener("change", displayMovies);

function loadRandomMovies() {
  const searchTerms = [
    "Scary", "Marvel", "Batman", "Action", "Romance",
  ];

  const randomIndex = Math.floor(
    Math.random() * searchTerms.length
  );

  searchMovies(searchTerms[randomIndex]);
}

loadRandomMovies();