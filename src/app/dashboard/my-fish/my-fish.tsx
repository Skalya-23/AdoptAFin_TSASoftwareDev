"use client";
import React, { useState, useRef, useEffect } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { AdoptedFish } from "@/lib/types";
import { FishRenderer } from "@/components/FishRenderer";


export function ViewMyFish({
  fishList,
  userEmail
}: {
  fishList: AdoptedFish[];
  userEmail: string;
}) {
  // const [fishList, setFishList] = useState<UsersAdoptedFish[]>(dummyFishData); // Initialize with dummy data
  const [currentFishList, setCurrentFishList] = useState<AdoptedFish[]>(fishList);
  const [viewMode, setViewMode] = useState<"outdoors-v12" | "satellite-v9">(
    "outdoors-v12"
  );
  const [worldMode, setWorldMode] = useState<"mercator" | "globe">("mercator");
  const mapNode = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const popupsRef = useRef<mapboxgl.Popup[]>([]);
  const [viewingFish, setViewingFish] = useState<number | null>(null);
  const [isUpdatingLocations, setIsUpdatingLocations] = useState(false);

  useEffect(() => {
    setCurrentFishList(fishList);
  }, [fishList]);

  // Auto-update fish locations every 5 seconds
  useEffect(() => {
    const updateFishLocations = async () => {
      try {
        setIsUpdatingLocations(true);
        const response = await fetch('/api/update-fish-locations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userEmail }),
        });

        if (response.ok) {
          const data = await response.json();
          setCurrentFishList(data.fishList);
        }
      } catch (error) {
        console.error('Error updating fish locations:', error);
      } finally {
        setIsUpdatingLocations(false);
      }
    };

    // Start the interval
    const interval = setInterval(updateFishLocations, 5000); // Update every 5 seconds

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, [userEmail]);

  const zoomToFish = (longitude: number, latitude: number) => {
    if (!mapRef.current) return;

    mapRef.current.flyTo({
      center: [longitude, latitude],
      zoom: 15, // Zoom level for detailed view
      duration: 2000, // Animation duration in milliseconds
      essential: true, // This animation is considered essential with respect to prefers-reduced-motion
    });
  };

  // Initialize map (runs once)
  useEffect(() => {
    if (!mapNode.current || typeof window === "undefined") return;

    const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
    if (!TOKEN) {
      console.error("Mapbox Access Token is missing!");
      return;
    }

    const map = new mapboxgl.Map({
      container: mapNode.current,
      accessToken: TOKEN,
      style: `mapbox://styles/mapbox/${viewMode}`,
      center: [-100, 40],
      zoom: 3,
      projection: worldMode,
      pitchWithRotate: false,
      dragRotate: false,
    });

    mapRef.current = map;

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      popupsRef.current.forEach((popup) => popup.remove());
      map.remove();
    };
  }, []); // Empty dependency array - only run once

  // Handle view mode changes
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setStyle(`mapbox://styles/mapbox/${viewMode}`);
  }, [viewMode]);

  // Handle world mode changes
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setProjection(worldMode);
  }, [worldMode]);

  // Handle markers
  useEffect(() => {
    if (!mapRef.current || !currentFishList.length) return;

    // Clear existing markers and popups
    markersRef.current.forEach((marker) => marker.remove());
    popupsRef.current.forEach((popup) => popup.remove());
    markersRef.current = [];
    popupsRef.current = [];

    // Add new markers
    currentFishList.forEach(({ x, y, name, price, species }) => {
      // Ensure coordinates are numbers and in correct format [longitude, latitude]
      const longitude = Number(x);
      const latitude = Number(y);
      const popupContent = document.createElement("div");
      // popupContent.className = "bg-white rounded-lg shadow-lg p-4 max-w-sm border bg-green-500 border-gray-200";
      popupContent.innerHTML = `
        <h2 class="text-xl font-bold text-gray-800 mb-3 font-love-ya">${name}</h2>
        <div class="space-y-2 font-love-ya">
          <p class="text-gray-700 flex items-center">
            <span class="mr-2 text-green-500 font-semibold">💰</span>
            <span class="font-medium">$${price.toFixed(2)}</span>
          </p>
          <p class="text-gray-700 flex items-center">
            <span class="mr-2 text-blue-500 font-semibold">📍</span>
            <span class="font-medium">(${longitude.toFixed(
              4
            )}, ${latitude.toFixed(4)})</span>
          </p>
          <p class="text-gray-700 flex items-center">
            <span class="mr-2 text-purple-500 font-semibold">🐠</span>
            <span class="font-medium">${species}</span>
          </p>
        </div>
      `;

      // Create custom marker element with fish icon
      const markerElement = document.createElement("div");
      markerElement.style.cssText = `
        width: 40px;
        height: 40px;
        background: linear-gradient(135deg, #0891b2, #0e7490);
        border: 3px solid #ffffff;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        transition: all 0.2s ease;
        transform-origin: center center;
      `;

      // Add fish emoji/icon
      const fishIcon = document.createElement("span");
      fishIcon.style.cssText = `
        font-size: 20px;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
        display: block;
        line-height: 1;
        transition: all 0.2s ease;
      `;
      fishIcon.textContent = "🐟";
      markerElement.appendChild(fishIcon);

      // Add hover effects
      markerElement.addEventListener("mouseenter", () => {
        markerElement.style.boxShadow = "0 6px 20px rgba(8, 145, 178, 0.4)";
        markerElement.style.background =
          "linear-gradient(135deg, #0ea5e9, #0891b2)";
        markerElement.style.borderColor = "#38bdf8";
        markerElement.style.borderWidth = "4px";
      });

      markerElement.addEventListener("mouseleave", () => {
        markerElement.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)";
        markerElement.style.background =
          "linear-gradient(135deg, #0891b2, #0e7490)";
        markerElement.style.borderColor = "#ffffff";
        markerElement.style.borderWidth = "3px";
      });

      // Add click/active effects
      markerElement.addEventListener("mousedown", () => {
        markerElement.style.background =
          "linear-gradient(135deg, #0369a1, #075985)";
        markerElement.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.4)";
      });

      markerElement.addEventListener("mouseup", () => {
        markerElement.style.background =
          "linear-gradient(135deg, #0ea5e9, #0891b2)";
        markerElement.style.boxShadow = "0 6px 20px rgba(8, 145, 178, 0.4)";
      });

      // const popup = new mapboxgl.Popup({
      //   offset: 25,
      //   closeButton: true,
      //   closeOnClick: false,
      //   // className: 'border border-gray-200',
      // }).setHTML(popupContent.innerHTML);

      // Add click event to marker to close other popups
      markerElement.addEventListener("click", () => {
        // Close all other popups
        // popupsRef.current.forEach(otherPopup => {
        //   if (otherPopup !== popup) {
        //     otherPopup.remove();
        //   }
        // });
      });

      const marker = new mapboxgl.Marker({
        element: markerElement,
        anchor: "center", // Anchor marker at its center
      })
        .setLngLat([longitude, latitude]) // Use processed coordinates
        // .setPopup(popup)
        .addTo(mapRef.current!);

      marker.getElement().addEventListener("click", () => {
        setViewingFish(currentFishList.findIndex(
          (f) => f.name === name
        ));
        zoomToFish(longitude, latitude);
      });

      markersRef.current.push(marker);
      // popupsRef.current.push(popup);
    });
  }, [currentFishList]); // Only re-run when currentFishList changes

  return (
    <div className="flex h-screen">
      <div className="w-[30%] absolute p-6 rounded-lg mr-4 z-10">
        <div className="bg-black/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg ">
          <h1
            className="text-3xl font-bold text-center text-white mb-6 font-love-ya drop-shadow-lg
          "
          >
            My Fish
            {isUpdatingLocations && (
              <span className="ml-2 text-sm text-cyan-400 animate-pulse">
                🐟 updating...
              </span>
            )}
          </h1>
          <div className="overflow-y-auto max-h-[calc(80vh-200px)]">
            {currentFishList.length === 0 ? (
              <p className="text-center text-gray-300 drop-shadow-lg">
                No fish found.
              </p>
            ) : (
              <ul className="space-y-4">
                {[...currentFishList]
                  .sort((a, b) => a.name.localeCompare(b.name))
                  .map((fish) => (
                  <li
                    key={fish.id}
                    className="bg-gray-900/80 hover:bg-gray-800/80 p-4 rounded-lg shadow-sm hover:shadow-md cursor-pointer group transition-all duration-300 ease-in-out"
                    onClick={() => {
                      setViewingFish(currentFishList.findIndex(
                        (f) => f.name === fish.name
                      ));
                      zoomToFish(fish.x, fish.y)
                    }}
                  >
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                      <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center">
                        <FishRenderer fish={fish} size="small" showCustomizations={true} />
                      </div>
                      <div className="flex-1">
                        <strong className="block text-lg font-semibold text-cyan-600 group-hover:text-cyan-500 transition-all duration-300 ease-in-out">
                          {fish.name}
                        </strong>
                        <p className="text-gray-300 group-hover:text-gray-200 text-sm">
                          Species: {fish.species}
                        </p>
                        <p className="text-gray-200 group-hover:text-amber-400 text-sm">
                          Click to view
                        </p>
                        <p className="text-gray-500 text-xs">
                          📍 ({fish.x.toFixed(4)}, {fish.y.toFixed(4)})
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
        </div>
      </div>
      <div className="flex-1 flex flex-col relative w-full h-full">
        <div ref={mapNode} className="w-full h-full  overflow-hidden" />
        <div className="flex flex-col gap-4 absolute top-4 right-4">
          <div className="bg-gray-800/90 text-white px-3 py-2 rounded-lg text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="absolute w-2 h-2 bg-green-400 rounded-full animate-ping"></span>

              <span>Auto-updating fish locations</span>
            </div>
          </div>
          <button
            className="bg-gray-800 text-white px-4 py-2 rounded-lg"
            onClick={() =>
              setViewMode(
                viewMode === "outdoors-v12" ? "satellite-v9" : "outdoors-v12"
              )
            }
          >
            Toggle View (
            {viewMode === "outdoors-v12" ? <b>streets</b> : "streets"}/
            {viewMode === "satellite-v9" ? <b>satellite</b> : "satellite"})
          </button>
          <button
            className="bg-gray-800 text-white px-4 py-2 rounded-lg"
            onClick={() =>
              setWorldMode(worldMode === "mercator" ? "globe" : "mercator")
            }
          >
            Toggle World ({worldMode === "mercator" ? <b>flat</b> : "flat"}/
            {worldMode === "globe" ? <b>globe</b> : "globe"})
          </button>
        </div>
      </div>
      {viewingFish !== null && (
        <div className="fixed bottom-0 right-0 bg-gray-800/80 backdrop-blur-md p-4 rounded-t-lg shadow-lg z-20">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white font-love-ya">
              Viewing Fish
            </h2>
            <button
              className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
              onClick={() => setViewingFish(null)}
            >
              Close
            </button>
          </div>
          <div className="mt-4">
            {currentFishList[viewingFish] ? (
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 flex-shrink-0">
                  <FishRenderer fish={currentFishList[viewingFish]} size="medium" showCustomizations={true} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-cyan-600 font-love-ya">
                    {currentFishList[viewingFish].name}
                  </h3>
                  <p className="text-gray-300">
                    Species: {currentFishList[viewingFish].species}
                  </p>  
                  <p className={`${
                    currentFishList[viewingFish].rarity === "legendary"
                      ? "text-amber-400"
                      : currentFishList[viewingFish].rarity === "epic"
                      ? "text-purple-400"
                      : currentFishList[viewingFish].rarity === "rare" 
                      ? "text-blue-400"
                      : "text-gray-300"
                  }`}>
                    Rarity: {currentFishList[viewingFish].rarity.charAt(0).toUpperCase() + currentFishList[viewingFish].rarity.slice(1)}
                  </p>
                  <p className="text-gray-500 text-xs">
                    📍 ({currentFishList[viewingFish].x.toFixed(4)},{" "}
                    {currentFishList[viewingFish].y.toFixed(4)})
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-gray-300">No fish data available.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewMyFish;
