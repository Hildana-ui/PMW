import express from 'express';
import { 
    getAllDroppedController, getAllMediaController, 
    getAllToWatchController,getAllWatchedController, 
    getAllWatchingController, getDroppedByMediaController,
    getMediaByTitleController, 
    getMediaController, getPriorityController,
    getRecommendationController, getSeriesInfoByTitleController, 
    getToWatchByMediaController,getWatchedByMediaController,getWatchingByMediaController
 } from '../controller/media.js';

const router = express.Router();

router.get("/media/all", getAllMediaController);
router.get("/media", getMediaController);
router.get("/media/title", getMediaByTitleController);
router.get("/media/watched/all", getAllWatchedController);

router.get("/media/watching/all", getAllWatchingController);
router.get("/media/to-watch/all", getAllToWatchController);
router.get("/media/dropped/all", getAllDroppedController);

router.get("/media/dropped", getDroppedByMediaController);
router.get("/media/to-watch", getToWatchByMediaController);
router.get("/media/watching", getWatchingByMediaController);

router.get("/media/watched", getWatchedByMediaController);
router.get("/media/series/info", getSeriesInfoByTitleController);
router.get("/media/recommendation", getRecommendationController);
router.get("/media/priority", getPriorityController);

export default router;