"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MdOpacity } from "react-icons/md";

interface PhotoStackProps {
  images: { src: string; alt: string }[];
  /** Tempo em milissegundos até passar sozinho para a próxima foto */
  interval?: number;
}

// Tempo que a foto da frente leva para sair para o lado (em segundos)
const SLIDE_DURATION = 0.5;

// Posição de cada foto na pilha: frente, segunda, terceira e as demais (escondidas atrás)
const stackPoses = [
  { x: "0%", y: "0%", rotate: 0, scale: 1 },
  { x: "7%", y: "-2%", rotate: 6, scale: 0.97 },
  { x: "-7%", y: "-3%", rotate: -6, scale: 0.94 },
  { x: "0%", y: "0%", rotate: 0, scale: 0.9 },
];

// A foto da frente sai por este ponto antes de voltar para o fim da pilha
const leavingPose = { x: "-110%", y: "0%", rotate: -12, scale: 1 };

export function PhotoStack({ images, interval = 5000 }: PhotoStackProps) {
  const [active, setActive] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);

  const showNext = () => {
    if (images.length > 1) setIsLeaving(true);
  };

  // Passagem automática. O cronômetro recomeça a cada troca, inclusive por clique
  useEffect(() => {
    if (images.length < 2 || isLeaving) return;
    const timeoutId = window.setTimeout(() => setIsLeaving(true), interval);
    return () => window.clearTimeout(timeoutId);
  }, [active, isLeaving, interval, images.length]);

  // Depois que a foto da frente sai, a próxima assume o lugar dela
  useEffect(() => {
    if (!isLeaving) return;
    const timeoutId = window.setTimeout(() => {
      setActive((current) => (current + 1) % images.length);
      setIsLeaving(false);
    }, SLIDE_DURATION * 1000);
    return () => window.clearTimeout(timeoutId);
  }, [isLeaving, images.length]);

  return (
    <button
      type="button"
      onClick={showNext}
      aria-label="Ver próxima foto"
      className="relative block w-[220px] sm:w-[300px] lg:w-[320px] aspect-[3/4] cursor-pointer
        hover:scale-105 hover:rotate-1 transition-all duration-500 ease-in-out"
    >
      {images.map((image, index) => {
        // 0 é a foto da frente, 1 a que vem logo atrás, e assim por diante
        const position = (index - active + images.length) % images.length;
        const pose =
          position === 0 && isLeaving
            ? leavingPose
            : stackPoses[Math.min(position, stackPoses.length - 1)];

        return (
          <motion.span
            key={image.src}
            className="absolute inset-0 block overflow-hidden rounded-lg border-4 border-white bg-white shadow-lg"
            style={{ zIndex: images.length - position }}
            initial={false}
            animate={pose}
            transition={{ duration: SLIDE_DURATION, ease: "easeInOut" }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 220px, 350px"
              className="object-cover"
              priority={index === 0}
            />
          </motion.span>
        );
      })}
    </button>
  );
}
