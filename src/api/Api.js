import axios from "axios";




export const moviesData = async () => {
  const cachedMovies = localStorage.getItem("movies");

  if (cachedMovies) {
    return { data: { data: JSON.parse(cachedMovies) } };
  } else {
    const res = await axios.get("https://jsonfakery.com/movies/paginated");
    localStorage.setItem("movies", JSON.stringify(res.data.data));
    return res;
  }
};
