import { SignedIn, SignedOut, SignOutButton } from "@clerk/clerk-react";
import { LayoutDashboardIcon } from "lucide-react";
import { Link } from "react-router";
import SignInOAuthButtons from "./SignInOAuthButtons";
import { useAuthStore } from "@/stores/useAuthStore";
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";

function Topbar() {
  const { isAdmin } = useAuthStore(); //placeholder for now
  return (
    <div className="flex-between topbar backdrop-blur-md">
      <div className="flex items-center gap-2">
        <img src="/spotify.png" className="size-8" alt="spotify logo" />
        Spotify
      </div>
      <div className="flex items-center gap-2">
        {isAdmin && (
          <Link
            to="/admin"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            <LayoutDashboardIcon className="mr-2 size-4" />
            Admin dashboard
          </Link>
        )}

        <SignedIn>
          <SignOutButton />
        </SignedIn>

        <SignedOut>
          <SignInOAuthButtons />
        </SignedOut>
      </div>
    </div>
  );
}

export default Topbar;
