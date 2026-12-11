import { NavLink } from 'react-router-dom';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container-fluid">
                <div className="text-start">
                    <p>projekt szkolny</p>
                    <p>Źródło danych:
                        <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer"> TMDB</a> 
                    </p>
                    <p>
                        This page uses the TMDB API but is not
                        endorsed or certified by TMDB.
                    </p>
                    <NavLink to="/contact">
                        Kontakt
                    </NavLink>
                </div>
            </div>
        </footer>
    );
}

export default Footer;