import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-3">
      <div className="flex items-center justify-center gap-2">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-4 w-4 bg-white rounded-sm animate-bounce"
            style={{ animationDelay: `${i * 0.2}s` }}
          ></div>
        ))}
      </div>
      <p className="text-gray-300 text-sm animate-pulse tracking-wider">
        Loading gallery...
      </p>
    </div>
  );
};

export default Loader;
