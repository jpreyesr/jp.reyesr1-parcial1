'use client';
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Episode } from "@/types/Episode";

interface EpisodeFormProps {
  onAddEpisode: (episode: Episode) => void;
}

interface FormValues {
  title: string;
  characters: string;
}

export default function EpisodeForm({ onAddEpisode }: EpisodeFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormValues>({ mode: "onChange" });

  const onSubmit = (data: FormValues) => {

    const ids = data.characters.split("-").map((id) => parseInt(id, 10));

    const newEpisode: Episode = {
        id: Date.now(), 
        name: data.title,
        air_date: new Date().toLocaleDateString(),
        episode: "Mejor Episodio",
        characters: ids.map((id) => ({
            id,
            name: `Personaje ${id}`,
            image: `https://rickandmortyapi.com/api/character/${id}`,
        })),
        url: `https://fakeapi.com/episode/${Date.now()}`,
        created: new Date().toISOString(),
    };

    onAddEpisode(newEpisode);
    toast.success("Episodio agregado correctamente ✅");
    reset(); 
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white shadow-lg rounded-2xl p-4 flex flex-col gap-4 w-full max-w-md">
      <input
        type="text"
        placeholder="Título"
        {...register("title", { required: true, minLength: 6 })}
        className="border rounded-lg p-2"
      />
      {errors.title && (
        <p className="text-red-500 text-sm">
          El titulo debe tener al menos 6 caracteres
        </p>
      )}
      <input
        type="text"
        placeholder="Personajes (ej: 12-14-1-23-8)"
        {...register("characters", {
          required: true,
          pattern: /^\d+-\d+-\d+-\d+-\d+$/,
        })}
        className="border rounded-lg p-2"
      />
      {errors.characters && (
        <p className="text-red-500 text-sm">
          El formato debe ser: 12-14-1-23-8
        </p>
      )}
      <button
        type="submit"
        disabled={!isValid}
        className={`px-4 py-2 rounded-lg text-white font-semibold transition-colors duration-300 ${
          isValid
            ? "bg-green-500 hover:bg-green-600"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        Guardar
      </button>
    </form>
  );
}