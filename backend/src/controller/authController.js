import { User } from "../models/userModel.js";

export const authCallback = async (req, res, next) => {
  try {
    const { id, firstName, lastName, imageUrl } = req.body;

    //this one doesnt works as it creates race condition both findOne() and create() are async
    // //check if user already exists
    // const user = await User.findOne({ clerkId: id });

    // if (!user) {
    //   //signup
    //   await User.create({
    //     clerkId: id,
    //     fullName: ${firstName} ${lastName},
    //     imageUrl,
    //   });
    // }

    //doesnt cause race condition
    //this one works as only one operation is async
    await User.findOneAndUpdate(
      { clerkId: id }, // search condition
      {
        clerkId: id,
        fullName: `${firstName || ""} ${lastName || ""}`.trim(),
        imageUrl,
      },
      {
        upsert: true, // create if doesn't exist
        new: true, // return the new doc
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Error in auth callback", error);
    next(error);
  }
};
