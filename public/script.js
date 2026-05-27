const API_KEY = "7ba7382c5d687af7217d3a6f4823623c";
const movieList = document.getElementById("movie-list");
const message = document.getElementById("message");
const searchInput = document.getElementById("search");
const btnSearch = document.getElementById("btnSearch");
const API_URL = "https://api.themoviedb.org/3/movie/top_rated";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

async function fetchMovies(query = "") {
    showMessage("Carregando filmes...");
    try {
        let url = API_URL;
        const response = await fetch(url);
        const data = await response.json();
        showMessage("");
        return data.results;
    } catch (error) {
        showMessage("Erro ao carregar os filmes.");
        console.error("Erro:", error);
        return [];
    }
}