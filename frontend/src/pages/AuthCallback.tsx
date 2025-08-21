import { Card, CardContent } from "@/components/ui/card";
import { axiosInstance } from "@/lib/axios";
import { useUser } from "@clerk/clerk-react";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";

function AuthCallback() {
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    async function syncUser() {
      try {
        //if user is not authenticated
        if (!isLoaded || !user) return;

        //if authenticated
        await axiosInstance.post("/auth/callback", {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          imageUrl: user.imageUrl,
        });

        // Redirect to home page after successful authentication
        navigate("/", { replace: true });
      } catch (error) {
        console.error("Error getting user:", error);
      }
    }

    syncUser();
  }, [isLoaded, user, navigate]);

  return (
    <div className="w-full h-screen bg-black flex-center">
      <Card className="bg-zinc-900 border-zinc-800 w-[90%] max-w-md">
        <CardContent className="flex flex-col items-center gap-4 pt-6">
          <Loader2 className="size-6 text-emerald-500 animate-spin" />
          <h3 className="text-zinc-300 h3-bold">Logging you in</h3>
          <p className="text-sm text-zinc-400">Redirecting...</p>
        </CardContent>
      </Card>
    </div>
  );
}

export default AuthCallback;
