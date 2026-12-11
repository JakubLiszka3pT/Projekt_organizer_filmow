import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import WatchProviders from '../components/WatchProviders';
import './detailsStyle.css';

function SeriesDetails() {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    const { id } = useParams();

    const [series, setSeries] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function getSeries() {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/tv/${id}?api_key=${apiKey}&language=pl-PL`
            );
            const data = await response.json();
            if (response.ok) {
                setSeries(data);
            } else {
                setError('Błąd pobierania danych');
            }
        } catch {
            setError('Błąd połączenia');
        }
        setLoading(false);
    }

    useEffect(() => {
        getSeries();
    }, [id]);

    return (
        <div className="container py-4">
            <Link to="/series" className="btn btn-outline-light mb-4">
                Powrót do seriali
            </Link>

            {loading === true && <p>Ładowanie serialu...</p>}

            {error !== '' && <p>{error}</p>}

            {loading === false && error === '' && series !== null && (
                <div className="row movie-details">

                    <div className="col-md-4">
                        {series.poster_path && ( <img src={'https://image.tmdb.org/t/p/w500' + series.poster_path} alt={series.name} className="details-poster"/> )}

                        {!series.poster_path && <p>Brak plakatu</p>}
                    </div>

                    <div className="col-md-8">
                        <h1>{series.name}</h1>
                        <p>Oryginalny tytuł: {series.original_name}</p>
                        <p>Data pierwszej emisji: {series.first_air_date}</p>
                        <p>Liczba sezonów: {series.number_of_seasons}</p>
                        <p>Liczba odcinków: {series.number_of_episodes}</p>
                        <p>Status produkcji: {series.status}</p>
                        <p>Ocena TMDB: {series.vote_average.toFixed(1)}/10</p>
                        <h4>Gatunki</h4>
                        {series.genres.map((genre) => (
                            <span className="badge bg-secondary me-2" key={genre.id}>{genre.name}</span>
                        ))}
                        <h4 className="mt-4">Opis serialu</h4>
                        <p>{series.overview || 'Brak opisu serialu.'}</p>
                        <WatchProviders id={id} type="tv" />

                    </div>
                </div>
            )}
        </div>
    );
}

export default SeriesDetails;