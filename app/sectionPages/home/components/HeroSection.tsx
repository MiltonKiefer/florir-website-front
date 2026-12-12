"use client";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { motion, MotionConfig, Variants } from "framer-motion";
import { PhotoStack } from "./PhotoStack";

interface HeroSectionProps {
  logo: string;
  title: string;
  /** Final do título, destacado em rosé com um traço desenhado embaixo */
  highlight: string;
  text: string | ReactNode;
  images: { src: string; alt: string }[];
  children?: ReactNode;
  buttonText: string;
}

// Os itens do texto aparecem um depois do outro
const textColumn: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const textItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function HeroSection({ children, logo, title, highlight, text, images, buttonText }: HeroSectionProps) {
  return (
    // reducedMotion="user" reduz o movimento para quem desativou animações no sistema
    <MotionConfig reducedMotion="user">
    <div className="flex flex-col lg:flex-row items-center justify-between w-full px-8 sm:px-20 py-12 gap-8 xl:gap-32">

        <motion.div
            className="left flex flex-col items-start flex-1 max-w-xl"
            variants={textColumn}
            initial="hidden"
            animate="visible"
        >
            <motion.div variants={textItem}>
                <Image
                    className='h-12 w-auto md:w-auto md:h-12'
                    src={logo}
                    alt="Logo Florir"
                    width={100}
                    height={100}
                />
            </motion.div>

            <div className="lg:mr-20">
                <motion.h1 variants={textItem} className="mt-2 mb-6">
                    {title}{" "}
                    <span className="relative block w-fit whitespace-nowrap italic text-[#B5776A]">
                        {highlight}
                        {/* Traço "feito à mão" que se desenha depois que o título aparece */}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 200 12"
                            preserveAspectRatio="none"
                            className="absolute left-0 -bottom-2 h-3 w-full overflow-visible"
                        >
                            <motion.path
                                d="M3 9 C 45 3, 110 2, 197 7"
                                fill="none"
                                stroke="#DDB7AB"
                                strokeWidth="3"
                                strokeLinecap="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 1 }}
                                transition={{
                                    pathLength: { delay: 1, duration: 1, ease: "easeInOut" },
                                    opacity: { delay: 1, duration: 0.1 },
                                }}
                            />
                        </svg>
                    </span>
                </motion.h1>

                <motion.p variants={textItem} className="my-2">{text}</motion.p>
            </div>

            <motion.div variants={textItem} className="button mx-4 mt-4">
                <Link
                    href="/sectionPages/produtos"
                    className="group relative inline-flex min-w-[200px] items-center justify-center gap-2 overflow-hidden
                        border-2 border-[#5E635D] px-8 py-2 text-lg font-medium uppercase tracking-wide text-[#5E635D]
                        transition-colors duration-500 ease-in-out hover:text-[#F5F5EF]"
                >
                    {/* Fundo que preenche o botão da esquerda para a direita */}
                    <span
                        aria-hidden="true"
                        className="absolute inset-0 origin-left scale-x-0 bg-[#5E635D]
                            transition-transform duration-500 ease-in-out group-hover:scale-x-100"
                    />
                    <span className="relative">{buttonText}</span>
                    <span
                        aria-hidden="true"
                        className="relative transition-transform duration-500 ease-in-out group-hover:translate-x-1"
                    >
                        →
                    </span>
                </Link>
            </motion.div>
        </motion.div>

        <div className="right flex-1 flex justify-center items-center mt-6">
            <PhotoStack images={images} />
        </div>

    </div>
    </MotionConfig>
  );
}
