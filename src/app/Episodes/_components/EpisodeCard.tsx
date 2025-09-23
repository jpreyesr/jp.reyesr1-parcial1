'use client';
import { Episode } from "@/types/Episode";
import Image from "next/image";

interface EpisodeCardProps {
  episode: Episode;
  isFavorite: boolean;
  onToggleFavorite: (episode: Episode) => void;
}

export default function EpisodeCard({ episode, isFavorite, onToggleFavorite }: EpisodeCardProps) {
    
  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 flex flex-col items-center w-full">
      <div className="flex flex-row items-center justify-between w-full">
        <h2 className="text-lg font-bold capitalize">{episode.name}</h2>
        <h2>{episode.episode} - {episode.air_date}</h2>
      </div>

      <div className="flex flex-row gap-2 overflow-x-auto mt-4">
        {episode.characters.map((character) => (
          <div key={character.id} className="flex flex-col items-center">
            <Image
              src={character.image}
              alt={character.name}
              width={50}
              height={50}
              className="rounded-full"
            />
            <p className="text-sm text-center">{character.name}</p>
          </div>
        ))}
      </div>
        <button onClick={() => onToggleFavorite(episode)} className={`ml-3 px-4 py-2 text-white font-semibold rounded-lg transition-colors duration-300 
                ${isFavorite ? "bg-red-500 hover:bg-red-600" : "bg-blue-500 hover:bg-blue-600"}`} aria-label="toggle favorite">
                {isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}
        </button>
    </div>
  );
}