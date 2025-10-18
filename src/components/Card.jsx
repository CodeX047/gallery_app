import React, { useState } from "react";

const Card = ({ item }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-60 h-52 rounded-xl overflow-hidden cursor-pointer shadow-lg transform transition-transform duration-300 hover:scale-105  hover:shadow-2xl group">
      <a href={item.url} target="_blank" rel="noopener noreferrer">
        <img
          src={item.download_url}
          alt={item.author}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover rounded-xl transform transition-transform duration-500 ${
            loaded ? "group-hover:scale-110 group-hover:rotate-1" : "opacity-0"
          }`}
        />

        {!loaded && (
          <div className="absolute inset-0 rounded-xl pointer-events-none">
            <div className="h-full w-full bg-gradient-to-tr from-purple-400/30 via-pink-400/30 to-indigo-400/30 animate-pulse rounded-xl"></div>
          </div>
        )}

        {loaded && (
          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-xl">
            <h2 className="text-white font-semibold text-sm animate-pulse">
              {item.author}
            </h2>
          </div>
        )}
      </a>
    </div>
  );
};

export default Card;
