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
import { Plus, Sparkles, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Hobby } from "../backend";
import { useActor } from "../hooks/useActor";

function generateId() {
  return `hobby_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

interface HobbiesPageProps {
  person: string;
  title: string;
  subtitle: string;
  emptyMessage: string;
}

export default function HobbiesPage({
  person,
  title,
  subtitle,
  emptyMessage,
}: HobbiesPageProps) {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [emoji, setEmoji] = useState("🎯");

  const { data: hobbies, isLoading } = useQuery<Hobby[]>({
    queryKey: ["hobbies", person],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHobbiesByPerson(person);
    },
    enabled: !!actor && !isFetching,
  });

  const addMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      const id = generateId();
      await actor.createHobby(id, { name, description, emoji, person });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hobbies", person] });
      toast.success("Hobby added! ✨");
      setOpen(false);
      setName("");
      setDescription("");
      setEmoji("🎯");
    },
    onError: () => {
      toast.error("Failed to add hobby.");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("No actor");
      await actor.deleteHobby(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hobbies", person] });
      toast.success("Hobby removed.");
    },
    onError: () => {
      toast.error("Failed to delete hobby.");
    },
  });

  const scope = person === "his" ? "his_hobbies" : "her_hobbies";

  return (
    <div className="min-h-[60vh] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5" style={{ color: "#722F37" }} />
              <span className="text-xs uppercase tracking-widest text-gray-400">
                Passions &amp; interests
              </span>
            </div>
            <h1
              className="text-4xl font-bold"
              style={{
                color: "#722F37",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              {title}
            </h1>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                data-ocid={`${scope}.add_button`}
                className="flex items-center gap-2 text-white font-semibold"
                style={{ background: "#722F37" }}
              >
                <Plus className="w-4 h-4" /> Add Hobby
              </Button>
            </DialogTrigger>
            <DialogContent data-ocid={`${scope}.dialog`} className="max-w-md">
              <DialogHeader>
                <DialogTitle
                  style={{
                    color: "#722F37",
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  Add a Hobby ✨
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
                  data-ocid={`${scope}.emoji.input`}
                  placeholder="Emoji (e.g. 🎮 🎨 📚)"
                  value={emoji}
                  onChange={(e) => setEmoji(e.target.value)}
                />
                <Input
                  data-ocid={`${scope}.name.input`}
                  placeholder="Hobby name..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Textarea
                  data-ocid={`${scope}.description.textarea`}
                  placeholder="Tell us about this hobby..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
                <Button
                  data-ocid={`${scope}.submit_button`}
                  type="submit"
                  disabled={addMutation.isPending || !name}
                  className="w-full text-white font-semibold"
                  style={{ background: "#722F37" }}
                >
                  {addMutation.isPending ? "Adding..." : "Add Hobby ✨"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div
            data-ocid={`${scope}.loading_state`}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5"
          >
            {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
              <Skeleton key={k} className="h-40 rounded-2xl" />
            ))}
          </div>
        ) : !hobbies || hobbies.length === 0 ? (
          <div data-ocid={`${scope}.empty_state`} className="text-center py-24">
            <div className="text-6xl mb-4">💫</div>
            <h3
              className="text-xl font-bold mb-2"
              style={{
                color: "#722F37",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              No hobbies yet
            </h3>
            <p className="text-gray-400 text-sm">{emptyMessage}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {hobbies.map((hobby, i) => (
              <motion.div
                key={`${hobby.name}-${i}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                data-ocid={`${scope}.item.${i + 1}`}
                className="group relative p-5 rounded-2xl border border-gray-100 bg-white"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                    style={{ background: "rgba(114,47,55,0.08)" }}
                  >
                    {hobby.emoji || "🎯"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="font-bold text-base mb-1"
                      style={{
                        color: "#722F37",
                        fontFamily: "'Playfair Display', serif",
                      }}
                    >
                      {hobby.name}
                    </h3>
                    {hobby.description && (
                      <p className="text-gray-500 text-xs line-clamp-3">
                        {hobby.description}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  data-ocid={`${scope}.delete_button.${i + 1}`}
                  onClick={() => deleteMutation.mutate(String(i))}
                  className="absolute top-3 right-3 p-1.5 rounded-lg text-gray-200 hover:text-red-400 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
