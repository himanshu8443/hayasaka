"use client";
import { homePageData } from "@/services/dataAPI";
import React, { useEffect, useRef, useState } from "react";
import { SwiperSlide } from "swiper/react";
import SongCard from "./SongCard";
import { useDispatch, useSelector } from "react-redux";
import SwiperLayout from "./Swiper";
import { setProgress } from "@/redux/features/loadingBarSlice";
import SongCardSkeleton from "./SongCardSkeleton";
import { GiMusicalNotes } from "react-icons/gi";
import SongBar from "./SongBar";
import OnlineStatus from "./OnlineStatus";
import ListenAgain from "./ListenAgain";

const Home = ({ initialData = null }) => {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(!initialData);
  const [salutation, setSalutation] = useState("Welcome to Hayasaka");
  const dispatch = useDispatch();
  const { activeSong, isPlaying } = useSelector((state) => state.player);
  const { languages } = useSelector((state) => state.languages);
  const lastFetchedLangKeyRef = useRef(initialData ? "english" : null);

  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour >= 5 && currentHour < 12) {
      setSalutation("Good morning");
    } else if (currentHour >= 12 && currentHour < 18) {
      setSalutation("Good afternoon");
    } else {
      setSalutation("Good evening");
    }
  }, []);

  useEffect(() => {
    const langKey = (Array.isArray(languages) ? languages : []).join(",");
    if (lastFetchedLangKeyRef.current === langKey && data) {
      return;
    }
    lastFetchedLangKeyRef.current = langKey;

    const fetchData = async () => {
      dispatch(setProgress(70));
      const res = await homePageData(languages);
      setData(res || null);
      dispatch(setProgress(100));
      setLoading(false);
    };
    fetchData();
  }, [languages]);

  const trendingSongs = Array.isArray(data?.trending?.songs)
    ? data.trending.songs
    : [];
  const trendingAlbums = Array.isArray(data?.trending?.albums)
    ? data.trending.albums
    : [];
  const charts = Array.isArray(data?.charts) ? data.charts : [];
  const albums = Array.isArray(data?.albums) ? data.albums : [];
  const playlists = Array.isArray(data?.playlists) ? data.playlists : [];

  return (
    <div>
      <OnlineStatus />
      <div className="mx-2 my-7">
        <h1 className="text-4xl font-bold text-white flex items-center gap-2">
          <span>{salutation}</span>
          <GiMusicalNotes aria-hidden="true" />
        </h1>
        <p className="mt-2 text-sm text-gray-400">
          Free, open-source music streaming web player
        </p>
      </div>

      <ListenAgain />

      {/* trending */}
      <SwiperLayout title={"Trending"}>
        {loading ? (
          <SongCardSkeleton />
        ) : (
          <>
            {trendingSongs.map((song) => (
              <SwiperSlide key={song?.id}>
                <SongCard
                  song={song}
                  activeSong={activeSong}
                  isPlaying={isPlaying}
                />
              </SwiperSlide>
            ))}

            {trendingAlbums.map((song) => (
              <SwiperSlide key={song?.id}>
                <SongCard
                  song={song}
                  activeSong={activeSong}
                  isPlaying={isPlaying}
                />
              </SwiperSlide>
            ))}
          </>
        )}
      </SwiperLayout>

      {/* top charts */}
      <div className="my-4 lg:mt-14">
        <h2 className=" text-white mt-4 text-2xl lg:text-3xl font-semibold mb-4 ">
          Top Charts
        </h2>
        <div className="grid lg:grid-cols-2 gap-x-10 max-h-96 lg:max-h-full lg:overflow-y-auto overflow-y-scroll">
          {loading ? (
            <div className=" w-[90vw] overflow-x-hidden">
              <SongCardSkeleton />
            </div>
          ) : (
            charts.slice(0, 10).map((playlist, index) => (
              <SongBar key={playlist?.id} playlist={playlist} i={index} />
            ))
          )}
        </div>
      </div>

      {/* New Releases */}
      <SwiperLayout title={"New Releases"}>
        {loading ? (
          <SongCardSkeleton />
        ) : (
          albums.map((song) => (
            <SwiperSlide key={song?.id}>
              <SongCard
                song={song}
                activeSong={activeSong}
                isPlaying={isPlaying}
              />
            </SwiperSlide>
          ))
        )}
      </SwiperLayout>

      {/* featured playlists */}
      <SwiperLayout title={"Featured Playlists"}>
        {loading ? (
          <SongCardSkeleton />
        ) : (
          playlists.map((song) => (
            <SwiperSlide key={song?.id}>
              <SongCard
                key={song?.id}
                song={song}
                activeSong={activeSong}
                isPlaying={isPlaying}
              />
            </SwiperSlide>
          ))
        )}
      </SwiperLayout>
    </div>
  );
};

export default Home;
