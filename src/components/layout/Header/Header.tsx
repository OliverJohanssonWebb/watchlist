import './Header.module.css';

type HeaderProps = {
    setPage: (page: string) => void;
}


function Header({ setPage}: HeaderProps) { 
    return (
        <header>
            <h1>Watchlist</h1>
            <ul>
                <li>
                <button onClick={() => setPage('home')}>Home</button>
                </li>
                <li>
                    <button onClick={() => setPage('movies')}>Movies</button>
                </li>
                <li>
                    <button onClick={() => setPage('series')}>Series</button>
                </li>
                <li>
                    <button onClick={() => setPage('watchlist')}>Watchlist</button>
                </li>
            </ul>
        </header>
    )
}

export default Header;