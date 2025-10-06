const searchForm = document.getElementById('search-form');
const movieTitleInput = document.getElementById('movie-title');
const searchButton = document.getElementById('search-button');
const resultsSection = document.getElementById('results-section');

const API_KEY = '472464ce';
const API_URL = 'https://www.omdbapi.com/';

async function searchMovie(title) {
    showLoading();
    
    try {
        const url = `${API_URL}?t=${encodeURIComponent(title)}&apikey=${API_KEY}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.Response === 'False') {
            throw new Error(data.Error || 'Filme não encontrado');
        }
        
        displayMovie(data);
        
    } catch (error) {
        displayError(error.message);
    }
}

function showLoading() {
    resultsSection.innerHTML = `
        <div class="loading">
            <p>Buscando informações do filme...</p>
        </div>
    `;
}

function displayMovie(movie) {
    const year = movie.Year || 'N/A';
    const plot = movie.Plot || 'Sinopse não disponível.';
    const poster = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/2c3e50/ecf0f1?text=Poster+Não+Disponível';
    
    resultsSection.innerHTML = `
        <div class="movie-card">
            <div class="movie-poster">
                <img src="${poster}" alt="Pôster do filme ${movie.Title}">
            </div>
            <div class="movie-info">
                <h2 class="movie-title">${movie.Title}</h2>
                <span class="movie-year">${year}</span>
                <p class="movie-plot">${plot}</p>
                
                <div class="movie-details">
                    <div class="detail-item">
                        <span class="detail-label">Diretor</span>
                        <span class="detail-value">${movie.Director || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Atores</span>
                        <span class="detail-value">${movie.Actors || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Gênero</span>
                        <span class="detail-value">${movie.Genre || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Duração</span>
                        <span class="detail-value">${movie.Runtime || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Classificação</span>
                        <span class="detail-value">${movie.Rated || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Avaliação IMDb</span>
                        <span class="detail-value">${movie.imdbRating || 'N/A'}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function displayError(message) {
    if (message.includes('Movie not found') || message.includes('Filme não encontrado')) {
        resultsSection.innerHTML = `
            <div class="not-found-message">
                <p>Filme não encontrado! Tente outro título.</p>
            </div>
        `;
    } else {
        resultsSection.innerHTML = `
            <div class="error-message">
                <p>${message}</p>
                <p>Tente novamente mais tarde.</p>
            </div>
        `;
    }
}

searchForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const title = movieTitleInput.value.trim();
    
    if (title) {
        searchMovie(title);
    }
});

window.addEventListener('DOMContentLoaded', () => {
    movieTitleInput.focus();
});
