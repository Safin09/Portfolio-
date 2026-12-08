import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Camera, Expand, Sparkles, Trophy } from 'lucide-react';
import { awardCategories, awardsData } from '../../data/awards';
import AwardLightbox from './AwardLightbox';

function PhotoAwardCard({ award, onOpenPhoto, spotlight = false }) {
  const [previewIndex, setPreviewIndex] = useState(0);
  const activePhoto = award.photos[previewIndex] ?? award.photos[0];
  const hasMultiplePhotos = award.photos.length > 1;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`group overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-950/90 transition-colors duration-300 hover:border-lime-400/40 ${spotlight ? 'grid lg:grid-cols-[1.15fr_.85fr]' : 'flex flex-col'
        }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-zinc-900 ${spotlight ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[340px]' : 'aspect-[16/10]'
          }`}
      >
        <button
          type="button"
          onClick={() => onOpenPhoto(award, previewIndex)}
          className="block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          aria-label={`View photo for ${award.title}`}
        >
          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            loading="lazy"
            style={{ objectPosition: activePhoto.objectPosition }}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
        </button>

        <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-lime-400/30 bg-zinc-950/80 px-3 py-1 text-xs font-semibold text-lime-300 backdrop-blur-md">
          <Trophy size={13} />
          {award.badge}
        </span>

        <button
          type="button"
          onClick={() => onOpenPhoto(award, previewIndex)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/80 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition hover:border-lime-400/50 hover:text-lime-300"
        >
          <Expand size={13} />
          {hasMultiplePhotos ? `${previewIndex + 1} / ${award.photos.length} photos` : 'View photo'}
        </button>

        {hasMultiplePhotos && (
          <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
            {award.photos.map((photo, index) => (
              <button
                key={photo.caption}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setPreviewIndex(index);
                }}
                aria-label={`Preview photo ${index + 1} of ${award.title}`}
                className={`h-2 rounded-full transition-all ${index === previewIndex
                    ? 'w-6 bg-lime-400'
                    : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col justify-between p-6 ${spotlight ? 'sm:p-8' : 'sm:p-7'}`}>
        <div>
          <h3
            className={`font-bold leading-snug text-white transition-colors group-hover:text-lime-300 ${spotlight ? 'text-2xl sm:text-3xl' : 'text-xl'
              }`}
          >
            {award.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-lime-300/90">
            {award.organization} · {award.date}
          </p>
          <p className={`mt-4 leading-relaxed text-zinc-400 ${spotlight ? 'text-base' : 'text-sm'}`}>
            {award.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
          <span className="rounded-full bg-white/[0.04] px-3 py-1.5 font-medium text-zinc-300">
            {award.metric}
          </span>
          <button
            type="button"
            onClick={() => onOpenPhoto(award, previewIndex)}
            className="inline-flex items-center gap-1.5 font-semibold text-lime-400 transition hover:text-lime-300"
          >
            <Camera size={14} />
            {hasMultiplePhotos ? 'Open gallery' : 'Inspect photo'}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function MilestoneCard({ award }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-950/80 p-6 transition-colors duration-300 hover:border-lime-400/35 sm:p-7"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/25 bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">
            <Sparkles size={13} />
            {award.badge}
          </span>
          <span className="text-xs font-medium text-zinc-500">{award.metric}</span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-white">{award.title}</h3>
        <p className="mt-1 text-sm font-medium text-lime-300/90">
          {award.organization} · {award.date}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{award.description}</p>
      </div>
    </motion.article>
  );
}

export default function AwardsSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [modalState, setModalState] = useState({ item: null, photoIndex: 0 });

  const filteredAwards =
    activeCategory === 'all'
      ? awardsData
      : awardsData.filter((award) => award.category === activeCategory);

  const photoAwards = filteredAwards.filter((award) => award.photos.length > 0);
  const milestoneAwards = filteredAwards.filter((award) => award.photos.length === 0);

  const useSpotlight = photoAwards.length % 2 === 1 && photoAwards.length > 1;
  const spotlightAward = useSpotlight ? photoAwards[0] : null;
  const gridPhotoAwards = useSpotlight ? photoAwards.slice(1) : photoAwards;

  const openPhoto = (item, index) => setModalState({ item, photoIndex: index });

  return (
    <section id="awards" className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <Award className="h-9 w-9 text-lime-400" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-lime-400">
                05 / Recognition & Awards
              </p>
            </div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Awards & milestones</h2>
            <p className="mt-4 text-base leading-7 text-zinc-400">
              National honors, international nominations, and startup milestones achieved alongside{' '}
              <span className="font-medium text-zinc-200">Team Dokaan</span> while building digital
              tools for small and medium retailers.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {awardCategories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${isActive
                      ? 'bg-lime-400 text-zinc-950'
                      : 'border border-white/15 bg-zinc-950/60 text-zinc-300 hover:border-lime-400/40 hover:text-lime-300'
                    }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {spotlightAward && (
          <div className="mt-12">
            <PhotoAwardCard
              award={spotlightAward}
              spotlight
              onOpenPhoto={openPhoto}
            />
          </div>
        )}

        {gridPhotoAwards.length > 0 && (
          <div
            className={`${spotlightAward ? 'mt-6' : 'mt-12'} grid gap-6 ${gridPhotoAwards.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'
              }`}
          >
            {gridPhotoAwards.map((award) => (
              <PhotoAwardCard
                key={award.id}
                award={award}
                onOpenPhoto={openPhoto}
              />
            ))}
          </div>
        )}

        {milestoneAwards.length > 0 && (
          <div
            className={`mt-6 grid gap-6 ${milestoneAwards.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'
              }`}
          >
            {milestoneAwards.map((award) => (
              <MilestoneCard key={award.id} award={award} />
            ))}
          </div>
        )}
      </div>

      <AwardLightbox
        item={modalState.item}
        photoIndex={modalState.photoIndex}
        onChangePhoto={(nextIndex) =>
          setModalState((prev) => ({ ...prev, photoIndex: nextIndex }))
        }
        onClose={() => setModalState({ item: null, photoIndex: 0 })}
      />
    </section>
  );
}
