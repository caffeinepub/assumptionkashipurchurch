import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChevronDown,
  Loader2,
  LogIn,
  LogOut,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { UserRole } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddPhoto,
  useDeletePhoto,
  useGetAllPhotos,
  useGetMyRole,
} from "../hooks/useQueries";

const SKELETON_KEYS = ["a", "b", "c", "d"];

export default function AdminGallery() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const isLoggedIn = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const { data: myRole, isLoading: roleLoading } = useGetMyRole();
  const isAdmin = myRole === UserRole.admin;

  const { data: photos, isLoading: photosLoading } = useGetAllPhotos();

  const addPhoto = useAddPhoto();
  const deletePhoto = useDeletePhoto();

  const [title, setTitle] = useState("");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleUpload() {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      toast.error("Please select an image file.");
      return;
    }
    if (!title.trim()) {
      toast.error("Please enter a title for the photo.");
      return;
    }
    try {
      setUploadProgress(0);
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer) as Uint8Array<ArrayBuffer>;
      await addPhoto.mutateAsync({ title: title.trim(), bytes });
      toast.success("Photo uploaded successfully!");
      setTitle("");
      setUploadProgress(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch (_err) {
      toast.error("Upload failed. Please try again.");
      setUploadProgress(null);
    }
  }

  async function handleDelete(photoId: bigint) {
    try {
      await deletePhoto.mutateAsync(photoId);
      toast.success("Photo deleted.");
    } catch {
      toast.error("Failed to delete photo.");
    }
  }

  return (
    <section className="bg-secondary/40 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger
            className="w-full flex items-center justify-between py-5 group"
            data-ocid="admin.panel"
          >
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Panel</span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </CollapsibleTrigger>

          <CollapsibleContent>
            <div className="pb-10">
              {/* Login/Logout */}
              {!isLoggedIn ? (
                <div className="flex flex-col items-center py-8 gap-4">
                  <p className="text-sm text-muted-foreground text-center">
                    Sign in to manage the photo gallery.
                  </p>
                  <Button
                    onClick={() => login()}
                    disabled={isLoggingIn}
                    className="bg-gold hover:bg-gold/90 text-white gap-2"
                    data-ocid="admin.primary_button"
                  >
                    {isLoggingIn ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <LogIn className="w-4 h-4" />
                    )}
                    {isLoggingIn ? "Signing in…" : "Sign In"}
                  </Button>
                </div>
              ) : roleLoading ? (
                <div
                  className="py-8 flex justify-center"
                  data-ocid="admin.loading_state"
                >
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              ) : !isAdmin ? (
                <div
                  className="flex flex-col items-center py-8 gap-4"
                  data-ocid="admin.error_state"
                >
                  <p className="text-sm text-muted-foreground">
                    You are not authorized to manage the gallery.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => clear()}
                    className="gap-2"
                    data-ocid="admin.secondary_button"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Upload Form */}
                  <div className="bg-card rounded-xl border border-border p-6">
                    <h3 className="font-display text-lg text-foreground mb-4">
                      Upload Photo
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Input
                        placeholder="Photo title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="flex-1"
                        data-ocid="admin.input"
                      />
                      <label
                        className="flex items-center gap-2 px-4 py-2 border border-border rounded-md cursor-pointer text-sm font-medium text-foreground hover:bg-muted transition-colors"
                        data-ocid="admin.upload_button"
                      >
                        <Upload className="w-4 h-4" />
                        Choose Image
                        <input
                          ref={fileRef}
                          type="file"
                          accept="image/*"
                          className="sr-only"
                        />
                      </label>
                      <Button
                        onClick={handleUpload}
                        disabled={addPhoto.isPending}
                        className="bg-gold hover:bg-gold/90 text-white gap-2 shrink-0"
                        data-ocid="admin.submit_button"
                      >
                        {addPhoto.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Upload className="w-4 h-4" />
                        )}
                        {addPhoto.isPending
                          ? uploadProgress !== null
                            ? `Uploading ${uploadProgress}%`
                            : "Uploading…"
                          : "Upload"}
                      </Button>
                    </div>
                  </div>

                  {/* Photo Management List */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-display text-lg text-foreground">
                        Manage Photos
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => clear()}
                        className="gap-1.5 text-muted-foreground"
                        data-ocid="admin.secondary_button"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </Button>
                    </div>

                    {photosLoading ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {SKELETON_KEYS.map((k) => (
                          <Skeleton
                            key={k}
                            className="aspect-square rounded-lg"
                          />
                        ))}
                      </div>
                    ) : !photos || photos.length === 0 ? (
                      <p
                        className="text-sm text-muted-foreground py-6 text-center"
                        data-ocid="admin.empty_state"
                      >
                        No photos uploaded yet.
                      </p>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {photos.map((photo, index) => (
                          <div
                            key={String(photo.id)}
                            className="group relative rounded-lg overflow-hidden border border-border bg-card"
                            data-ocid={`admin.item.${index + 1}`}
                          >
                            <img
                              src={photo.blob.getDirectURL()}
                              alt={photo.title}
                              className="w-full aspect-square object-cover"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDelete(photo.id)}
                                disabled={deletePhoto.isPending}
                                className="gap-1.5"
                                data-ocid={`admin.delete_button.${index + 1}`}
                              >
                                {deletePhoto.isPending ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Trash2 className="w-3.5 h-3.5" />
                                )}
                                Delete
                              </Button>
                            </div>
                            <p className="text-xs text-muted-foreground px-2 py-1.5 truncate border-t border-border">
                              {photo.title}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </section>
  );
}
