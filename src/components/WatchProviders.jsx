import { useState, useEffect } from 'react';
import './WatchProviders.css';

function WatchProviders({ id, type }) {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;

    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function getProviders() {
        setLoading(true);
        setError('');
        setProviders([]);

        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/${type}/${id}/watch/providers?api_key=${apiKey}`
            );

            if (response.ok === false) {
                throw new Error();
            }

            const data = await response.json();

            if (data.results.PL && data.results.PL.flatrate) {
                setProviders(data.results.PL.flatrate);
            }

        } catch {
            setError('Błąd pobierania danych');
        }

        setLoading(false);
    }

    useEffect(() => {
        getProviders();
    }, [id, type]);

    return (
        <div className="watch-providers mt-4">

            <h3>Gdzie obejrzeć?</h3>
            <p>Dostępność w Polsce w ramach abonamentu</p>

            {loading === true && <p>Ładowanie...</p>}

            {error !== '' && <p>{error}</p>}

            {loading === false && error === '' && providers.length === 0 && (
                <p>Brak informacji o dostępności w abonamencie.</p>
            )}

            <div className="d-flex flex-wrap gap-3">
                {providers.map((provider) => (
                    <div className="provider" key={provider.provider_id}>

                        <img src={'https://image.tmdb.org/t/p/w185' + provider.logo_path}
                             alt={provider.provider_name}/>

                        <p>{provider.provider_name}</p>

                    </div>
                ))}
            </div>

            <small>Źródło danych: JustWatch</small>

        </div>
    );
}

export default WatchProviders;