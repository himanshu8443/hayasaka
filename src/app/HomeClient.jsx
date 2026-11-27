"use client";

import Homepage from "@/components/Homepage/Home";
import { useEffect, useState } from "react";

export default function HomeClient({ initialData = null }) {
  const [showtip, setShowtip] = useState(false);
  const [toturialComplete, setToturialComplete] = useState(false);

  useEffect(() => {
    try {
      const done = Boolean(
        JSON.parse(localStorage.getItem("toturialComplete") || "false")
      );
      setToturialComplete(done);
      if (done) return;

      const timer = setTimeout(() => {
        setShowtip(true);
      }, 5000);
      return () => clearTimeout(timer);
    } catch {
      // ignore storage access errors
    }
  }, []);

  const handleClick = () => {
    setShowtip(false);
    setToturialComplete(true);
    try {
      localStorage.setItem("toturialComplete", "true");
    } catch {
      // ignore storage access errors
    }
  };

  return (
    <div>
      {showtip && !toturialComplete && (
        <div className="absolute top-4 left-16 z-50">
          <div className="relative bg-[#3a3b3b] p-4 rounded-lg">
            <p className="text-lg text-gray-300">
              Create your own <span className="text-[#00e6e6]">Playlists</span>{" "}
              <br />
              and add songs to <span className="text-[#00e6e6]">Favourite</span>
            </p>
            <div className="flex items-center mt-2 justify-end">
              <button
                onClick={handleClick}
                className="bg-[#00e6e6] text-black px-3 py-2 rounded-lg"
              >
                Ok
              </button>
            </div>
            <div className="absolute top-2 -left-2 bg-[#3a3b3b] rotate-[50deg] w-6 h-6"></div>
          </div>
        </div>
      )}
      <div className="mx-auto relative flex flex-col w-11/12 text-white">
        <Homepage initialData={initialData} />
      </div>
    </div>
  );
}
