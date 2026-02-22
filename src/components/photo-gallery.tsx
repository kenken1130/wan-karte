"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Calendar, Tag, PawPrint } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Photo {
  id: number;
  url: string;
  caption: string | null;
  uploadedAt: string;
  pet?: { id: number; name: string } | null;
  purchase?: { id: number; productName: string } | null;
}

interface PhotoGalleryProps {
  photos: Photo[];
  onDelete?: (id: number) => void;
}

export function PhotoGallery({ photos, onDelete }: PhotoGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (photos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <span className="text-3xl">📷</span>
        </div>
        <p className="text-gray-400 text-lg font-medium">写真がありません</p>
        <p className="text-gray-400 text-sm mt-1">写真を追加してみましょう</p>
      </div>
    );
  }

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % photos.length);
    }
  };

  const goPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + photos.length) % photos.length
      );
    }
  };

  const currentPhoto =
    lightboxIndex !== null ? photos[lightboxIndex] : null;

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
  };

  return (
    <>
      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer border-2 border-gray-100 hover:border-amber-300 transition-all hover:shadow-md"
            onClick={() => openLightbox(index)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.url}
              alt={photo.caption || "写真"}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            {photo.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white text-xs font-medium truncate">
                  {photo.caption}
                </p>
              </div>
            )}
            {photo.pet && (
              <div className="absolute top-2 left-2">
                <Badge className="bg-amber-500/90 text-white text-xs border-0">
                  {photo.pet.name}
                </Badge>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && currentPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 text-white/80 hover:text-white bg-black/30 rounded-full p-2"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Nav buttons */}
          {photos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white/80 hover:text-white bg-black/30 rounded-full p-2"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white/80 hover:text-white bg-black/30 rounded-full p-2"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </>
          )}

          {/* Image + info */}
          <div
            className="max-w-4xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentPhoto.url}
              alt={currentPhoto.caption || "写真"}
              className="max-w-full max-h-[75vh] object-contain rounded-lg"
            />
            <div className="mt-4 text-center space-y-2">
              {currentPhoto.caption && (
                <p className="text-white text-lg font-medium">
                  {currentPhoto.caption}
                </p>
              )}
              <div className="flex items-center justify-center gap-3 text-white/70 text-sm">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(currentPhoto.uploadedAt)}
                </span>
                {currentPhoto.pet && (
                  <span className="flex items-center gap-1">
                    <PawPrint className="w-3.5 h-3.5" />
                    {currentPhoto.pet.name}
                  </span>
                )}
                {currentPhoto.purchase && (
                  <span className="flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" />
                    {currentPhoto.purchase.productName}
                  </span>
                )}
              </div>
              <p className="text-white/50 text-xs">
                {lightboxIndex + 1} / {photos.length}
              </p>
              {onDelete && (
                <button
                  onClick={() => {
                    onDelete(currentPhoto.id);
                    closeLightbox();
                  }}
                  className="text-red-400 hover:text-red-300 text-sm mt-2"
                >
                  この写真を削除
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Timeline view: photos grouped by month
export function PhotoTimeline({ photos }: { photos: Photo[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (photos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <span className="text-3xl">📷</span>
        </div>
        <p className="text-gray-400 text-lg font-medium">写真がありません</p>
      </div>
    );
  }

  // Group by month
  const grouped: Record<string, Photo[]> = {};
  for (const photo of photos) {
    const d = new Date(photo.uploadedAt);
    const key = `${d.getFullYear()}年${d.getMonth() + 1}月`;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(photo);
  }

  const allPhotos = photos; // flat for lightbox nav
  const currentPhoto =
    lightboxIndex !== null ? allPhotos[lightboxIndex] : null;

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  };

  return (
    <>
      <div className="space-y-8">
        {Object.entries(grouped).map(([month, monthPhotos]) => (
          <div key={month}>
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-500" />
              {month}
              <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-xs">
                {monthPhotos.length}枚
              </Badge>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {monthPhotos.map((photo) => {
                const globalIndex = allPhotos.findIndex(
                  (p) => p.id === photo.id
                );
                return (
                  <div
                    key={photo.id}
                    className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer border-2 border-gray-100 hover:border-amber-300 transition-all hover:shadow-md"
                    onClick={() => setLightboxIndex(globalIndex)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.url}
                      alt={photo.caption || "写真"}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white text-xs">
                        {formatDate(photo.uploadedAt)}
                      </p>
                      {photo.caption && (
                        <p className="text-white/80 text-xs truncate">
                          {photo.caption}
                        </p>
                      )}
                    </div>
                    {photo.pet && (
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-amber-500/90 text-white text-xs border-0">
                          {photo.pet.name}
                        </Badge>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && currentPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 z-10 text-white/80 hover:text-white bg-black/30 rounded-full p-2"
          >
            <X className="w-6 h-6" />
          </button>

          {allPhotos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + allPhotos.length) % allPhotos.length
                  );
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white/80 hover:text-white bg-black/30 rounded-full p-2"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex + 1) % allPhotos.length
                  );
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white/80 hover:text-white bg-black/30 rounded-full p-2"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentPhoto.url}
              alt={currentPhoto.caption || "写真"}
              className="max-w-full max-h-[75vh] object-contain rounded-lg"
            />
            <div className="mt-4 text-center space-y-2">
              {currentPhoto.caption && (
                <p className="text-white text-lg font-medium">
                  {currentPhoto.caption}
                </p>
              )}
              <div className="flex items-center justify-center gap-3 text-white/70 text-sm">
                {currentPhoto.pet && (
                  <span className="flex items-center gap-1">
                    <PawPrint className="w-3.5 h-3.5" />
                    {currentPhoto.pet.name}
                  </span>
                )}
                {currentPhoto.purchase && (
                  <span className="flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" />
                    {currentPhoto.purchase.productName}
                  </span>
                )}
              </div>
              <p className="text-white/50 text-xs">
                {lightboxIndex + 1} / {allPhotos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
