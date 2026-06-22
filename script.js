const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const movieContainer = document.querySelector("#movieContainer");

const lastMovie = localStorage.getItem("lastMovie");
if (lastMovie) {
  searchInput.value = lastMovie;
  searchMovie();
}
async function searchMovie() {
  try {
    movieContainer.innerHTML = `<div class="loader"></div>`;
    const movieName = searchInput.value.trim();
    localStorage.setItem("lastMovie", movieName);

    if (movieName === "") {
      movieContainer.innerHTML = "<h2>Please Enter a Movie</h2>";
      return;
    }

    const response = await fetch(
      `https://www.omdbapi.com/?apikey=cc59502d&s=${movieName}`,
    );
    const data = await response.json();
    console.log(data);

    movieContainer.innerHTML = "";
    if (data.Response === "False") {
      movieContainer.innerHTML = `<h2>Movie Not Found</h2>`;
      return;
    }

    data.Search.forEach((movie) => {
      const poster =
        movie.Poster === "N/A"
          ? "https://via.placeholder.com/300*450?text=No+image"
          : movie.Poster;
      movieContainer.innerHTML += `<div class="movie-card">
      
     
    <img src="${poster}" alt="${movie.Title}">
    <h3>${movie.Title}</h3>
    <p>${movie.Year}</p>
    </div>`;
    });
  } catch (error) {
    movieContainer.innerHTML = "<h2>Internet Connection Error</h2>";
    console.log(error);
  }
}
searchBtn.addEventListener("click", searchMovie);
