import { createMediaMovie, createMediaSeries } from "../db/db.js";
import { 
    getMediaByTitle, getMedia, getDropped,
    getWatching, getPriority,
    getRecommendation, getSeriesInfoByTitle,
    getToWatch, getAllDropped, getAllWatched,
    getAllMedia,getAllToWatch,getAllWatching,
    getWatched,
    displaySearch,
    searchResult,
    getWatchingByContent,
    getWatchedByContent,
    getToWatchByContent
} from "../db/queries/mediaQueries.js";

export const getAllMediaController = async(req,res) => {
    try {
        const data = await getAllMedia();

        if (data.length == 0) {
            return res.status(404).json({ messgae: "No media found." });
        }

        return res.status(200).json({ succcess:true, data:data });
    } catch(err) {
        console.error("Media fetch error: ", err)
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getAllWatchedController = async(req,res) => {
    try {
        const data = await getAllWatched();

        if (data.length == 0) {
            return res.status(404).json({ messgae: "No watched history found." });
        }

        return res.status(200).json({ succcess:true, data:data });
    } catch(err) {
        console.error("Media fetch error: ", err)
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getAllDroppedController = async(req,res) => {
    try {
        const data = await getAllDropped();

        if (data.length == 0) {
            return res.status(404).json({ messgae: "No dropped list found." });
        }

        return res.status(200).json({ succcess:true, data:data });
    } catch(err) {
        console.error("Media fetch error: ", err)
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getAllToWatchController = async(req,res) => {
    try {
        const data = await getAllToWatch();

        if (data.length == 0) {
            return res.status(404).json({ messgae: "No watch list found." });
        }

        return res.status(200).json({ succcess:true, data:data });
    } catch(err) {
        console.error("Media fetch error: ", err)
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getAllWatchingController = async(req,res) => {
    try {
        const data = await getAllWatching();

        if (data.length == 0) {
            return res.status(404).json({ message: "No watching history found."});
        }

        return res.status(200).json({ succcess:true, data:data });
    } catch(err) {
        console.error("Media fetch error: ", err)
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getMediaController = async(req,res) => {
    try {
        const mediaType = req.query.mediaType || null;
        const contentType = req.query.contentType || null;
        const tone = req.query.tone || null;
        const genre = req.query.genre || null;

        const filters = {
            mediaType,
            contentType,
            tone,
            genre
        }

        //Determines whether the object has truthy values - not empty, null or undefined
        const hasActiveFilter = Object.values(filters).some(value => Boolean(value));

        if (!hasActiveFilter) {
            return res.status(400).json({ message: "Nothing specified." });
        }

        const data = await getMedia(mediaType, contentType, tone, genre);
        if (!data || data.length == 0) {

            //Extract filter values 
            const activeFilters = Object.entries(filters)
            .filter(([key, value]) => Boolean(value))
            .map(([key, value]) => `${key}: "${value}"`)
            .join(', ');

            return res.status(404).json({ message: `No media matching ${activeFilters} exists.`})
        }

        return res.status(200).json({ success: true, data: data });
    } catch(err) {
        console.error("Media fetch error: ", err)
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getMediaByTitleController = async(req, res) => {
    try {
        const title = req.query.title;

        if (!title) {
            return res.status(400).json({ message: "Title Not Found." });
        }

        const data = await getMediaByTitle(title);

        if (data.length == 0) {
           return res.status(404).json({ message: `Movie with title ${title} not found` });
        }

        return res.status(200).json({ succcess: true, data: data});
    } catch(err) {
        console.error("Getting media by title error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

// export const getMediaByTypeController = async(req, res) => {
//     try {
//         const contentType = req.query.contentType;

//         if (!contentType) {
//             return res.status(400).json({ message: "Content type not found." });
//         }

//         const data = await getMediaByType(contentType);

//         if (data.length == 0) {
//            return res.status(404).json({ message: `${contentType} not found` });
//         }

//         return res.status(200).json({ succcess: true, data: data});
//     } catch(err) {
//         console.error("Getting media error: ", err);
//         return res.status(500).json({ message: "Internal Server Error" });
//     }
// }


// export const getMediaByToneController = async(req, res) => {
//     try {
//         const tone = req.query.tone;

//         if (!tone) {
//             return res.status(400).json({ message: "Tone Not Found." });
//         }

//         const data = await getMediaByTone(tone);

//         if (data.length == 0) {
//            return res.status(404).json({ message: `Movie with tone ${tone} not found.` });
//         }

//         return res.status(200).json({ succcess: true, data: data});
//     } catch(err) {
//         console.error("Getting media tone error: ", err);
//         return res.status(500).json({ message: "Internal Server Error" });
//     }
// }

// export const getMediaByGenreController = async(req, res) => {
//     try {
//         const genre = req.query.genre;

//         if (!genre) {
//             return res.status(400).json({ message: "Genre Not Found." });
//         }

//         const data = await getMediaByGenre(genre);

//         if (data.length == 0) {
//            return res.status(404).json({ message: `Genre ${genre} not found` });
//         }

//         return res.status(200).json({ succcess: true, data: data});
//     } catch(err) {
//         console.error("Getting media genre error: ", err);
//         return res.status(500).json({ message: "Internal Server Error" });
//     }
// }

export const getWatchingByMediaController = async(req, res) => {
    try {
        const mediaType = req.query.mediaType || null;
        const contentType = req.query.contentType || null;

        if (!mediaType && !contentType) {
            return res.status(400).json({ message: "Specify mediaType and/or contentType, or use /media/watching/all." });
        }

        const data = await getWatching(mediaType, contentType);

        if (data.length == 0) {
            return res.status(404).json({ message: "Nothing on watching list." });
        }

        return res.status(200).json({ succcess: true, data: data});
    } catch(err) {
        console.error("Getting watching list error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getWatchingByContentController = async(req,res) => {
    try{
        const contentType = req.query.contentType;

        if (!contentType) {return res.status(400).json({ message: "Content type not specified." })};
        
        const data = await getWatchingByContent(contentType);

        if (data.length === 0) {
            return res.status(404).json({ message: `No ${contentType} content on watching list.` })
        }

        return res.status(200).json({ success: true, data: data});
    } catch(err) {
        console.error("Getting watching list by content error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getDroppedByMediaController = async(req, res) => {
    try {
        const mediaType = req.query.mediaType || null;
        const contentType = req.query.contentType || null;

        if (!mediaType && !contentType) {
            return res.status(400).json({ message: "Specify mediaType and/or contentType, or use /media/dropped/all." });
        }

        const data = await getDropped(mediaType, contentType);

        if (data.length == 0) {
            return res.status(404).json({ message: "Nothing on dropped list." });
        }

        return res.status(200).json({ succcess: true, data: data});
    } catch(err) {
        console.error("Getting dropped list error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getDroppedByContentController = async(req,res) => {
    try{
        const contentType = req.query.contentType;

        if (!contentType) {return res.status(400).json({ message: "Content type not specified." })};
        
        const data = await getDroppedByContent(contentType);

        if (data.length === 0) {
            return res.status(404).json({ message: `No ${contentType} content on dropped list.` })
        }

        return res.status(200).json({ success: true, data: data});
    } catch(err) {
        console.error("Getting dropped list by content error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getWatchedByMediaController = async(req, res) => {
    try {
        const mediaType = req.query.mediaType || null;
        const contentType = req.query.contentType || null;

        if (!mediaType && !contentType) {
            return res.status(400).json({ message: "Specify mediaType and/or contentType, or use /media/watched/all." });
        }

        const data = await getWatched(mediaType, contentType);

        if (data.length == 0) {
            return res.status(404).json({ message: "Nothing on watched list." });
        }

        return res.status(200).json({ succcess: true, data: data});
    } catch(err) {
        console.error("Getting watched list error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getWatchedByContentController = async(req,res) => {
    try{
        const contentType = req.query.contentType;

        if (!contentType) {return res.status(400).json({ message: "Content type not specified." })};
        
        const data = await getWatchedByContent(contentType);

        if (data.length === 0) {
            return res.status(404).json({ message: `No ${contentType} content on watched list.` })
        }

        return res.status(200).json({ success: true, data: data});
    } catch(err) {
        console.error("Getting watched list by content error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getToWatchByMediaController = async(req, res) => {
    try {
        const mediaType = req.query.mediaType || null;
        const contentType = req.query.contentType || null;

        if (!mediaType && !contentType) {
            return res.status(400).json({ message: "Specify mediaType and/or contentType, or use /media/to-watch/all." });
        }

        const data = await getToWatch(mediaType, contentType);
        if (data.length == 0) {
            return res.status(404).json({ message: "Nothing on to watch list." });
        }

        return res.status(200).json({ succcess: true, data: data });
    } catch(err) {
        console.error("Getting watch list error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getToWatchByContentController = async(req,res) => {
    try{
        const contentType = req.query.contentType;

        if (!contentType) {return res.status(400).json({ message: "Content type not specified." })};
        
        const data = await getToWatchByContent(contentType);

        if (data.length === 0) {
            return res.status(404).json({ message: `No ${contentType} content on to watch list.` })
        }

        return res.status(200).json({ success: true, data: data});
    } catch(err) {
        console.error("Getting to-watch list by content error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}


export const getRecommendationController = async(req, res) => {
    try {
        const recommendation = req.query.recommendation;

        if (!recommendation) {
            return res.status(400).json({ message: "Not rated." });
        }

        const data = await getRecommendation(recommendation);

        if(data.length == 0) {
            return res.status(404).json({ message: "No recommended media." });
        }

        return res.status(200).json({ succcess: true, data:data });
    } catch(err) {
        console.error("Getting recommendation error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getPriorityController = async(req, res) => {
    try {
        const priority = req.query.priority;

        if (!priority) {
            return res.status(400).json({ message: "Not rated." });
        }

        const data = await getPriority(priority);

        if(data.length == 0) {
            return res.status(404).json({ message: "No prioritized media." });
        }

        return res.status(200).json({ succcess: true, data:data });
    } catch(err) {
        console.error("Getting priority error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getSeriesInfoByTitleController = async(req, res) => {
    try {
        const seriesTitle = req.query.seriesTitle;
        if(!seriesTitle) {
            return res.status(400).json({ message: "No series title." });
        }

        const data = await getSeriesInfoByTitle(title);

        if (data.length == 0) {
            return res.status(404).json({ message: "Series Info Not Found"})
        }

        return res.status(200).json({ succcess: true, data:data });
    } catch(err) {
        console.error("Getting priority error: ", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const postMedia = async (req,res) => {
    try {
        const media = req.body;

        if(!media) {
            return res.status(400).json({ message: "No input received."});
        }

        console.log(media);
        console.log("POST /api/media CALLED");
        if (media.mediaType === "movie") {
            const post = await createMediaMovie(media.status,media.rating, media.title, media.contentType , media.genre, media.duration, media.url , media.description, media.tone)

            return res.status(200).json({ success: true, data:post})
        } else if (media.mediaType === "series") {
            const post = await createMediaSeries(media.status, media.rating, media.title, media.contentType, media.genre, media.ssn, media.episode, media.url, media.description,media.tone)
            return res.status(200).json({ success:true, data: post});
        }
    } catch(err) {
        console.error("Failed adding media: ", err);
        return res.status(500).json({message: "Internal Server Error"});
    }


}

export const getSearchDisplay = async(req, res) => {
    try {
        const data = await displaySearch();

        if (data.length === 0) {return res.status(404).json({message: "Nothing here."})};

        return res.status(200).json({success: true, data: data});
    } catch(err) {
        console.error("Failed to load search display: ", err);
        return res.status(500).json({message: "Internal Server Error"});
    }
}

export const getSearchResult = async(req, res) => {
    try {
        const title = req.query.title;

        if (!title) {
            return res.status(400).json({ message: "Nothing to search."})
        }

        const data = await searchResult(title)

        if (data.length === 0) {
            return res.status(404).json({ message: "Not in list."})
        }

        return res.status(200).json({ success: true, data: data})
    } catch(err) {
        console.error("Failed to load search result: ", err);
        return res.status(500).json({message: "Internal Server Error"});
    }
}