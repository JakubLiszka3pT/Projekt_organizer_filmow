import { Link } from 'react-router-dom';
import './FilmCard.css';

function FilmCard({ movie, type = 'movie', fromNew = false }) {

    const title = movie.title || movie.name;
    const date = movie.release_date || movie.first_air_date;
    const poster = 'https://image.tmdb.org/t/p/w500' + movie.poster_path;

    let link = '/movies/' + movie.id;

    if (type === 'tv') {
        link = '/series/' + movie.id;
    }

    return (
        <div className="card movie-card h-100">
            {movie.poster_path && (
                <img src={poster} alt={title} className="card-img-top"/>
            )}

            {!movie.poster_path && <p>Brak plakatu</p>}

            <div className="card-body">
                <h5>{title}</h5>
                <p>Data premiery: {date}</p>
                <p>Ocena: {movie.vote_average}/10</p>
                <Link to={link} state={{ fromNew: fromNew }} className="btn btn-danger">Szczegóły</Link>
            </div>

        </div>
    );
}

export default FilmCard;