import { useState, useEffect } from 'react';
import FilmCard from '../components/FilmCard';
import GenreFilter from '../components/GenreFilter';

function Movies() {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(0);
    const [genre, setGenre] = useState('');

    async function getMovies(pageNumber) {
        setLoading(true);
        setError('');

        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&language=pl-PL&watch_region=PL&with_watch_monetization_types=flatrate&page=${pageNumber}&with_genres=${genre}`
            );

            if (response.ok === false) {
                throw new Error();
            }
            const data = await response.json();

            if (pageNumber === 1) {
                setMovies(data.results);
            } else {
                const newMovies = data.results.filter(
                    movie => !movies.some(
                        oldMovie => oldMovie.id === movie.id
                    )
                );
                setMovies(movies.concat(newMovies));
            }
            setPage(pageNumber);
        } catch {
            setError('Błąd pobierania danych');
        }
        setLoading(false);
    }

    useEffect(() => {
        getMovies(1);
    }, [genre]);

    return (
        <div className="container-fluid py-4 px-4">
            <h1 className="text-center mb-4">Lista filmów</h1>
            <div className="row">
                <div className="col-xl-2">
                    <GenreFilter apiKey={apiKey} type="movie" genre={genre} setGenre={setGenre} />
                </div>

                <div className="col-xl-8">
                    {loading === true && <p>Ładowanie filmów...</p>}
                    {error !== '' && <p className="text-danger">{error}</p>}
                    {loading === false && error === '' && movies.length === 0 && (
                        <p>Brak filmów.</p>
                    )}

                    <div className="row g-4">
                        {movies.map((movie) => (
                            <div className="col-6 col-xl-3" key={movie.id}>
                                <FilmCard movie={movie} />
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-4">
                        <button className="btn btn-danger" onClick={() => getMovies(page + 1)} disabled={loading}>
                            Pokaż więcej
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Movies;