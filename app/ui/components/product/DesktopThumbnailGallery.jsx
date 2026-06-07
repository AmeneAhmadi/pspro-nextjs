"use client";

import { useState } from "react";
import clsx from "clsx";

export default function DesktopThumbnailGallery({ images, title, model }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModalIndex, setActiveModalIndex] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  if (!images || images.length === 0) return null;

  //calculate mouse position for zooming
  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomOrigin({ x, y });
  };

  const openModal = (index) => {
    setActiveModalIndex(index);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white py-2 px-4 w-full">
      {/* main photo with zoom option */}
      <div
        className="relative w-full aspect-square overflow-hidden cursor-zoom-in bg-gray-50 mb-4 rounded-lg"
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
      >
        <img
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-100 ease-linear pointer-events-none"
          style={{
            transform: isZooming ? "scale(2.5)" : "scale(1)",
            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
          }}
        />
      </div>

      {/* thumbnails under main photo in page */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.slice(1).map((img, index) => (
            <button
              key={index + 1}
              onClick={() => openModal(index + 1)}
              className={clsx(
                "flex-shrink-0 w-20 h-20 cursor-pointer border border-gray-300 rounded-md",
                "overflow-hidden hover:border-gray-500 transition-colors"
              )}
            >
              <img
                src={img}
                alt={`${title} - ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* thumbnail modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[120] bg-black/60 flex items-center justify-center pt-36 pb-10 px-4"
          onClick={() => setIsModalOpen(false)}
        >
          {/* main content */}
          <div
            className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-4xl max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b-2 border-gray-200 pb-4 mb-6">
              <h2 className="text-base font-bold text-gray-800">{title}</h2>
              <span className="text-gray-400 text-base font-bold">{model}</span>
            </div>

            <div className="flex flex-row gap-6 flex-1 min-h-0">
              {/* right part- display image */}
              <div
                className={clsx(
                  "flex-[2] relative flex justify-center items-center border border-gray-100",
                  "rounded-lg overflow-hidden h-[350px] md:h-[450px]"
                )}
              >
                <img
                  src={images[activeModalIndex]}
                  alt={title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              {/* left part- grid of thumbnails */}
              <div className="flex-1 overflow-y-auto pl-2 custom-scrollbar">
                <div className="grid grid-cols-3 gap-2 content-start">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveModalIndex(index)}
                      className={clsx(
                        "w-full aspect-square rounded-md overflow-hidden border-2 transition-colors cursor-pointer",
                        activeModalIndex === index
                          ? "border-red-500 shadow-sm"
                          : "border-gray-200 hover:border-red-400"
                      )}
                    >
                      <img
                        src={img}
                        alt={`thumbnail ${index}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
