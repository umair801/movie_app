import React from "react";
import { Star, Calendar, Globe } from "lucide-react";

const MovieCard = ({
  movie: { title, vote_average, poster_path, release_date, original_language },
}) => {
  return (
    <div className="movie-card">
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : "/no-movie.png"
        }
        alt={title}
      />
      
      <div className="p-3 flex flex-col h-full">
        {/* Title */}
        <h3 className="font-bold text-base text-white mb-2 line-clamp-2" title={title}>
          {title}
        </h3>

        {/* Metadata row */}
        <div className="flex items-center gap-2 text-sm text-gray-300 flex-wrap">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400" fill="currentColor" />
            <span>{vote_average.toFixed(1)}</span>
          </div>

          <span>•</span>

          {/* Language */}
          <div className="flex items-center gap-1">
            <Globe className="w-3 h-3 text-cyan-400" />
            <span className="uppercase">{original_language}</span>
          </div>

          <span>•</span>

          {/* Year */}
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-purple-400" />
            <span>{release_date ? release_date.split("-")[0] : "N/A"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;