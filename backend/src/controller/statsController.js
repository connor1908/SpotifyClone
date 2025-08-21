import { Album } from "../models/albumModel.js";
import { Song } from "../models/songModel.js";
import { User } from "../models/userModel.js";

export const getStats = async (req, res, next) => {
  try {
    // const totalSongs = await Song.countDocuments();
    // const totalUsers = await User.countDocuments();
    // const totalAlbums = await Album.countDocuments();

    //instead of fetching each count separately, we can use Promise.all for better performance
    const [totalSongs, totalUsers, totalAlbums, uniqueArtists] =
      await Promise.all([
        Song.countDocuments(),
        User.countDocuments(),
        Album.countDocuments(),
        Song.aggregate([
          {
            $unionWith: {
              coll: "albums", // Combine songs and albums collections
              pipeline: [],
            },
          },
          {
            $group: { _id: "$artist" }, // Group by artist
          },
          {
            $count: "count", // Count unique artists
          },
        ]),
      ]);

    res.status(200).json({
      totalSongs,
      totalUsers,
      totalAlbums,
      totalArtists: uniqueArtists[0]?.count || 0,
    });
  } catch (error) {
    console.error("Error in fetching total songs", error);
    next(error);
  }
};
