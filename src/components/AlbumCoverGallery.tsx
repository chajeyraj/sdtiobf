import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlbumCover } from '../types';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Image as ImageIcon,
  Calendar,
  BookOpen,
  FolderOpen,
} from 'lucide-react';

const asset = (filename: string) => new URL(`../img/${filename}`, import.meta.url).href;

const galleryItems: AlbumCover[] = [
  { id: 'album-1', title: 'Serene Couple Frames', category: 'couple', imageUrl: asset('222.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-2', title: 'Portrait Study', category: 'fashion', imageUrl: asset('3.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-3', title: 'Bridal Elegance', category: 'wedding', imageUrl: asset('hbdb copy.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-4', title: 'Classic Portrait', category: 'fashion', imageUrl: asset('JBKHVH.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-5', title: 'Outdoor Romance', category: 'outdoor', imageUrl: asset('rtbd.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-6', title: 'Styled Bride', category: 'wedding', imageUrl: asset('sbf2_16.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-7', title: 'Royal Moment', category: 'wedding', imageUrl: asset('sbf_14.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-8', title: 'Candid Grace', category: 'couple', imageUrl: asset('sbf_16.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-9', title: 'Fine Art Portrait', category: 'fashion', imageUrl: asset('sbf_48_1.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-10', title: 'Bridal Frame', category: 'wedding', imageUrl: asset('sbf_49.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-11', title: 'Celebration Portrait', category: 'outdoor', imageUrl: asset('sbf_68 (2).jpg'), year: '2026', totalPages: 1 },
  { id: 'album-12', title: 'Studio Story', category: 'fashion', imageUrl: asset('sbf_74.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-13', title: 'Natural Light Frame', category: 'couple', imageUrl: asset('sbf_75.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-14', title: 'Hero Portrait', category: 'wedding', imageUrl: asset('sbf_80.jpg'), year: '2026', totalPages: 1 },
  { id: 'album-15', title: 'Heritage Bride', category: 'wedding', imageUrl: asset('stbf12_40.jpg'), year: '2026', totalPages: 1 },
];

export default function AlbumCoverGallery() {
  const [albumsList] = useState<AlbumCover[]>(galleryItems);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const previewCount = 8;
  const filteredAlbums = showAll ? albumsList : albumsList.slice(0, previewCount);

  const handlePrev = () => {
    if (lightboxIndex !== null && filteredAlbums.length > 0) {
      setLightboxIndex((lightboxIndex - 1 + filteredAlbums.length) % filteredAlbums.length);
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null && filteredAlbums.length > 0) {
      setLightboxIndex((lightboxIndex + 1) % filteredAlbums.length);
    }
  };

  return (
    <section id="albums" className="relative py-24 bg-[#020510] overflow-hidden border-t border-white/5">
      <div className="absolute top-[30%] right-[-15%] w-[40rem] h-[40rem] bg-brand-cyan/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[40rem] h-[40rem] bg-brand-blue/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.30em] font-semibold flex items-center gap-2"
          >
            <ImageIcon className="w-3.5 h-3.5 text-brand-cyan" />
            FINE-ART SHOWCASE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            Aesthetic <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white font-extrabold font-display">Gallery</span>
          </motion.h2>

          <p className="text-gray-400 text-sm max-w-xl font-light">
            A clean, minimal gallery space for selected captures.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2 animate-pulse-glow" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAlbums.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer bg-white/5 border border-white/5 hover:border-brand-cyan/40 transition-all duration-500 shadow-xl"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title || `Gallery visual ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-brand-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-left select-none">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-0.5 rounded bg-brand-cyan/20 border border-brand-cyan/30 font-mono text-[8px] text-brand-cyan tracking-widest uppercase font-bold">
                    {photo.category}
                  </span>
                  <div className="p-2 rounded-full bg-brand-cyan text-brand-dark shadow-[0_0_15px_rgba(0,229,255,0.4)]">
                    <Maximize2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="font-mono text-[8px] text-brand-cyan/60 tracking-widest uppercase">FINE-ART CAPTURE</span>
                  <h3 className="font-display text-base font-bold text-white tracking-wide">
                    {photo.title || 'Studio Curation'}
                  </h3>
                  <div className="flex items-center justify-between text-[9px] font-mono text-gray-400 pt-1 border-t border-white/5">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-brand-cyan" /> {photo.year || '2026'}</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3 text-brand-cyan" /> {photo.totalPages || '32'} PAGES</span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl border border-white/5 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {filteredAlbums.length === 0 && (
          <div className="py-20 flex flex-col items-center text-center space-y-4">
            <FolderOpen className="w-12 h-12 text-gray-600 animate-pulse" />
            <h3 className="font-display text-lg text-white font-bold">Gallery is empty</h3>
            <p className="text-gray-400 text-xs max-w-xs">
              Add content to the gallery to populate this section.
            </p>
          </div>
        )}

        {albumsList.length > previewCount && (
          <div className="pt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              className="px-6 py-3 rounded-xl border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan text-xs font-bold uppercase tracking-widest hover:bg-brand-cyan/10 hover:border-brand-cyan/50 transition-all duration-300"
            >
              {showAll ? 'Show Less' : 'See More'}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && filteredAlbums.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl select-none"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:border-brand-cyan/40 hover:text-brand-cyan transition-colors z-50"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-6 p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:border-brand-cyan/40 hover:text-brand-cyan transition-all z-50"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-6 p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:border-brand-cyan/40 hover:text-brand-cyan transition-all z-50"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div
              className="relative max-w-5xl max-h-[85vh] px-4 flex flex-col items-center justify-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  src={filteredAlbums[lightboxIndex]?.imageUrl}
                  alt={filteredAlbums[lightboxIndex]?.title || 'Fullscreen View'}
                  className="max-w-full max-h-[70vh] md:max-h-[75vh] object-contain rounded-xl shadow-2xl border border-white/10"
                />

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-brand-dark/90 backdrop-blur-md border border-white/10 text-left flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-brand-cyan/15 border border-brand-cyan/25 font-mono text-[8px] text-brand-cyan tracking-widest uppercase font-bold">
                      {filteredAlbums[lightboxIndex]?.category} division
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-bold text-white tracking-wide mt-1.5">
                      {filteredAlbums[lightboxIndex]?.title || 'Studio Curation'}
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono text-gray-300">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-brand-cyan" /> {filteredAlbums[lightboxIndex]?.year || '2026'}</span>
                    <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 text-brand-cyan" /> {filteredAlbums[lightboxIndex]?.totalPages || '32'} pages</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-[10px] text-gray-500 font-bold uppercase tracking-widest pt-2">
                <span className="text-brand-cyan">{lightboxIndex + 1}</span>
                <span>/</span>
                <span>{filteredAlbums.length}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
