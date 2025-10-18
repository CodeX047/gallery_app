import axios from "axios";
import React, { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Card from "./components/Card";
import Pagination from "./components/Pagination";

const App = () => {
  const [pics, setPics] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const getData = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=15`
      );
      setPics(res.data);
    } catch (err) {
      console.error("Error fetching images:", err);
      setError(true);
      setPics([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [index]);

  return (
    <div className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] text-white min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Photo Gallery</h1>
      {loading ? (
        <Loader />
      ) : error ? (
        <div className="flex justify-center items-center h-[80vh] text-red-500 font-bold">
          Failed to load images. Please try again.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {pics.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </div>
          <Pagination index={index} setIndex={setIndex} setPics={setPics} />
        </>
      )}
    </div>
  );
};

export default App;
