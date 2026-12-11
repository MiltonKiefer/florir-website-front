"use client";
import React from "react";
import Image from "next/image";

interface ValoresProps {
  valores: Valor[];
}

interface Valor {
  imagem: string;
  valor: string;
  texto: string;
}

export function Valores({ valores }: ValoresProps) {
  return (
    <section className="w-full flex justify-center py-12">
      <div className="w-full max-w-8xl">
        <h1 className="text-center text-font-primary font-light text-2xl mb-8 md:mb-24">
          A essência da Florir
        </h1>

        <div
          className="mt-8 grid gap-2"
          style={{
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
          }}
        >
          {valores.map(({ imagem, valor, texto }, index) => (
            <div
              key={`${valor}-${imagem}-${index}`}
              className="flex flex-col items-center text-center gap-4 px-8"
            >
              {/* O contêiner detecta o mouse e fica parado; só a imagem sobe (evita tremedeira na borda) */}
              <div className="group peer">
                <Image
                  src={imagem}
                  alt={valor}
                  width={250}
                  height={250}
                  className="object-cover rounded-[32px] w-[250px] h-[250px]
                            transition-transform duration-500 ease-in-out group-hover:-translate-y-2"
                />
              </div>
              {/* Começa com largura zero e cresce do centro para as pontas */}
              <hr
                className="border-t border-1 w-32 origin-center scale-x-0
                          transition-transform duration-500 ease-in-out peer-hover:scale-x-100"
                style={{ borderColor: "var(--font-primary)" }}
              />
              <h2 className="text-sm text-font-secondary">{valor}</h2>
              <p className="block font-light mt-2">{texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
