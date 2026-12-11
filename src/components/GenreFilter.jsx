import { useState, useEffect } from 'react';

function GenreFilter({ apiKey, type, genre, setGenre }) {
    const [genres, setGenres] = useState([]);

    async function getGenres() {
        const response = await fetch(
            `https://api.themoviedb.org/3/genre/${type}/list?api_key=${apiKey}&language=pl`
        );
        const data = await response.json();
        setGenres(data.genres);
    }

    useEffect(() => {
        getGenres();
    }, [type]);

    return (
        <div className="mb-4">
            <h4>Gatunek</h4>

            <select className="form-select" value={genre} onChange={(event) => setGenre(event.target.value)}>
                <option value="">Wszystkie gatunki</option>
                {genres.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.name}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default GenreFilter;