export default function ContentInfo() {
    return (
        <>
            <div className="content-info-container">
                <div className="watch-status">
                    <button className="watched">Watched</button>
                    <button className="watching">Watching</button>
                    <button className="to-watch">To Watch</button>
                    <button className="dropped">Dropped</button>
                </div>
                <div className="star-rating">
                    <button>star</button>
                    <button>star</button>
                    <button>star</button>
                    <button>star</button>
                    <button>star</button>
                </div>
                <div className="content-span">
                    <span>3 seasons</span>
                    <span>24 episodes</span>
                </div>
            </div>
                
        </>
    )
}