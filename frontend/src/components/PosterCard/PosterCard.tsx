import { useEffect, useState } from "react";
import "./PosterCard.css";
import { buildPostersUrl } from "./buildPostersUrl";

interface PosterProps {
    content: string;
    status?: string;
    media: string;
}

interface Poster {
    title: string;
    image: string;
    id: number;
}

export default function PosterCard({ status, content, media }: PosterProps) {
    const [posters, setPosters] = useState<Poster[]>([]);

    useEffect(() => {
        const controller = new AbortController();

        async function loadPosters() {
            const url = buildPostersUrl(status, content, media);

            try {
                const response = await fetch(url, { signal: controller.signal });
                const data = await response.json();

                if (response.ok) {
                    setPosters(Array.isArray(data.data) ? data.data : []);
                } else {
                    setPosters([]);
                }
            } catch (err) {
                if (err instanceof DOMException && err.name === "AbortError") {
                    return;
                }
                setPosters([]);
            }
        }

        loadPosters();

        return () => controller.abort();
    }, [status, content, media]);

    return (
        <>
            <div className={posters.length === 0 ? "emptyContainer" : "poster-container"}>
                {posters.length === 0 ? (
                    <h1 className="notFound">
                        {status === undefined
                            ? "No history found."
                            : `No ${status} history found.`}
                    </h1>
                ) : (
                    posters.map((poster) => {
                        return (
                            <div className="poster-card" key={poster.id}>
                                
                                    <span role="button" className="poster-img">
                                        <img src={poster.image} alt={poster.title}></img>
                                    </span>
                                
                                <div className="absolute-positioning">
                                    <div className="poster-title">{poster.title}</div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </>
    );
}
