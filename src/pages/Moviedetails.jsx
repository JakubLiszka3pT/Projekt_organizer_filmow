import { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import WatchProviders from '../components/WatchProviders';
import './detailsStyle.css';

function MovieDetails() {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    const { id } = useParams();
    const location = useLocation();

    let backLink = '/movies';
    let backText = 'Powrót do filmów';
    let showProviders = true;

    if (location.state && location.state.fromNew === true) {
        backLink = '/new';
        backText = 'Powrót do nowości';
        showProviders = false;
    }

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function getMovie() {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=pl-PL`
            );
            const data = await response.json();
            if (response.ok) {
                setMovie(data);
            } else {
                setError('Błąd pobierania danych');
            }
        } catch {
            setError('Błąd połączenia');
        }
        setLoading(false);
    }

    useEffect(() => {
        getMovie();
    }, [id]);

    return (
        <div className="container py-4">
            <Link to={backLink} className="btn btn-outline-light mb-4">
                {backText}
            </Link>

            {loading === true && <p>Ładowanie filmu...</p>}
            {error !== '' && <p>{error}</p>}
            {loading === false && error === '' && movie !== null && (
                <div className="row movie-details">

                    <div className="col-md-4">
                        {movie.poster_path && (
                            <img
                                src={'https://image.tmdb.org/t/p/w500' + movie.poster_path}
                                alt={movie.title}
                                className="details-poster"/> )}
                        {!movie.poster_path && <p>Brak plakatu</p>}
                    </div>

                    <div className="col-md-8">
                        <h1>{movie.title}</h1>
                        <p>Oryginalny tytuł: {movie.original_title}</p>
                        <p>Data premiery: {movie.release_date}</p>
                        <p>Czas trwania: {movie.runtime} min</p>
                        <p>Ocena TMDB: {movie.vote_average.toFixed(1)}/10</p>
                        <h4>Gatunki</h4>
                        {movie.genres.map((genre) => (
                            <span className="badge bg-secondary me-2" key={genre.id}>{genre.name}</span>
                        ))}
                        <h4 className="mt-4">Opis filmu</h4>
                        <p>{movie.overview || 'Brak opisu filmu.'}</p>
                        {showProviders === true && <WatchProviders id={id} type="movie" />}

                    </div>
                </div>
            )}
        </div>
    );
}

export default MovieDetails;