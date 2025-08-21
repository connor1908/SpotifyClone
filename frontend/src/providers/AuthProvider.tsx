import Loader from "@/components/shared/Loader";
import { axiosInstance } from "@/lib/axios";
import { useAuthStore } from "@/stores/useAuthStore";
import { useChatStore } from "@/stores/useChatStore";
import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";

function updateApiToken(token: string | null) {
  if (token) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axiosInstance.defaults.headers.common["Authorization"];
  }
}

function AuthProvider({ children }: { children: React.ReactNode }) {
  const { getToken, isLoaded, userId } = useAuth();
  const { checkAdminStatus } = useAuthStore();
  const { initializeSocket, disconnectSocket } = useChatStore();

  useEffect(() => {
    async function initAuth() {
      try {
        const token = await getToken();
        updateApiToken(token);

        if (token) {
          await checkAdminStatus();
          // initialize socket
          if (userId) initializeSocket(userId);
        }
      } catch (error) {
        updateApiToken(null);
        console.error("Failed to get auth token:", error);
      }
    }
    initAuth();

    // cleanup
    return () => disconnectSocket();
  }, [getToken, checkAdminStatus, initializeSocket, userId, disconnectSocket]);

  if (!isLoaded) return <Loader />;

  return <>{children}</>;
}

export default AuthProvider;
