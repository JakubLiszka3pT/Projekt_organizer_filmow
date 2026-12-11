import Navigation from './components/Navigation';
import './App.css';
import Footer from './components/Footer';
import { Outlet } from 'react-router-dom';

function App() {
    return (
        <div className="app">
            <Navigation />

            <main className="flex-grow-1">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default App;