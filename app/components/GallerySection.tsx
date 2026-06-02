import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type GalleryItem = { title: string; category: string; color: string; emoji: string; span?: boolean };

const GALLERY: GalleryItem[] = [
  { title: 'Republic Day Parade 2025',    category: 'Parades',           color: '#D32F2F', emoji: '🇮🇳', span: true },
  { title: 'Independence Day March',      category: 'Parades',           color: '#D4A017', emoji: '🪖' },
  { title: 'State Level Drill Competition', category: 'Parades',         color: '#0B2E59', emoji: '🎯' },
  { title: 'CATC 2024',                   category: 'Camps',             color: '#0B2E59', emoji: '🏕️', span: true },
  { title: 'Army Attachment Camp',        category: 'Camps',             color: '#6B7280', emoji: '⚔️' },
  { title: 'Adventure Camp',              category: 'Camps',             color: '#D4A017', emoji: '🏔️' },
  { title: 'Best Cadet Award Ceremony',   category: 'Awards',            color: '#D4A017', emoji: '🏆', span: true },
  { title: 'RDC Selection Results',       category: 'Awards',            color: '#D32F2F', emoji: '🎖️' },
  { title: 'Blood Donation Drive',        category: 'Social Activities', color: '#D32F2F', emoji: '🩸', span: true },
  { title: 'Tree Plantation Drive',       category: 'Social Activities', color: '#0B2E59', emoji: '🌳' },
  { title: 'Swachh Bharat Campaign',      category: 'Social Activities', color: '#D4A017', emoji: '🧹' },
  { title: 'Cultural Night – CATC',       category: 'Cultural Events',   color: '#6B7280', emoji: '🎭', span: true },
  { title: 'Yoga Day 2024',               category: 'Cultural Events',   color: '#0B2E59', emoji: '🧘' },
  { title: 'Sports Meet',                 category: 'Cultural Events',   color: '#D4A017', emoji: '🏅' },
];

const CATS = ['All', 'Parades', 'Camps', 'Awards', 'Social Activities', 'Cultural Events'];

function PlaceholderImage({ item }: { item: GalleryItem }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center rounded-xl overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${item.color}dd 0%, ${item.color}88 100%)` }}
    >
      <span className="text-5xl mb-2">{item.emoji}</span>
      <p className="text-white font-semibold text-sm text-center px-3 leading-tight">{item.title}</p>
      <p className="text-white/60 text-xs mt-1">{item.category}</p>
    </div>
  );
}

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<{ items: GalleryItem[]; idx: number } | null>(null);

  const openLightbox = (items: GalleryItem[], idx: number) => setLightbox({ items, idx });
  const close = () => setLightbox(null);
  const prev = () => lightbox && setLightbox({ ...lightbox, idx: (lightbox.idx - 1 + lightbox.items.length) % lightbox.items.length });
  const next = () => lightbox && setLightbox({ ...lightbox, idx: (lightbox.idx + 1) % lightbox.items.length });

  function GalleryGrid({ items }: { items: GalleryItem[] }) {
    return (
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
        {items.map((item, i) => (
          <div
            key={`${item.title}-${i}`}
            className="break-inside-avoid rounded-xl overflow-hidden cursor-pointer group relative border border-gray-200 hover:border-[#D4A017]/50 transition-all duration-300"
            style={{ height: item.span ? '220px' : '160px' }}
            onClick={() => openLightbox(items, i)}
          >
            <PlaceholderImage item={item} />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-xl flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 text-xs font-bold tracking-widest uppercase bg-black/50 px-3 py-1 rounded-full transition-opacity duration-300">View</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-10">
          <p className="section-label">Memories</p>
          <h2 className="section-title">Photo Gallery</h2>
          <p className="section-subtitle">
            Moments from camps, parades, events, and the bonds forged over years of service together.
          </p>
        </div>

        <Tabs defaultValue="All">
          <TabsList className="flex flex-wrap gap-1 h-auto bg-white border border-gray-200 p-1 rounded-xl mb-8 w-auto justify-start">
            {CATS.map((c) => (
              <TabsTrigger
                key={c}
                value={c}
                className="rounded-lg text-xs font-semibold data-[state=active]:bg-[#0B2E59] data-[state=active]:text-white data-[state=active]:shadow-sm"
              >
                {c}
              </TabsTrigger>
            ))}
          </TabsList>
          {CATS.map((cat) => {
            const items = cat === 'All' ? GALLERY : GALLERY.filter((g) => g.category === cat);
            return (
              <TabsContent key={cat} value={cat}>
                <GalleryGrid items={items} />
              </TabsContent>
            );
          })}
        </Tabs>
      </div>

      <Dialog open={!!lightbox} onOpenChange={(o) => !o && close()}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden bg-white border-none rounded-2xl">
          {lightbox && (
            <>
              <div className="relative h-80">
                <PlaceholderImage item={lightbox.items[lightbox.idx]} />
                <button onClick={close} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center justify-between p-4">
                <button onClick={prev} className="w-10 h-10 rounded-full border border-gray-200 text-[#1F2937] hover:bg-gray-50 transition-colors flex items-center justify-center">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="text-center">
                  <p className="text-[#1F2937] font-semibold">{lightbox.items[lightbox.idx].title}</p>
                  <p className="text-[#6B7280] text-xs mt-0.5">{lightbox.idx + 1} / {lightbox.items.length}</p>
                </div>
                <button onClick={next} className="w-10 h-10 rounded-full border border-gray-200 text-[#1F2937] hover:bg-gray-50 transition-colors flex items-center justify-center">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
