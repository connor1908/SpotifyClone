import { SignedIn, SignOutButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router";

function AdminHeader() {
  const { user } = useUser();

  const capitalizedFirstName = user?.firstName
    ? user.firstName.charAt(0).toUpperCase() + user.firstName.slice(1)
    : "";

  return (
    <div className="flex-between">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/" className="rounded-lg">
          <img src="/spotify.png" className="text-black size-10" />
        </Link>
        <div>
          <h2 className="h2-bold">Welcome back, {capitalizedFirstName}</h2>
          <p className="mt-1 text-zinc-400">Manage your music catalog</p>
        </div>
      </div>
      <SignedIn>
        <SignOutButton />
      </SignedIn>
    </div>
  );
}

export default AdminHeader;
