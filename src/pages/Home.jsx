import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import FilmCard from '../components/FilmCard';
import SearchBar from '../components/SearchBar';
import './Home.css';

function Home() {
   const apiKey = import.meta.env.VITE_TMDB_API_KEY;

    const [movies, setMovies] = useState([]);
    const [series, setSeries] = useState([]);
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function getPopular() {
        try {
            const moviesResponse = await fetch(
                `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}&language=pl-PL`
            );
            const seriesResponse = await fetch(
                `https://api.themoviedb.org/3/trending/tv/week?api_key=${apiKey}&language=pl-PL`
            );
            const moviesData = await moviesResponse.json();
            const seriesData = await seriesResponse.json();
            setMovies(moviesData.results.slice(0, 4));
            setSeries(seriesData.results.slice(0, 4));

        } catch {
            setError('Błąd pobierania danych');
        }
        setLoading(false);
    }

    useEffect(() => {
        getPopular();
    }, []);

    return (
        <div className="home">
            <section className="hero">
                <div className="container">
                    <h1>Świat filmów i seriali</h1>
                    <p>
                        Odkrywaj nowe produkcje i sprawdzaj,
                        gdzie możesz je obejrzeć.
                    </p>
                </div>
            </section>
            <SearchBar query={query} setQuery={setQuery} apiKey={apiKey}/>

            {query.trim().length < 2 && (
                <div className="container py-4">
                    {loading && <p>Ładowanie...</p>}
                    {error && <p className="text-danger">{error}</p>}
                    <h2 className="mb-4">
                        Popularne filmy w tym tygodniu
                    </h2>
                    <div className="row g-4">
                        {movies.map((movie) => (
                            <div className="col-md-6 col-xl-3" key={movie.id}>
                                <FilmCard movie={movie} />
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-4">
                        <Link to="/movies" className="btn btn-danger">
                            Zobacz więcej filmów
                        </Link>
                    </div>

                    <h2 className="mt-5 mb-4">
                        Popularne seriale w tym tygodniu
                    </h2>

                    <div className="row g-4">
                        {series.map((show) => (
                            <div className="col-md-6 col-xl-3" key={show.id}>
                                <FilmCard movie={show} type="tv" />
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-4">
                        <Link to="/series" className="btn btn-danger">
                            Zobacz więcej seriali
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Home;