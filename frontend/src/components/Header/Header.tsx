interface HeaderProps {
    status?: string;
}

export default function Header({ status }: HeaderProps){
    return (
        <>
            <div className="header">
                <div className="header-left">
                    <div className="header-title">My Watchlist</div>
                    <div className="header-icon">icon</div>
                    <div className="header-status">
                        {status === "watched" && <span>Watched</span> }
                        { status === "watching" && <span>Watching</span> }
                        { status === "to-watch" && <span>To Watch</span>}
                        { status === "dropped" && <span>Dropped</span> }
                    </div>
                </div>


                <div className="header-right">
                    <div className="header-select-dropdown">
                        <select>
                            <option value="All">All</option>
                            <option value="Movies">Movies</option>
                            <option value="Series">Series</option>
                        </select>
                    </div>
                    <button className="header-search-btn">icon</button>
                    <button className="header-plus-btn">icon</button>
                </div>
            </div>
        </>
    )
}