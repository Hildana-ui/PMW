import"./MediaSpan.css";

interface MediaSpanProps {
    mediaType: string | null;
    ssn?: number;
    episode?: number,
    duration?: number,
    handleSetMediaSpan: React.ChangeEventHandler<HTMLInputElement>
}


export default function MediaSpan({ mediaType, ssn, episode, duration, handleSetMediaSpan }: MediaSpanProps) {
    return (
        <>
            { mediaType === "series" ?  (
                    <div className="series-container">
                        <div className="ssn">
                            <label htmlFor="ssn">Season</label><br></br>
                            <input type="number" defaultValue={ssn} id="ssn" name="ssn"  onChange={handleSetMediaSpan}></input>
                        </div>
                        <div className="episodes">
                            <label htmlFor="episodes">Episodes</label><br></br>
                            <input type="number" defaultValue={episode} id="episodes" name="episodes" onChange={handleSetMediaSpan}></input>
                        </div>
                    </div>
                    
                ) : (
                    <div className="movie-container">
                        <div className="duration">
                            <label htmlFor="duration">Duration</label><br></br>
                            <input type="number" defaultValue={duration} id="duration" name="duration" placeholder="e.g. 120" onChange={handleSetMediaSpan}></input>
                        </div>
                    </div>
                )
            }
        
        
            
        </>
    )
}