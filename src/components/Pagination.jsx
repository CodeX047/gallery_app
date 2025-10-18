import React from "react";

const Pagination = ({ index, setIndex, setPics }) => {
  return (
    <div className="flex justify-center items-center gap-6 p-4">
      <button
        onClick={() => {
          if (index > 1) {
            setIndex((prev) => prev - 1);
            setPics([]);
          }
        }}
        className="border-2 border-gray-600 py-2 px-5 font-semibold text-sm bg-[#121212] rounded-lg hover:bg-gray-800 transition-all duration-200 active:scale-95 cursor-pointer"
      >
        Prev
      </button>

      <h4 className="text-white font-bold text-lg">{index}</h4>

      <button
        onClick={() => {
          setIndex((prev) => prev + 1);
          setPics([]);
        }}
        className="border-2 border-gray-600 py-2 px-5 font-semibold text-sm bg-[#121212] rounded-lg hover:bg-gray-800 transition-all duration-200 active:scale-95 cursor-pointer"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
