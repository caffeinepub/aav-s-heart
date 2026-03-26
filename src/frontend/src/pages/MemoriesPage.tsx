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
import { Camera, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import type { Memory } from "../backend";
import { useActor } from "../hooks/useActor";

function generateId() {
  return `mem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export default function MemoriesPage() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: memories, isLoading } = useQuery<Memory[]>({
    queryKey: ["memories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMemories();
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
      await actor.createMemory(id, { title, description, date, image: blob });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["memories"] });
      toast.success("Memory saved! 💝");
      setOpen(false);
      setTitle("");
      setDescription("");
      setDate("");
      setImageFile(null);
      setImagePreview(null);
      setUploadProgress(0);
    },
    onError: () => {
      toast.error("Failed to save memory. Please try again.");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("No actor");
      await actor.deleteMemory(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["memories"] });
      toast.success("Memory removed.");
    },
    onError: () => {
      toast.error("Failed to delete memory.");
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
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Camera className="w-5 h-5" style={{ color: "#722F37" }} />
              <span className="text-xs uppercase tracking-widest text-gray-400">
                Our collection
              </span>
            </div>
            <h1
              className="text-4xl font-bold"
              style={{
                color: "#722F37",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Our Memories
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Every photo tells a story of us.
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                data-ocid="memories.add_button"
                className="flex items-center gap-2 text-white font-semibold"
                style={{ background: "#722F37" }}
              >
                <Plus className="w-4 h-4" /> Add Memory
              </Button>
            </DialogTrigger>
            <DialogContent data-ocid="memories.dialog" className="max-w-lg">
              <DialogHeader>
                <DialogTitle
                  style={{
                    color: "#722F37",
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  Add a New Memory ♥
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
                  data-ocid="memories.title.input"
                  placeholder="Memory title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <Textarea
                  data-ocid="memories.description.textarea"
                  placeholder="Describe this special moment..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
                <Input
                  data-ocid="memories.date.input"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />

                {/* Photo upload — use a button wrapping the visual content */}
                <button
                  type="button"
                  data-ocid="memories.dropzone"
                  className="w-full border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-[#722F37]/40 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="py-4">
                      <Camera className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm">
                        Click to select a photo
                      </p>
                    </div>
                  )}
                </button>
                <input
                  ref={fileInputRef}
                  data-ocid="memories.upload_button"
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
                  data-ocid="memories.submit_button"
                  type="submit"
                  disabled={
                    addMutation.isPending || !title || !date || !imageFile
                  }
                  className="w-full text-white font-semibold"
                  style={{ background: "#722F37" }}
                >
                  {addMutation.isPending ? "Saving..." : "Save Memory ♥"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div
            data-ocid="memories.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
              <Skeleton key={k} className="h-72 rounded-2xl" />
            ))}
          </div>
        ) : !memories || memories.length === 0 ? (
          <div data-ocid="memories.empty_state" className="text-center py-24">
            <div className="text-6xl mb-4">📷</div>
            <h3
              className="text-xl font-bold mb-2"
              style={{
                color: "#722F37",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              No memories yet
            </h3>
            <p className="text-gray-400 text-sm">
              Start adding your beautiful memories together!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {memories.map((memory, i) => (
              <motion.div
                key={`${memory.title}-${i}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                data-ocid={`memories.item.${i + 1}`}
                className="group relative rounded-2xl overflow-hidden border border-gray-100 bg-white"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={memory.image.getDirectURL()}
                    alt={memory.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3
                        className="font-bold text-base mb-1 truncate"
                        style={{
                          color: "#722F37",
                          fontFamily: "'Playfair Display', serif",
                        }}
                      >
                        {memory.title}
                      </h3>
                      {memory.description && (
                        <p className="text-gray-500 text-xs line-clamp-2 mb-1">
                          {memory.description}
                        </p>
                      )}
                      {memory.date && (
                        <p
                          className="text-xs font-semibold"
                          style={{ color: "#00BCD4" }}
                        >
                          {memory.date}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      data-ocid={`memories.delete_button.${i + 1}`}
                      onClick={() => deleteMutation.mutate(String(i))}
                      className="shrink-0 p-1.5 rounded-lg text-gray-300 hover:text-red-400 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
