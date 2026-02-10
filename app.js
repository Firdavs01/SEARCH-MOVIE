"use strict"

const inputSearchBtn = document.querySelector('#input')
const buttonSearchBtn = document.querySelector('#button')

const API_KEY = 'твой_ключ_сюда';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500'; // для постеров

async function searchMovies(query) {
    const valueOfInput = inputSearchBtn.value

    try {
        const response = await fetch(API_KEY)
        const data = await response.json()
    }
}