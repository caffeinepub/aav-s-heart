import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Feather, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import type { ThoughtPost } from "../backend";
import { useActor } from "../hooks/useActor";

function generateId() {
  return `thought_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export default function ExpressingPage() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: posts, isLoading } = useQuery<ThoughtPost[]>({
    queryKey: ["thoughtPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllThoughtPosts();
    },
    enabled: !!actor && !isFetching,
  });

  const addMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      if (!imageFile) throw new Error("No image selected");
      const arrayBuffer = await imageFile.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const blob =
        ExternalBlob.fromBytes(bytes).withUploadProgress(setUploadProgress);
      const id = generateId();
      await actor.createThoughtPost(id, { title, content, date, image: blob });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["thoughtPosts"] });
      toast.success("Thought shared! 🪶");
      setOpen(false);
      setTitle("");
      setContent("");
      setDate("");
      setImageFile(null);
      setImagePreview(null);
      setUploadProgress(0);
    },
    onError: () => {
      toast.error("Failed to share thought. Please try again.");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("No actor");
      await actor.deleteThoughtPost(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["thoughtPosts"] });
      toast.success("Post removed.");
    },
    onError: () => {
      toast.error("Failed to delete post.");
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-[60vh] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Feather className="w-5 h-5" style={{ color: "#722F37" }} />
              <span className="text-xs uppercase tracking-widest text-gray-400">
                Our thoughts
              </span>
            </div>
            <h1
              className="text-4xl font-bold"
              style={{
                color: "#722F37",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Expressing
            </h1>
            <p className="text-gray-500 text-sm mt-1">Our thoughts for today</p>
          </div>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                data-ocid="expressing.add_button"
                className="flex items-center gap-2 text-white font-semibold"
                style={{ background: "#722F37" }}
              >
                <Plus className="w-4 h-4" /> New Post
              </Button>
            </DialogTrigger>
            <DialogContent data-ocid="expressing.dialog" className="max-w-lg">
              <DialogHeader>
                <DialogTitle
                  style={{
                    color: "#722F37",
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  Share Today's Thoughts 🪶
                </DialogTitle>
              </DialogHeader>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addMutation.mutate();
                }}
                className="space-y-4 mt-2"
              >
                <Input
                  data-ocid="expressing.title.input"
                  placeholder="What's on your mind today?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <Textarea
                  data-ocid="expressing.content.textarea"
                  placeholder="Pour your heart out... write as much as you want."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                />
                <Input
                  data-ocid="expressing.date.input"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />

                <button
                  type="button"
                  data-ocid="expressing.dropzone"
                  className="w-full border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-[#722F37]/40 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="py-4">
                      <Feather className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm">
                        Click to add a photo
                      </p>
                    </div>
                  )}
                </button>
                <input
                  ref={fileInputRef}
                  data-ocid="expressing.upload_button"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {addMutation.isPending && uploadProgress > 0 && (
                  <div className="space-y-1">
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${uploadProgress}%`,
                          background: "#00BCD4",
                        }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 text-center">
                      Uploading... {uploadProgress}%
                    </p>
                  </div>
                )}

                <Button
                  data-ocid="expressing.submit_button"
                  type="submit"
                  disabled={
                    addMutation.isPending || !title || !date || !imageFile
                  }
                  className="w-full text-white font-semibold"
                  style={{ background: "#722F37" }}
                >
                  {addMutation.isPending ? "Sharing..." : "Share Thoughts 🪶"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Content */}
        {isLoading ? (
          <div
            data-ocid="expressing.loading_state"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {["s1", "s2", "s3", "s4"].map((k) => (
              <Skeleton key={k} className="h-80 rounded-2xl" />
            ))}
          </div>
        ) : !posts || posts.length === 0 ? (
          <div data-ocid="expressing.empty_state" className="text-center py-28">
            <div className="text-6xl mb-4">🪶</div>
            <h3
              className="text-xl font-bold mb-2"
              style={{
                color: "#722F37",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              No thoughts shared yet
            </h3>
            <p className="text-gray-400 text-sm">
              Start expressing your heart.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={`${post.title}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                data-ocid={`expressing.item.${i + 1}`}
                className="group rounded-2xl overflow-hidden border border-gray-100 bg-white"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={post.image.getDirectURL()}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <h3
                        className="font-bold text-lg leading-snug mb-0.5"
                        style={{
                          color: "#722F37",
                          fontFamily: "'Playfair Display', serif",
                        }}
                      >
                        {post.title}
                      </h3>
                      {post.date && (
                        <p
                          className="text-xs font-semibold tracking-wide mb-3"
                          style={{ color: "#00BCD4" }}
                        >
                          {post.date}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      data-ocid={`expressing.delete_button.${i + 1}`}
                      onClick={() => deleteMutation.mutate(String(i))}
                      className="shrink-0 p-1.5 rounded-lg text-gray-300 hover:text-red-400 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {post.content && (
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-5">
                      {post.content}
                    </p>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
