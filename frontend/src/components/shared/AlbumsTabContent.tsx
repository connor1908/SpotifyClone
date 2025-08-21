import { Library } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import AdminAlbumsTable from "./AdminAlbumsTable";
import AddAlbumDialog from "./AddAlbumDialog";

function AlbumsTabContent() {
  return (
    <Card className="bg-zinc-800/50 border-zinc-700/50">
      <CardHeader>
        <div className="flex-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Library className="w-4 h-4 text-violet-500" />
              Albums Library
            </CardTitle>
            <CardDescription>Manage your albums</CardDescription>
          </div>
          <AddAlbumDialog />
        </div>
      </CardHeader>

      <CardContent>
        <AdminAlbumsTable />
      </CardContent>
    </Card>
  );
}

export default AlbumsTabContent;
