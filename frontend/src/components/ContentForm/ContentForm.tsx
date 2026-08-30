import { useState } from "react";
import MediaSpan from "../MediaSpan/MediaSpan";
import Filter from "../Filter/Filter";
import Status from "../Status/Status";
import StarRating from "../StarRating/StarRating";

export default function ContentForm() {
    const [activeValueText, setActiveValueText] = useState<Record<string ,string|null>>({});


    function handleBtnClick(event : React.MouseEvent<HTMLSpanElement>) {
        const element = event.currentTarget;

        const group = element.getAttribute("data-group");
        const valueText = element.getAttribute("aria-valuetext");

        if(!valueText || !group) return;

        setActiveValueText((prevStates) => {
            const isAlreadyActive = prevStates[group] === valueText;

            return {
                ...prevStates,
                [group]: isAlreadyActive ? null : valueText
            }
        });
    }

    const currentMediaFormat = activeValueText["mediaFormat"];



    return (
        <>
            <div className="main-container">
                <div className="top-form">
                    <span>Add New Content</span>
                    <span className="content-form-cancel-btn">X</span>
                </div>

                <div className="form-container">
                    <form action="/add-new-list" method="post">
                        <div className="content-info">
                            <div className="content-title">
                                <label htmlFor="title">*Title</label><br></br>
                                <input type="text" id="title" name="title" placeholder="Enter title..." required></input>
                            </div>
                            <div className="content-description">
                                <label htmlFor="description">Description</label>
                                <textarea id="description" name="description" placeholder="What is it about?..."></textarea>
                            </div>
                        </div>
                        <div className="types">
                            <div className="media-type">
                                <span>Media Type</span><br></br>
                                <div className="media-type-toggle-btn">
                                    <span role="button" tabIndex={0} data-group="mediaFormat"
                                    aria-valuetext="movie" aria-pressed={ activeValueText["mediaFormat"] === "movie" } 
                                    onClick={handleBtnClick}>
                                         Movie 
                                    </span>

                                    <span role="button" tabIndex={0} 
                                    aria-valuetext="series"  data-group="mediaFormat"
                                    aria-pressed={ activeValueText["mediaFormat"] === "series" } onClick={handleBtnClick}>
                                        Series 
                                    </span>
                                </div>
                            </div>
                            <div className="content-type">
                                <label htmlFor="content-type">Content Type</label><br></br>
                                <select id="content-type" name="content-type">
                                    <option value="anime">Anime</option>
                                    <option value="kdrama">Kdrama</option>
                                    <option value="western">Western</option>
                                </select>
                            </div>
                        </div>
                        <Status handleBtnClick={handleBtnClick} activeValueText={activeValueText}/>

                        <div className="content-additional-info">
                            <div className="poster-url">
                                <label htmlFor="url">Poster URL</label><br></br>
                                <input type="url" id="url" name="url" placeholder="https://example.com"></input>
                            </div>

                            <StarRating />

                            <MediaSpan mediaType={currentMediaFormat}/>

                            <Filter />

                        </div>
                        <div className="form-btns">
                            <button type="reset" className="submit-btn">Cancel</button>
                            <button type="submit" className="submit-btn">Add to Watchlist</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}