import { useState, useEffect } from 'react';
import FilmCard from '../components/FilmCard';
import GenreFilter from '../components/GenreFilter';

function Series() {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;

    const [series, setSeries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(0);
    const [genre, setGenre] = useState('');

    async function getSeries(pageNumber) {
        setLoading(true);
        setError('');

        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/discover/tv?api_key=${apiKey}&language=pl-PL&watch_region=PL&with_watch_monetization_types=flatrate&page=${pageNumber}&with_genres=${genre}`
            );

            if (response.ok === false) {
                throw new Error();
            }

            const data = await response.json();

            if (pageNumber === 1) {
                setSeries(data.results);
            } else {
                const newSeries = data.results.filter(
                    show => !series.some(
                        oldShow => oldShow.id === show.id
                    )
                );
                setSeries(series.concat(newSeries));
            }
            setPage(pageNumber);
        } catch {
            setError('Błąd pobierania danych');
        }
        setLoading(false);
    }

    useEffect(() => {
        getSeries(1);
    }, [genre]);

    return (
        <div className="container-fluid py-4 px-4">
            <h1 className="text-center mb-4">Lista seriali</h1>
            <div className="row">
                <div className="col-xl-2">
                    <GenreFilter apiKey={apiKey} type="tv" genre={genre} setGenre={setGenre} />
                </div>

                <div className="col-xl-8">
                    {loading === true && <p>Ładowanie seriali...</p>}
                    {error !== '' && <p className="text-danger">{error}</p>}
                    {loading === false && error === '' && series.length === 0 && (
                        <p>Brak seriali.</p>
                    )}

                    <div className="row g-4">
                        {series.map((show) => (
                            <div className="col-6 col-xl-3" key={show.id}>
                                <FilmCard movie={show} type="tv" />
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-4">
                        <button className="btn btn-danger" onClick={() => getSeries(page + 1)} disabled={loading}>
                            Pokaż więcej
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Series;