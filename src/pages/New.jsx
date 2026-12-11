import { useState, useEffect } from 'react';
import FilmCard from '../components/FilmCard';

function New() {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;

    const [nowPlaying, setNowPlaying] = useState([]);
    const [upcoming, setUpcoming] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function getNewMovies() {
        try {
            const nowPlayingResponse = await fetch(
                `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}&language=pl-PL&region=PL`
            );
            const upcomingResponse = await fetch(
                `https://api.themoviedb.org/3/movie/upcoming?api_key=${apiKey}&language=pl-PL&region=PL`
            );

            if (nowPlayingResponse.ok === false || upcomingResponse.ok === false) {
                throw new Error();
            }

            const nowPlayingData = await nowPlayingResponse.json();
            const upcomingData = await upcomingResponse.json();

            setNowPlaying(nowPlayingData.results.slice(0, 8));
            setUpcoming(upcomingData.results.slice(0, 8));

        } catch {
            setError('Błąd pobierania danych');
        }

        setLoading(false);
    }

    useEffect(() => {
        getNewMovies();
    }, []);

    return (
        <div className="container py-4">
            <h1>Nowości filmowe</h1>

            {loading === true && <p>Ładowanie filmów...</p>}

            {error !== '' && <p>{error}</p>}

            <h2 className="mt-4 mb-4">
                Aktualnie w kinach
            </h2>

            <div className="row g-4">
                {nowPlaying.map((movie) => (
                    <div className="col-md-6 col-xl-3" key={movie.id}>
                        <FilmCard movie={movie} fromNew={true} />
                    </div>
                ))}
            </div>

            <h2 className="mt-5 mb-4">
                Nadchodzące premiery
            </h2>

            <div className="row g-4">
                {upcoming.map((movie) => (
                    <div className="col-md-6 col-xl-3" key={movie.id}>
                        <FilmCard movie={movie} fromNew={true} />
                    </div>
                ))}
            </div>

        </div>
    );
}

export default New;