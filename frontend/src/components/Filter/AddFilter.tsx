interface AddFilterProps {
    filter: string | null;
}

export default function AddFilter({ filter }: AddFilterProps) {
    return (
        <>
            <div className="add-new-filter">
                { filter === "genre" ? (
                    <>
                        <label htmlFor="genre">Genre</label><br></br>
                        <input type="text" id="genre" name="genre" required></input>
                    </>
                    
                ) : (
                    <>
                        <label htmlFor="tone">Tone</label><br></br>
                        <input type="text" id="tone" name="tone" required></input>
                    </>
                )
                }
                <button className="add-btn">+Add</button>
            </div>
        </>
    )
}