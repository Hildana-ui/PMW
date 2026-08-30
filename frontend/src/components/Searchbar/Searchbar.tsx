export default function Searchbar() {
    return (
        <>
            <div className="search-container">
                <form className="search-input" method="get" action="/search-results">
                    <label htmlFor="search" className="visually-hidden">Search</label>
                    <input type="search" id="search" name="search" placeholder="Search your watchlist..."></input>
                </form>

                <div className="search-results">
                    <div className="result-row">
                        <div className="result-row-left">
                            <span>icon</span>
                            <div className="result-info">
                                <span className="result-title">Result</span>
                                <div className="type-status">
                                    <span >Anime</span>
                                    <span>Series</span>
                                    <span>To Watch</span>
                                </div>
                            </div>
                        </div>

                        <div className="result-row-right">
                            <span className="star-rating">⭐⭐⭐⭐ ☆</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}