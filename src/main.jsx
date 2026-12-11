import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';
import Home from './pages/Home.jsx';
import Movies from './pages/Movies.jsx';
import Series from './pages/Series.jsx';
import New from './pages/New.jsx';
// import Watchlist from './pages/Watchlist.jsx';
import MovieDetails from './pages/Moviedetails.jsx';
import SeriesDetails from './pages/SeriesDetails.jsx';
import Contact from './pages/Contact.jsx';

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'movies',
                element: <Movies />
            },
            {
                path: 'series',
                element: <Series />
            },
            {
                path: 'new',
                element: <New />
            },
            // {
            //     path: 'watchlist',
            //     element: <Watchlist /> nie zrobione
            // },
            {
                path: 'movies/:id',
                element: <MovieDetails />
            },
            {
                path: 'series/:id',
                element: <SeriesDetails />
            },
            {
                path: 'contact',
                element: <Contact />
            },
        ]
    }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
);