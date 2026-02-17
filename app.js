//
"use strict";

const inputSearchBtn = document.querySelector("#inputSearch");
const buttonSearchBtn = document.querySelector("#button");

const cartContainerElement = document.querySelector("#cartContainer");

const API_KEY = "7ef7e21f-08a4-4790-8147-3aea00d06a46";
const BASE_URL =
  "https://kinopoiskapiunofficial.tech/api/v2.1/films/search-by-keyword";

async function searchMovies(query) {
  try {
    const response = await fetch(`${BASE_URL}?keyword=${query}`, {
      headers: {
        "X-API-KEY": API_KEY,
      },
    });

    if (!response.ok) {
      console.log("Статус:", response.status);
      throw new Error("Ошибка запроса");
    }

    const data = await response.json();
    console.log("Фильмы:", data);
    renderMovies(data.films);
  } catch (err) {
    console.log("Ошибка:", err);
  }
}

async function getMoviesDetails(movieId) {
  try {
    const response = await fetch(`https://kinopoiskapiunofficial.tech/api/v2.2/films/${movieId}`, {
      headers: {
        "X-API-KEY": API_KEY
      }
    })

    if (!response.ok) {
      throw new Error("Error: Sorry server so stupid lol!!!")
    }

    const data = await response.json()
    // renderMovieDetails(data)
    console.log(data)
    return data
  } catch(err) {
    console.log("Error: ", err)
  }
}

function renderMovies(movies) {
  cartContainerElement.innerHTML = "";

  movies.forEach((movie) => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h3>${movie.nameRu || movie.nameEn || movie.nameOriginal}</h3>
      <p>
          ${movie.rating || "НЕТ"}
      </p>
      <p>${movie.year || "-"}</p>
      
    `;

    div.addEventListener("click", () => {
      getMoviesDetails(movie.filmId)
    })  

    cartContainerElement.appendChild(div);
  });
}

buttonSearchBtn.addEventListener("click", () => {
  const query = inputSearchBtn.value.trim();
  if (query) {
    searchMovies(query);
  }
});

inputSearchBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const query = inputSearchBtn.value.trim();
    if (query) {
      searchMovies(query);
    }
  }
});