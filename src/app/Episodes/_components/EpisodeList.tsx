'use client';

import { Episode } from "@/types/Episode";
import EpisodeCard from "./EpisodeCard";

interface EpisodeListProps {
  episodes: Episode[];
  favorites: Episode[];
  onToggleFavorite: (episode: Episode) => void;
}

export default function EpisodeList({ episodes, favorites, onToggleFavorite }: EpisodeListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 p-4">
      {episodes.map((episode) => (
        <EpisodeCard
        key={episode.id}
        episode={episode}
        isFavorite={favorites.some(fav => fav.id === episode.id)}
        onToggleFavorite={onToggleFavorite}
      />
      ))}
    </div>
  );
}