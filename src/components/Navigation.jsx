import { NavLink } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
    return (
        <nav className="navbar navbar-dark">
            <div className="container">

                <NavLink className="navbar-brand" to="/">
                    Movie<span>List</span>
                </NavLink>

                <ul className="navbar-nav flex-row flex-wrap gap-3">

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/" end>
                            Strona główna
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/movies">
                            Filmy
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/series">
                            Seriale
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/new">
                            Nowości
                        </NavLink>
                    </li>

                </ul>
            </div>
        </nav>
    );
}

export default Navigation;