import { Song } from "../models/songModel.js";

export const getAllSongs = async (req, res, next) => {
  try {
    //-1 means descending order, so the latest songs will be at the top
    //1 means ascending order, so the oldest songs will be at the top
    const songs = await Song.find().sort({ createdAt: -1 });

    res.status(200).json(songs);
  } catch (error) {
    console.error("Error in fetching songs", error);
    next(error);
  }
};

export const getFeaturedSongs = async (req, res, next) => {
  try {
    const songs = await Song.aggregate([
      { $sample: { size: 6 } }, // Randomly select 6 songs
      {
        $project: {
          _id: 1,
          title: 1,
          artist: 1,
          imageUrl: 1,
          audioUrl: 1,
          duration: 1,
        },
      },
    ]);
    res.status(200).json(songs);
  } catch (error) {
    console.error("Error in fetching featured songs", error);
    next(error);
  }
};

export const getMadeForYouSongs = async (req, res, next) => {
  try {
    const songs = await Song.aggregate([
      { $sample: { size: 4 } }, // Randomly select 4 songs
      {
        $project: {
          _id: 1,
          title: 1,
          artist: 1,
          imageUrl: 1,
          audioUrl: 1,
          duration: 1,
        },
      },
    ]);
    res.status(200).json(songs);
  } catch (error) {
    console.error("Error in fetching made for you songs", error);
    next(error);
  }
};

export const getTrendingSongs = async (req, res, next) => {
  try {
    const songs = await Song.aggregate([
      { $sample: { size: 4 } }, // Randomly select 4 songs
      {
        $project: {
          _id: 1,
          title: 1,
          artist: 1,
          imageUrl: 1,
          audioUrl: 1,
          duration: 1,
        },
      },
    ]);
    res.status(200).json(songs);
  } catch (error) {
    console.error("Error in fetching trending songs", error);
    next(error);
  }
};
