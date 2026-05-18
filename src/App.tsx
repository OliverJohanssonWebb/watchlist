import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import MoviePage from './Pages/MoviesPage/MoviesPage';
import SeriesPage from './Pages/SeriesPage/SeriesPage';
import Watchlist from './Pages/Watchlist/Watchlist';
import { useState } from 'react';
import HomePage from './Pages/HomePage/HomePage';


function App() {
    const [page, setPage ] = useState('home');
    return (
        <div>
              <Header setPage={setPage} />
              
            {page === 'home' && <HomePage />}
            {page === 'movies' && <MoviePage />}
            {page === 'series' && <SeriesPage />}
            {page === 'watchlist' && <Watchlist />}
            <Footer />
        </div>
    );
}

export default App;


