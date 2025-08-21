import { Music } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import AdminSongsTable from "./AdminSongsTable";
import AddSongDialog from "./AddSongDialog";

function SongsTabContent() {
  return (
    <Card className="bg-zinc-800/50 border-zinc-700/50">
      <CardHeader>
        <div className="flex-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Music className="w-4 h-4 text-emerald-500" />
              Songs Library
            </CardTitle>
            <CardDescription>Manage your songs</CardDescription>
          </div>
          <AddSongDialog />
        </div>
      </CardHeader>

      <CardContent>
        <AdminSongsTable />
      </CardContent>
    </Card>
  );
}

export default SongsTabContent;
