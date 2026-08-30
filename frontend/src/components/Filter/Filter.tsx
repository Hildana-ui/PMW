import React, { useState } from "react";
import AddFilter from "./AddFilter";



export default function Filter() {
    const [activeBtns, setActiveBtns] = useState<Record<string, string | null>>({})
    const [openDropDown, setOpenDropDown] = useState<string |null>(null);

    function handleDropDownClick(event: React.MouseEvent<HTMLButtonElement>) {
        const element = event.currentTarget;

        const filterType = element.getAttribute("id");

        if(!filterType) return;

        setOpenDropDown((prev) => prev === filterType ? null : filterType)
    }


    function handleFilterClick(event: React.MouseEvent<HTMLSpanElement>) {
        const element = event.currentTarget;

        const value = element.getAttribute("aria-valuetext");
        if (!value) return;
        

        setActiveBtns((prevStates) => {
            const isAlreadyActive = prevStates[value] === value;

            return {
                ...prevStates,
                [value]: isAlreadyActive ? null : value
            }
        })
    }

    return (
        <>
            <div className="filter-container">
                <span>Filter by Genre and Tone</span>
                <div className="filter-options">
                    <div className="genre-filter">
                        <span>Genres</span><br></br>
                        <div className="genre-lists">
                            <span role="button" tabIndex={0} aria-valuetext="romance" data-group="genreFormat" aria-pressed={ activeBtns["romance"] === "romance"  } onClick={handleFilterClick}>Romance</span>
                            <span  role="button" tabIndex={0} aria-valuetext="action" data-group="genreFormat" aria-pressed={ activeBtns["action"] === "action" } onClick={handleFilterClick}>Action</span>
                            <span  role="button" tabIndex={0} aria-valuetext="revenge" data-group="genreFormat" aria-pressed={ activeBtns["revenge"] === "romance"  } onClick={handleFilterClick}>Revenge</span>
                            <span  role="button" tabIndex={0} aria-valuetext="adventure" data-group="genreFormat" aria-pressed={ activeBtns["adventure"] === "adventure" } onClick={handleFilterClick}>Adventure</span>
                            <span  role="button" tabIndex={0} aria-valuetext="slf" data-group="genreFormat" aria-pressed={ activeBtns["slf"] === "slf" } onClick={handleFilterClick}>Slice of life</span>
                        </div>
                        <button id="genre" onClick={handleDropDownClick}>+</button> 
                        {openDropDown && <AddFilter filter={openDropDown} />}
                    </div>

                    <div className="tone-filter">
                        <span>Tones</span><br></br>
                        <div className="tone-lists">
                            <span  role="button" tabIndex={0} aria-valuetext="happy" data-group="toneFormat" aria-pressed={ activeBtns["happy"] === "happy" } onClick={handleFilterClick}>happy</span>
                            <span  role="button" tabIndex={0} aria-valuetext="nostalgic" data-group="toneFormat" aria-pressed={ activeBtns["nostalgic"] === "nostalgic" } onClick={handleFilterClick}>nostalgic</span>
                            <span  role="button" tabIndex={0} aria-valuetext="scary" data-group="toneFormat" aria-pressed={ activeBtns["scary"] === "scary" } onClick={handleFilterClick}>scary</span>
                            <span  role="button" tabIndex={0} aria-valuetext="lonely" data-group="toneFormat" aria-pressed={ activeBtns["lonely"] === "lonely" } onClick={handleFilterClick}>lonely</span>
                            <span  role="button" tabIndex={0} aria-valuetext="sad" data-group="toneFormat" aria-pressed={ activeBtns["sad"] === "sad" } onClick={handleFilterClick}>sad</span>
                            <span  role="button" tabIndex={0} aria-valuetext="chaotic" data-group="toneFormat" aria-pressed={ activeBtns["chaotic"] === "chaotic" } onClick={handleFilterClick}>chaotic</span>
                        </div>
                        <button id="tone" onClick={handleDropDownClick}>+</button>
                        {openDropDown && <AddFilter filter={openDropDown} />}
                    </div>
                </div>
            </div>
        </>
    );
}

