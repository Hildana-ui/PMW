export default function ContentDescription() {
    return (
        <>
            <div className="content-description-container">
                <div className="content-description-left">
                    <button className="back-btn">Back</button>
                    <span className="content-poster">img</span>
                </div>

                <div className="content-description-right">
                    <div className="media-content-type">
                        <span className="content-type">Content Type</span>
                        <span className="media-type">Media Type</span>
                    </div>
                    <div className="content-title">Title</div>
                    <div className="content-description">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad 
                        minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
                        dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </div>
                    <div className="content-genre-wrapper">
                        <span className="content-genre-title">Genre</span>
                        <div className="content-genre">
                            <span>genre</span>
                            <span>genre</span>
                            <span>genre</span>
                        </div>
                    </div>
                    <div className="content-tone-wrapper">
                        <span className="content-tone-title">Tone</span>
                        <div className="content-tone">
                            <span>tone</span>
                            <span>tone</span>
                            <span>tone</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}