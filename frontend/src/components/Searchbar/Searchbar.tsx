import { useNavigate } from "react-router-dom";
import "./Searchbar.css";
import { useEffect, useState } from "react";


interface Result {
    title: string,
    contentType: string,
    mediaType: string,
    status: string,
    id: string
}



export default function Searchbar() {
    const [display, setDisplay] = useState<Result[]>([]);

    async function fetchDisplay() {
        const response = await fetch('http://localhost:3000/api/search')

        console.log(response.status)
        console.log(response.ok)

        const data = await response.json();

        setDisplay(Array.isArray(data.data) ? data.data : [])
    }

    useEffect(() => {

        fetchDisplay()
    }, [])

    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState<string>("");


    function handleCancelClick () {
        if (searchValue !== "") {
            setSearchValue("");
            fetchDisplay()
        } else {
            navigate('/');
        }
    }

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const response = await fetch(
            `http://localhost:3000/api/search/media?title=${encodeURIComponent(searchValue)}`
        );
        if (!response.ok) {
            setDisplay([]);
            return;
        }
        console.log(response)

        const data = await response.json();

        console.log(data);

        setDisplay(Array.isArray(data.data) ? data.data : []);

        
    }

    return (
        <div className="body-container">
            <div className="search-container">
                <form className="search-input" onSubmit={handleSubmit}>
                    <label htmlFor="search" className="visually-hidden">Search</label>
                    
                    <div className="wrap-search">
                        <div><i className="bi bi-search search"></i></div>
                        <input type="text" 
                            id="search" 
                            name="search" 
                            placeholder="Search your watchlist..."
                            value={searchValue} 
                            onChange={(event) => setSearchValue(event.target.value)}></input>
                    </div>
                
                    <button type="button" className="cancel-btn" onClick={handleCancelClick}>
                        <i className="bi bi-x-lg"></i>
                    </button>
                
                    
                </form>

                <div className="search-results">
                    <div className="result-row-container">
                        {display.length === 0 && <h2 className="no-result">No results.</h2>}
                        {display.map((record) => (
                            <div className="result-row" key={record.id}>
                                <div className="result-row-left">
                                    <div className="status-icon">{record.title[0]}</div>
                                    <div className="result-info">
                                        <div className="result-title">{record.title}</div>
                                        <div className="type-status">
                                            <div >{record.contentType} </div>
                                            <div>{ record.mediaType} </div>
                                            <div>{ record.status }</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="result-row-right">
                                    <span className="star-rating">⭐⭐⭐⭐ ☆</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}