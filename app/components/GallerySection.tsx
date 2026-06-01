import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type GalleryItem = { title: string; category: string; color: string; emoji: string; span?: boolean };

const GALLERY: GalleryItem[] = [
  { title: 'Republic Day Parade 2025',    category: 'Parades',           color: '#D62828', emoji: '🇮🇳', span: true },
  { title: 'Independence Day March',      category: 'Parades',           color: '#F4B400', emoji: '🪖' },
  { title: 'State Level Drill Competition', category: 'Parades',         color: '#0A2342', emoji: '🎯' },
  { title: 'CATC 2024',                   category: 'Camps',             color: '#2d5a27', emoji: '🏕️', span: true },
  { title: 'Army Attachment Camp',        category: 'Camps',             color: '#1a3a6b', emoji: '⚔️' },
  { title: 'Adventure Camp',              category: 'Camps',             color: '#5b3fa6', emoji: '🏔️' },
  { title: 'Best Cadet Award Ceremony',   category: 'Awards',            color: '#F4B400', emoji: '🏆', span: true },
  { title: 'RDC Selection Results',       category: 'Awards',            color: '#D62828', emoji: '🎖️' },
  { title: 'Blood Donation Drive',        category: 'Social Activities', color: '#D62828', emoji: '🩸', span: true },
  { title: 'Tree Plantation Drive',       category: 'Social Activities', color: '#2d5a27', emoji: '🌳' },
  { title: 'Swachh Bharat Campaign',      category: 'Social Activities', color: '#F4B400', emoji: '🧹' },
  { title: 'Cultural Night – CATC',       category: 'Cultural Events',   color: '#5b3fa6', emoji: '🎭', span: true },
  { title: 'Yoga Day 2024',               category: 'Cultural Events',   color: '#1a3a6b', emoji: '🧘' },
  { title: 'Sports Meet',                 category: 'Cultural Events',   color: '#0A2342', emoji: '🏅' },
];

const CATS = ['All', 'Parades', 'Camps', 'Awards', 'Social Activities', 'Cultural Events'];

function PlaceholderImage({ item }: { item: GalleryItem }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center rounded-xl overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${item.color}cc 0%, ${item.color}66 100%)` }}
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
            className={`break-inside-avoid rounded-xl overflow-hidden cursor-pointer group relative border border-white/10 hover:border-[#F4B400]/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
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
    <section id="gallery" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-2">Memories</p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">Photo Gallery</h2>
          <div className="flex justify-center gap-2 items-center mb-4">
            <div className="h-px w-16 bg-[#F4B400]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
            <div className="h-px w-16 bg-[#F4B400]" />
          </div>
          <p className="text-[#0A2342]/60 max-w-xl mx-auto text-sm">Moments from camps, parades, events, and the bonds forged over years of service together.</p>
        </div>

        <Tabs defaultValue="All">
          <TabsList className="flex flex-wrap gap-1 h-auto bg-white border border-[#0A2342]/10 p-1 rounded-xl mb-8 w-auto justify-start">
            {CATS.map((c) => (
              <TabsTrigger
                key={c}
                value={c}
                className="rounded-lg text-xs font-semibold data-[state=active]:bg-[#0A2342] data-[state=active]:text-white"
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

      {/* Lightbox */}
      <Dialog open={!!lightbox} onOpenChange={(o) => !o && close()}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden bg-[#0A2342] border-none">
          {lightbox && (
            <>
              <div className="relative h-80">
                <PlaceholderImage item={lightbox.items[lightbox.idx]} />
                <button onClick={close} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center justify-between p-4">
                <button onClick={prev} className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors flex items-center justify-center">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="text-center">
                  <p className="text-white font-semibold">{lightbox.items[lightbox.idx].title}</p>
                  <p className="text-white/50 text-xs mt-0.5">{lightbox.idx + 1} / {lightbox.items.length}</p>
                </div>
                <button onClick={next} className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors flex items-center justify-center">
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
