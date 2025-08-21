import { clerkClient } from "@clerk/express";

//user is authenticated or not
export const protectRoute = async (req, res, next) => {
  //if user is not authenticated
  if (!req.auth().userId) {
    res.status(401).json({ message: "Unauthorized- you must be logged in" });
    return;
  }

  //user authenticated
  next();
};

//user is admin or not
export const requireAdmin = async (req, res, next) => {
  try {
    const currentUser = await clerkClient.users.getUser(req.auth().userId);

    const isAdmin =
      process.env.ADMIN_EMAIL ===
      currentUser?.primaryEmailAddress?.emailAddress;

    //403 means user is authenticated but not allowed to perform a certain action
    //in this case he/she not an admin
    if (!isAdmin) {
      res.status(403).json({ message: "Unauthorized- you must be admin" });
      return;
    }

    //user admin
    next();
  } catch (error) {
    console.error(error);
    next(error);
  }
};
