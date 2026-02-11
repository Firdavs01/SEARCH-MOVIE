"use strict"

const inputSearchBtn = document.querySelector('#inputSearch')
const buttonSearchBtn = document.querySelector('#button')

const API_KEY = '7ef7e21f-08a4-4790-8147-3aea00d06a46';
const BASE_URL = 'https://kinopoiskapiunofficial.tech/api/v2.2/films/collections?type=TOP_POPULAR_MOVIES&page=1';
const IMG_URL = 'https://image.tmdb.org/t/p/w500'; // для постеров

async function searchMovies(query) {
    try {
        const response = await fetch(`${BASE_URL}?keyword=${query}`, {
            headers:{
                'X-API-KEY': API_KEY,
                'Content-Type': 'application/json' 
            }
        })
        if (!response.ok) {
            throw new Error("Ошибка запроса!!!")
        }

        const data = await response.json()
        console.log(data)
        return data
    } catch(err) {
        console.log(err)
    }
}

buttonSearchBtn.addEventListener("click", () => {
    const query = inputSearchBtn.value
    searchMovies(query)
})