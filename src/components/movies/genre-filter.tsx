"use client"

import * as React from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Genre } from "@/lib/types"

interface GenreFilterProps {
  genres: Genre[];
  selectedGenre: number | null;
  onGenreChange: (genreId: number | null) => void;
  title?: string;
}

export function GenreFilter({ genres, selectedGenre, onGenreChange, title = 'All Genres' }: GenreFilterProps) {
  const handleValueChange = (value: string) => {
    onGenreChange(value === "all" ? null : Number(value));
  };
  
  return (
    <div className="w-full md:w-auto md:min-w-[200px]">
      <Select onValueChange={handleValueChange} defaultValue={selectedGenre ? String(selectedGenre) : "all"}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={title} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{title}</SelectItem>
          {genres.map((genre) => (
            <SelectItem key={genre.id} value={String(genre.id)}>
              {genre.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
