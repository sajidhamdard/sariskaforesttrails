"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { resortPhotos } from "@/data/assets";
import ResponsiveImage from "@/components/responsive-image";

type GalleryPhoto = (typeof resortPhotos)[number];

export default function Gallery({
  photos,
  eyebrow = "A glimpse of the trails",
  title = "Moments at Sariska Forest Trails",
  description =
    "A glimpse into the peaceful surroundings, comfortable stays and memorable experiences that await you.",
}: {
  photos: readonly GalleryPhoto[];
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) {
      triggerRef.current?.focus();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((index) =>
          index === null ? null : (index + 1) % photos.length,
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + photos.length) % photos.length,
        );
      } else if (event.key === "Tab") {
        const controls = Array.from(
          document.querySelectorAll<HTMLButtonElement>(".lightbox__control"),
        );
        const firstControl = controls[0];
        const lastControl = controls[controls.length - 1];

        if (
          event.shiftKey &&
          firstControl &&
          document.activeElement === firstControl
        ) {
          event.preventDefault();
          lastControl?.focus();
        } else if (
          !event.shiftKey &&
          lastControl &&
          document.activeElement === lastControl
        ) {
          event.preventDefault();
          firstControl?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, photos.length]);

  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  return (
    <section className="section gallery-section" id="gallery" aria-labelledby="gallery-title">
      <div className="content-width">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="gallery-title">{title}</h2>
          {description ? (
            <p className="section-heading__copy">{description}</p>
          ) : null}
        </div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              className="gallery-tile"
              type="button"
              key={photo.id}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
              aria-label={`Open ${photo.category} photo: ${photo.alt}`}
              aria-haspopup="dialog"
            >
              <ResponsiveImage
                photo={photo}
                rendition="thumbnail"
                alt={photo.alt}
                fill
                sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"
              />
              <span className="gallery-tile__caption">{photo.category}</span>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${activePhoto.alt}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            className="lightbox__control lightbox__close"
            type="button"
            aria-label="Close photo viewer"
            onClick={() => setActiveIndex(null)}
            ref={closeButtonRef}
          >
            <X size={22} />
          </button>
          <button
            className="lightbox__control lightbox__previous"
            type="button"
            aria-label="Previous photo"
            onClick={() =>
              setActiveIndex((index) =>
                index === null ? null : (index - 1 + photos.length) % photos.length,
              )
            }
          >
            <ArrowLeft size={22} />
          </button>
          <div className="lightbox__image">
            <ResponsiveImage
              photo={activePhoto}
              alt={activePhoto.alt}
              fill
              sizes="(max-width: 700px) 90vw, 80vw"
              loading="eager"
            />
            <p className="lightbox__caption">{activePhoto.alt}</p>
          </div>
          <button
            className="lightbox__control lightbox__next"
            type="button"
            aria-label="Next photo"
            onClick={() =>
              setActiveIndex((index) =>
                index === null ? null : (index + 1) % photos.length,
              )
            }
          >
            <ArrowRight size={22} />
          </button>
          <p className="lightbox__count" aria-live="polite">
            {(activeIndex ?? 0) + 1} / {photos.length}
          </p>
        </div>
      )}
    </section>
  );
}
