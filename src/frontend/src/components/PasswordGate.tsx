import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Lock } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { backendInterface } from "../backend";

interface PasswordGateProps {
  actor: backendInterface | null;
  isFetching: boolean;
  onSuccess: () => void;
}

const HEARTS = [0, 1, 2, 3, 4, 5, 6, 7];

export default function PasswordGate({
  actor,
  isFetching,
  onSuccess,
}: PasswordGateProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor || isFetching) return;
    setIsLoading(true);
    setError("");
    try {
      const valid = await actor.verifyPassword(password);
      if (valid) {
        onSuccess();
      } else {
        setError("Incorrect password. This space is private. 💔");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #722F37 0%, #3d1219 40%, #1a0a0e 100%)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {HEARTS.map((i) => (
          <div
            key={`heart-${i}`}
            className="absolute text-white/[0.06] font-serif"
            style={{
              fontSize: `${60 + i * 20}px`,
              left: `${(i * 13) % 90}%`,
              top: `${(i * 17) % 80}%`,
              transform: `rotate(${i * 15}deg)`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div
          className="rounded-2xl p-8 md:p-10"
          style={{
            background: "rgba(255,255,255,0.97)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
          }}
        >
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Heart
                className="w-10 h-10 fill-current"
                style={{ color: "#722F37" }}
              />
            </div>
            <h1
              className="text-4xl font-bold mb-2"
              style={{
                color: "#722F37",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Aav's Heart
            </h1>
            <p
              className="text-gray-500 text-sm tracking-widest uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Our Private Space
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                data-ocid="password.input"
                type="password"
                placeholder="Enter the secret password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-12 border-gray-200"
              />
            </div>
            {error && (
              <p
                data-ocid="password.error_state"
                className="text-sm text-center"
                style={{ color: "#722F37" }}
              >
                {error}
              </p>
            )}
            <Button
              data-ocid="password.submit_button"
              type="submit"
              disabled={isLoading || isFetching || !password}
              className="w-full h-12 text-white font-semibold tracking-wider text-sm uppercase"
              style={{ background: "#722F37" }}
            >
              {isLoading || isFetching ? "Verifying..." : "Enter ♥"}
            </Button>
          </form>

          <p className="text-center text-gray-400 text-xs mt-6">
            This is a private sanctuary. Only those with love may enter.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
