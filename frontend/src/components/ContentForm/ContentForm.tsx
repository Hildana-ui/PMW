import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MediaSpan from "../MediaSpan/MediaSpan";
import Filter from "../Filter/Filter";
import Status from "../Status/Status";
import StarRating from "../StarRating/StarRating";
import "./ContentForm.css"

export default function ContentForm() {

    const [activeValueText, setActiveValueText] = useState<Record<string ,string|null>>({});
    const currentMediaFormat = activeValueText["mediaFormat"];

    const [resetCancel, setResetCancel] = useState(0);
    const navigate = useNavigate();

    const cloudName = "dtyim1z5j";
    const uploadPreset = "PosterUpload";

    const [title, setTitle] = useState<string>("")
    const [description, setDescription] = useState<string>("")
    const [mediaType, setMediaType] =useState<string>("")
    const [contentType, setContentType] = useState<string>("anime")
    const [posterFile, setPosterFile] = useState<File | null>(null);
    const [status, setStatus] = useState<string>("")
    const [rating, setRating] = useState<number>(0)
    const [duration, setDuration] = useState<number>(0)
    const [ssn, setSsn] = useState<number>(1)
    const [episode, setEpisode] = useState<number>(12);
    const [genre, setGenre] = useState<string[]>([])
    const [tone, setTone] = useState<string[]>([]);

    useEffect(() => {
        handleSetMedia()
    },[activeValueText])

    function handleCancelClick() {
        navigate('/');
    }

    function handleCancelBtnClick() {
        setActiveValueText({});
        setResetCancel((current) => current + 1);
    }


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

    function handleSetStatus() {
        
        if ((activeValueText["statusFormat"] !== null) ) {
            setStatus(String(activeValueText["statusFormat"]))
        }

    }

    async function uploadPoster(){
        if (!posterFile) {
            return "";
        }

        const formData = new FormData();

        formData.append("file", posterFile);
        formData.append("upload_preset", uploadPreset)

        const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
            {
                method: "POST",
                body: formData
            }
        )

        const data = await response.json();

        return data.secure_url;
    }


    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const url = await uploadPoster()

        const media = {
            title: title,
            description: description,
            mediaType: mediaType,
            contentType: contentType,
            url: url,
            status: status,
            rating: rating,
            ...(mediaType === "movie" ? {duration : duration} : {ssn: [ssn], episode: [episode]}),
            genre: genre,
            tone: tone
        }

        console.log(media);

        fetch('http://localhost:3000/api/media',{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(media)
        })
        

    }

    

    function handleSetRating(starNumber:number) {
        setRating(starNumber);
    }

    function handleSetMediaSpan(event:React.ChangeEvent<HTMLInputElement>) {
        const element = event.currentTarget;

        const name = element.getAttribute("name");

        const value = Number(event.target.value);

        if (name === "ssn") {
            setSsn(value)
        }

        if (name === "episodes") {
            setEpisode(value)
        }

        if (name === "duration") {
            setDuration(value)
        }
    }

    function handleSetFilter(group:string, value:string) {
        if (group === "genreFormat"){
            setGenre([...genre, value])
        }

        if (group === "toneFormat") {
            setTone([...tone, value])
        }
    }

    function handleSetMedia() {
        if (activeValueText["mediaFormat"] !== null) {
            setMediaType(activeValueText["mediaFormat"])
        }
    }



    return (
        <div className="body-container">
            <div className="main-container">
                <div className="top-form">
                    <div className="container-title">Add New Content</div>
                    <div className="content-form-cancel-btn" onClick={handleCancelClick}><i className="bi bi-x-lg"></i></div>
                </div>

                
                    <form action="/add-new-list" method="post" onSubmit={handleSubmit} encType="multipart/form-data">
                        <div className="form-container">
                        <div className="content-info">
                            <div className="content-title">
                                <label htmlFor="title">Title*</label><br></br>
                                <input type="text" id="title" name="title" placeholder="Enter title..." value={title} onChange={(event) => setTitle(event.target.value)} required></input>
                            </div>
                            <div className="content-description">
                                <label htmlFor="description">Description</label><br></br>
                                <textarea id="description" name="description" placeholder="What is it about?..." value={description} onChange={(event) => setDescription(event.target.value)}></textarea>
                            </div>
                        </div>
                        <div className="types">
                            <div className="media-type">
                                <label>Media Type</label><br></br>
                                <div className="media-type-toggle-btn">
                                    <span role="button" tabIndex={0} data-group="mediaFormat" className={activeValueText["mediaFormat"] === "movie" ? "movie": ""}
                                    aria-valuetext="movie" aria-pressed={ activeValueText["mediaFormat"] === "movie" } 
                                    onClick={handleBtnClick}>
                                         Movie 
                                    </span>

                                    <span role="button" tabIndex={0} 
                                    aria-valuetext="series"  data-group="mediaFormat" className={activeValueText["mediaFormat"] === "series" ? "series": ""}
                                    aria-pressed={ activeValueText["mediaFormat"] === "series" } 
                                    onClick={handleBtnClick} >
                                        Series 
                                    </span>
                                </div>
                            </div>
                            <div className="content-type">
                                <label htmlFor="content-type">Content Type</label><br></br>
                                <select id="content-type" name="content-type" value={contentType} onChange={(event) => setContentType(event.target.value)}>
                                    <option value="anime">Anime</option>
                                    <option value="kdrama">Kdrama</option>
                                    <option value="western">Western</option>
                                </select>
                            </div>
                        </div>
                        <Status handleBtnClick={handleBtnClick} handleSetStatus={handleSetStatus} activeValueText={activeValueText}/>

                        <div className="content-additional-info">
                            <div className="poster-url">
                                <label htmlFor="url" className="poster-upload">Poster</label><br></br>
                                <input type="file" id="url" name="url" onChange={(event) => setPosterFile(event.target.files?.[0] ?? null)} accept="image/*" className="hidden-input"></input>
                            </div>

                            <StarRating resetCancel={resetCancel} handleSetRating={handleSetRating}/>

                            <MediaSpan mediaType={currentMediaFormat} ssn={ssn} episode={episode} duration={duration} handleSetMediaSpan={handleSetMediaSpan}/>

                            <Filter handleSetFiler={handleSetFilter} resetCancel={resetCancel} />

                        </div>
                        </div>
                        <div className="form-btns">
                            <button type="reset" className="reset-btn" onClick={handleCancelBtnClick}>Cancel</button>
                            <button type="submit" className="submit-btn" >Add to Watchlist</button>
                        </div>
                    </form>
                
            </div>
        </div>
    )
}