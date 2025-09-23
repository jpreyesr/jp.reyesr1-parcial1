'use client';
import { Episode } from '@/types/Episode';
import { useEffect, useState } from 'react';
import EpisodeList from './Episodes/_components/EpisodeList';
import { toast } from 'sonner';
import EpisodeForm from './Episodes/_components/EpisodeForm';

export default function Home() {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [favorites, setFavorites] = useState<Episode[]>([]);

  useEffect(() => {
    const fetchEpisodes = async () => {
      const response = await fetch('https://rickandmortyapi.com/api/episode');
      const data = await response.json();
      const results: Episode[] = data.results;

      const episodesCharacters: Episode[] = await Promise.all(
        results.map(async (episode) => {
          const ids = episode.characters.map((url) => url.split('/').pop()).slice(0, 5);

          const res = await fetch(`https://rickandmortyapi.com/api/character/${ids.join(',')}`);
          const charactersData = await res.json();

          return {...episode,characters: Array.isArray(charactersData) ? charactersData : [charactersData]};
        })
      );

      setEpisodes(episodesCharacters);
    };

    fetchEpisodes();
  }, []);

  useEffect(() => {
    const storedFavorites = localStorage.getItem('favorites');
    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (episode: Episode) => {
    setFavorites((prev) => {
      const isFav = prev.some((fav) => fav.id === episode.id);
      if (isFav) {
        toast.info(`${episode.name} eliminado de favoritos`);
        return prev.filter((fav) => fav.id !== episode.id);
      } else {
        toast.success(`${episode.name} agregado a favoritos`);
        return [...prev, episode];
      }
    });
  };

  const addEpisode = (newEpisode: Episode) => {
    setEpisodes((prev) => [...prev, newEpisode]);
    toast.success(`${newEpisode.name} agregado correctamente`);
  };

  return (
    <main className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <div>
        <h2 className="text-xl font-bold mb-4">Episodios Rick Y Morty</h2>
        <EpisodeList
          episodes={episodes.filter(
            (ep) => !favorites.some((fav) => fav.id === ep.id)
          )}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      </div>

      <div className="bg-gray-100 rounded-xl p-4 shadow-md">
        <h2 className="text-xl font-bold mb-4">Episodios Favoritos</h2>
        {favorites.length > 0 ? (
          <EpisodeList
            episodes={favorites}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        ):(
          <p className="text-gray-500">No hay favoritos</p>
        )}
        <h2 className="text-xl font-bold mt-6 mb-4">Agregar nuevo episodio</h2>
        <EpisodeForm onAddEpisode={addEpisode} />
      </div>
    </main>
  );
}