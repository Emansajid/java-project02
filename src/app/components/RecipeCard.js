"use client";
import { useRouter } from "next/navigation";

export default function RecipeCard({ recipe }) {
  
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/recipes/${recipe.id}`)}
      className="cursor-pointer bg-white shadow-md rounded-xl overflow-hidden hover:scale-105 transition-transform duration-200"
    >
      <img
        src={recipe.image}
        alt={recipe.name}
        className="w-full h-32 object-cover"
      />
      <div className="p-2 text-center">
        <h3 className="text-sm font-semibold">{recipe.name}</h3>
      </div>
    </div>
  );
}
