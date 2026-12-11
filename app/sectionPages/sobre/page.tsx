"use client";
import { Header } from "@/app/sharedComponents/layout/Header";
import { Line } from "@/app/sharedComponents/ui/Line";
import { SectionTitle } from "@/app/sharedComponents/ui/SectionTitle";
import React from "react";
import { Card } from "./components/Card";
import { Inspiration } from "./components/Inspiration";
import { Valores } from "./components/Valores";
import { Footer } from "@/app/sharedComponents/layout/Footer";

export default function Sobre() {
  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "SOBRE MIM", href: "/sectionPages/sobre" },
    { label: "PRODUTOS", href: "/sectionPages/produtos" },
    { label: "ARRANJOS DESIDRATADOS", href: "/sectionPages/arranjos" },
    { label: "CONTATO", href: "/sectionPages/contato" },
  ];
  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-background-primary">
      <Header navLinks={navLinks} />

      <SectionTitle title="A alma por trás da Florir" />

      <Card image="/images/tatiana-jardim.jpg" alt="Sobre mim" />

      <h3 className="text-font-primary font-light text-4xl mt-16 tracking-normal">
        MINHA HISTÓRIA
      </h3>

      <Inspiration
        image="/images/Tati Flores.jpeg"
        texts={[
          "Sou Tati Kiefer, enfermeira há mais de 26 anos. Durante a pandemia da Covid-19, vivi, como tantos profissionais da saúde, um período de intensidade, incertezas e desafios. Foi em meio ao caos que encontrei nas flores um refúgio. Enquanto o mundo desacelerava, comecei a observar a delicadeza da natureza e como algumas flores, mesmo depois de colhidas, continuavam belas, preservando sua forma, textura e encanto..",
          "Essa descoberta despertou em mim algo muito maior do que um novo hobby. Cuidar das flores passou a ser uma forma de cuidar de mim. Primeiro, elas floresceram a minha casa. Depois, começaram a fazer parte da vida de familiares e amigos, por meio de presentes criados com carinho. Foi então que me fiz uma pergunta que mudaria a minha trajetória:",
        ]}
        imagePosition="left"
      />

      {/* Seção duplicada com imagem à direita (invertida) */}
      <Inspiration
        image="/images/Tati Bolo.jpeg"
        texts={[
          "'Se as flores foram capazes de transformar o meu olhar em um momento tão difícil, por que não levar esse mesmo sentimento para outras pessoas?' Assim nasceu a Florir.",
          "Hoje, como fundadora da Florir, sinto-me honrada em poder transformar sonhos em realidade através das minhas criações florais. Cada arranjo é feito com amor, dedicação e um toque especial de criatividade, refletindo a essência e a personalidade de cada cliente. Acredito que as flores têm o poder de tocar corações e criar memórias duradouras, e é isso que me motiva a continuar florescendo junto com a Florir.",
          "Sou especializada em buquês de noiva com flores desidratadas e preservadas e na eternização de buquês naturais, porque acredito que algumas emoções merecem permanecer muito além do dia em que aconteceram.",
        ]}
        imagePosition="right"
      />

      <Inspiration
        image="/images/tati-inspiration-3.jpg"
        texts={[
          "Cada criação é desenvolvida artesanalmente, respeitando a essência de quem a recebe. Mais do que flores, entrego lembranças que continuam emocionando com o passar do tempo.",
          "A Florir nasceu para transformar momentos em arte floral e permitir que eles floresçam para sempre.",
          "Seja bem-vinda. Será uma alegria fazer parte da sua história.",
        ]}
        imagePosition="left"
      />

      <Valores
        valores={[
          {
            imagem: "/images/valores-1.jpg",
            valor: "🌿 Propósito",
            texto:
              "Cada criação nasce para transformar momentos em lembranças.",
          },
          {
            imagem: "/images/valores-2.jpg",
            valor: "🤍 Originalidade",
            texto:
              "Nenhuma história é igual. Por isso, nenhuma criação também é.",
          },
          {
            imagem: "/images/Anel Florido.jpeg",
            valor: "✨ Feito à mão",
            texto:
              "Do primeiro detalhe ao acabamento final, tudo é produzido artesanalmente.",
          },
          {
            imagem: "/images/valores-4.jpg",
            valor: "🍂 Permanência",
            texto:
              "Acredito as algumas flores merecem continuar fazendo parte da sua história.",
          },
        ]}
      />

      <Footer navLinks={navLinks} />
    </div>
  );
}
