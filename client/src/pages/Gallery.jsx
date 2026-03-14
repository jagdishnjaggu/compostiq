import { useState } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const galleryItems = [
  { id: 1, src: '/photos/farm-1.jpg', title: 'Organic Agro Farm', category: 'farm', desc: 'Overview of the farm site near Jodhpur' },
  { id: 2, src: '/photos/farm-2.jpg', title: 'Farm Grounds', category: 'farm', desc: 'Agricultural area where compost bins are deployed' },
  { id: 3, src: '/photos/farm-3.jpg', title: 'Field View', category: 'farm', desc: 'On-site field operations and monitoring' },
  { id: 4, src: '/photos/farm-4.jpg', title: 'Farm Landscape', category: 'farm', desc: 'Wider view of the composting site' },
  { id: 5, src: '/photos/farm-5.jpg', title: 'Farm Area', category: 'farm', desc: 'Recent view of the farm and surrounding area' },
  { id: 6, src: '/photos/farm-6.jpg', title: 'Farm Operations', category: 'farm', desc: 'Day-to-day activities at the farm' },
  { id: 7, src: '/photos/farm-7.jpg', title: 'Site Documentation', category: 'farm', desc: 'Documentation of the composting facility' },
  { id: 8, src: '/photos/compost-1.jpg', title: 'Composting Setup', category: 'compost', desc: 'Active composting area with organic material' },
  { id: 9, src: '/photos/compost-2.jpg', title: 'Compost Pile', category: 'compost', desc: 'Organic material in decomposition phase' },
  { id: 10, src: '/photos/compost-3.jpg', title: 'Composting Process', category: 'compost', desc: 'Close-up of the composting material' },
  { id: 11, src: '/photos/compost-4.jpg', title: 'Decomposition Stage', category: 'compost', desc: 'Material at various decomposition stages' },
  { id: 12, src: '/photos/compost-5.jpg', title: 'Compost Monitoring', category: 'compost', desc: 'Monitoring composting progress on site' },
  { id: 13, src: '/photos/compost-6.jpg', title: 'Compost Quality', category: 'compost', desc: 'Checking compost quality and readiness' },
];

const videoItems = [
  { id: 'v1', src: '/photos/VID20210522180953.mp4', title: 'Composting Process Video', desc: 'Video documentation of the composting site and process' },
  { id: 'v2', src: '/photos/VID20211009180307.mp4', title: 'Site Walkthrough', desc: 'Quick walkthrough of the monitoring setup' },
];

const categories = [
  { key: 'all', label: 'All Photos' },
  { key: 'farm', label: 'Farm' },
  { key: 'compost', label: 'Composting' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);

  const navigate = (direction) => {
    if (lightbox === null) return;
    const newIndex = lightbox + direction;
    if (newIndex >= 0 && newIndex < filtered.length) {
      setLightbox(newIndex);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
          <Camera className="w-4 h-4" />
          Field Documentation
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Photo <span className="text-emerald-600">Gallery</span>
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Real photos and videos from our composting sites, hardware setup, and field deployments
          at Organic Agro Farm, Jodhpur.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center mb-8">
        <div className="flex bg-gray-100 rounded-xl p-1 gap-1 flex-wrap justify-center">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => { setActiveCategory(key); setLightbox(null); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === key
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
        {filtered.map((item, index) => (
          <div
            key={item.id}
            className="group relative aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden cursor-pointer border border-gray-200 hover:shadow-lg transition-all"
            onClick={() => openLightbox(index)}
          >
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
              <h3 className="font-semibold text-sm">{item.title}</h3>
              <p className="text-xs text-gray-200">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Videos Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Videos</h2>
        <p className="text-sm text-gray-500 mb-6">On-site video documentation from the composting facility</p>
        <div className="grid sm:grid-cols-2 gap-6">
          {videoItems.map((video) => (
            <div key={video.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-video bg-black">
                <video
                  src={video.src}
                  controls
                  preload="metadata"
                  className="w-full h-full object-contain"
                >
                  Your browser does not support video playback.
                </video>
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-black/60 text-white rounded-full text-xs font-medium pointer-events-none">
                  <Play className="w-3 h-3" />
                  Video
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">{video.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{video.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {lightbox > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              className="absolute left-4 text-white/80 hover:text-white p-2 z-10"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
          )}

          {lightbox < filtered.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
              className="absolute right-4 text-white/80 hover:text-white p-2 z-10"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          )}

          <div className="max-w-5xl max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].title}
              className="max-h-[80vh] max-w-full object-contain rounded-lg"
            />
            <div className="text-center mt-4">
              <h3 className="text-white font-semibold">{filtered[lightbox].title}</h3>
              <p className="text-gray-400 text-sm">{filtered[lightbox].desc}</p>
              <p className="text-gray-600 text-xs mt-1">{lightbox + 1} / {filtered.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
