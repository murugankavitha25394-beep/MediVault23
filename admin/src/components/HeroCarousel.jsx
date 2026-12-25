import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { PHOTO, onImgError } from '../media.js';

const SLIDES = [
  {
    eyebrow: 'INVENTORY CONTROL',
    title: 'Manage Stock & Medicines Live',
    desc: 'Add new products, monitor low-stock alerts, and update pricing in real time across the pharmacy catalog.',
    cta: 'Open Inventory',
    to: '/inventory',
    image: PHOTO.Drops,
  },
  {
    eyebrow: 'ORDER FULFILLMENT',
    title: 'Process & Track Customer Orders',
    desc: 'Review pending orders, update shipping statuses, and record in-store pharmacy sales effortlessly.',
    cta: 'Manage Orders',
    to: '/orders',
    image: PHOTO.Sachet,
  },
  {
    eyebrow: 'USER GOVERNANCE',
    title: 'Monitor Accounts & Access Control',
    desc: 'Review registered patient accounts, audit activity, and manage access permissions with instant revocation.',
    cta: 'View Users',
    to: '/users',
    image: PHOTO.Syrup,
  },
  {
    eyebrow: 'LOCAL NETWORK',
    title: 'Explore Nearby Pharmacy Branches',
    desc: 'Check nearby medical stores and coordinate local pharmacy availability from the admin portal.',
    cta: 'Nearby Pharmacies',
    to: '/nearby-pharmacies',
    image: PHOTO.Tonic,
  },
];

export default function HeroCarousel() {
  const nav = useNavigate();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(t);
  }, [paused]);

  const go = (next) => setIndex((next + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="mv-carousel"
      aria-label="MediVault Admin Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="mv-carousel-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((s) => (
          <div className="mv-carousel-slide" key={s.to}>
            <div className="mv-carousel-copy">
              <span className="hero-eyebrow">
                <ShieldCheck size={14} /> {s.eyebrow}
              </span>
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
              <button type="button" className="btn-hero-light" onClick={() => nav(s.to)}>
                {s.cta} <ArrowRight size={15} />
              </button>
            </div>
            <img
              src={s.image}
              onError={onImgError()}
              alt={s.title}
              className="mv-carousel-img"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="mv-carousel-arrow prev"
        aria-label="Previous slide"
        onClick={() => go(index - 1)}
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        className="mv-carousel-arrow next"
        aria-label="Next slide"
        onClick={() => go(index + 1)}
      >
        <ChevronRight size={18} />
      </button>

      <div className="mv-carousel-dots" role="tablist" aria-label="Carousel slides">
        {SLIDES.map((s, idx) => (
          <button
            key={s.to}
            type="button"
            role="tab"
            aria-selected={idx === index}
            aria-label={`Slide ${idx + 1}: ${s.title}`}
            className={`mv-carousel-dot ${idx === index ? 'active' : ''}`}
            onClick={() => setIndex(idx)}
          />
        ))}
      </div>
    </section>
  );
}
