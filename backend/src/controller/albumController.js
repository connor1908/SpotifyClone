import { Album } from "../models/albumModel.js";

export const getAllAlbums = async (req, res, next) => {
  try {
    const albums = await Album.find();
    res.status(200).json(albums);
  } catch (error) {
    console.error("Error in fetching all albums", error);
    next(error);
  }
};

export const getAlbumById = async (req, res, next) => {
  try {
    const { id } = req.params;

    //populate means fetch the songs details in the album
    const album = await Album.findById(id).populate("songs");
    if (!album) {
      return res.status(404).json({ message: "Album not found" });
    }

    res.status(200).json(album);
  } catch (error) {
    console.error("Error in fetching album by ID", error);
    next(error);
  }
};
