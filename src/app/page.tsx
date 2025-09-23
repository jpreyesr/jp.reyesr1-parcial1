'use client';
import { Episode } from '@/types/Episode';
import { useEffect, useState } from 'react';
import EpisodeList from './Episodes/_components/EpisodeList';


export default function Home() {
  const [episodes, setEpisodes] = useState<Episode[]>([]);

  useEffect(() => {
    const fetchEpisodes = async () => {
      const responseEpisodes = await fetch('https://rickandmortyapi.com/api/episode');
      const data = await responseEpisodes.json();
      const results: Episode[] = data.results;

      const EpisodeDet: Episode[] = await Promise.all(
        results.map(async (episode) => {
          const res = await fetch('https://rickandmortyapi.com/api/character/1,2,3,4,5');
          const charactersData = await res.json();

          return {...episode, characters: Array.isArray(charactersData) ? charactersData : [charactersData]}
        }
      ));
      setEpisodes(EpisodeDet);
    }
    fetchEpisodes();
  },
  []);

  return (
    <main>
        <EpisodeList episodes={episodes} />
    </main>
  );
}