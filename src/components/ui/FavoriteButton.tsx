"use client";
import { Heart } from "lucide-react";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import toast from "react-hot-toast";

export default function FavoriteButton({ id, size = "md" }: { id: string; size?: "sm" | "md" | "lg" }) {
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(id);
  const sizes = { sm: "w-8 h-8", md: "w-10 h-10", lg: "w-12 h-12" };
  const icons = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const added = toggle(id);
        toast.success(added ? "أضيفت إلى المفضلة ❤️" : "أزيلت من المفضلة");
      }}
      aria-label="إضافة للمفضلة"
      className={`${sizes[size]} rounded-full glass flex items-center justify-center hover:scale-110 transition active:scale-95`}
    >
      <Heart className={`${icons[size]} ${fav ? "fill-red-500 text-red-500" : ""}`} />
    </button>
  );
}
