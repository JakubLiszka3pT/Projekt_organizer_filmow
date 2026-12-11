import { useState, useEffect } from 'react';
import FilmCard from './FilmCard';

function SearchBar({ query, setQuery, apiKey }) {

    const [catalog, setCatalog] = useState([]);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [catalogLoading, setCatalogLoading] = useState(true);
    const [error, setError] = useState('');

    async function getCatalog() {
        const productions = [];

        try {
            for (const type of ['movie', 'tv']) {
                for (let page = 1; page <= 10; page++) {
                    const response = await fetch(
                        `https://api.themoviedb.org/3/discover/${type}?api_key=${apiKey}&language=pl-PL&sort_by=vote_count.desc&page=${page}`
                    );

                    if (response.ok === false) {
                        throw new Error();
                    }

                    const data = await response.json();

                    for (const item of data.results) {
                        item.media_type = type;
                        productions.push(item);
                    }
                }
            }

        } catch {
            console.log('Błąd pobierania katalogu');
        }

        setCatalog(productions);
        setCatalogLoading(false);
    }

    useEffect(() => {
        getCatalog();
    }, []);

    useEffect(() => {
        setResults([]);
        setError('');

        if (query.trim().length < 2) {
            setLoading(false);
            return;
        }

        setLoading(true);
        let active = true;

        async function searchProductions() {
            let items = [];
            let message = '';

            try {
                const response = await fetch(
                    `https://api.themoviedb.org/3/search/multi?api_key=${apiKey}&language=pl-PL&query=${encodeURIComponent(query.trim())}`
                );
                if (response.ok === false) {
                    throw new Error();
                }
                const data = await response.json();
                items = data.results.filter(
                    item => item.media_type === 'movie'
                    || item.media_type === 'tv'
                );
            } catch {
                message = 'Błąd wyszukiwania';
            }
            if (active === true) {
                setResults(items);
                setError(message);
                setLoading(false);
            }
        }
        searchProductions();

        return () => {
            active = false;
        };

    }, [query]);

    const text = query.trim().toLowerCase();

    const matching = [];

    for (const item of catalog) {
        const title = item.title || item.name || '';
        const originalTitle = item.original_title || item.original_name || '';

        if (title.toLowerCase().includes(text) || originalTitle.toLowerCase().includes(text)) {
            matching.push(item);
        }
    }

    const finalResults = [];
    const allResults = matching.concat(results);

    for (const item of allResults) {
        const exists = finalResults.some(
            oldItem => oldItem.id === item.id
            && oldItem.media_type === item.media_type
        );

        if (exists === false) {
            finalResults.push(item);
        }
    }
    return (
        <div className="container pt-4">

            <div className="d-flex gap-2 mb-4">
                <input type="text"
                    className="form-control"
                    placeholder="Wpisz tytuł filmu lub serialu..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />

                <button className="btn btn-outline-light" onClick={() => setQuery('')}>
                    Wyczyść
                </button>
            </div>

            {text.length >= 2 && (
                <div>
                    <h2 className="mb-4">Wyniki wyszukiwania</h2>

                    {(loading === true || catalogLoading === true) && (
                        <p>Wyszukiwanie...</p>
                    )}

                    {error !== '' && <p>{error}</p>}

                    {loading === false && catalogLoading === false
                        && error === '' && finalResults.length === 0 && (
                        <p>Nie znaleziono żadnych produkcji.</p>
                    )}

                    <div className="row g-4">
                        {finalResults.map((item) => (
                            <div className="col-md-6 col-xl-3" key={item.media_type + item.id}>
                                <FilmCard movie={item} type={item.media_type} />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default SearchBar;