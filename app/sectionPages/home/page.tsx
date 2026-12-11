"use client";
import { Line } from "@/app/sharedComponents/ui/Line";
import { SectionDivision } from "@/app/sharedComponents/ui/SectionDivision";
import { AboutSection } from "@/app/sharedComponents/layout/AboutSection";
import { ProdutoGrid } from "@/app/sharedComponents/produto/ProdutoGrid";
import { Button } from "@/app/sharedComponents/ui/Button";
import { Header } from "@/app/sharedComponents/layout/Header";
import { Footer } from "@/app/sharedComponents/layout/Footer";

import { HeroSection } from "./components/HeroSection";
import { Carousel } from "./components/Carousel";
import { QuestionHandler } from "@/app/sharedComponents/question/QuestionHandler";
import { useEffect, useState } from "react";

export default function Home() {
  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "SOBRE MIM", href: "/sectionPages/sobre" },
    { label: "PRODUTOS", href: "/sectionPages/produtos" },
    { label: "ARRANJOS DESIDRATADOS", href: "/sectionPages/arranjos" },
    { label: "CONTATO", href: "/sectionPages/contato" },
  ];

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  async function fetchProdutos() {
    try {
      const res = await fetch(`${API_BASE_URL}/produtos`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Erro ao buscar produtos");

      const data = await res.json();
      console.log("Resposta da API:", data);

      const produtosData = Array.isArray(data)
        ? data
        : Array.isArray(data.produtos)
          ? data.produtos
          : Array.isArray(data.data)
            ? data.data
            : [];

      setProdutos(produtosData);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    } finally {
      setLoading(false);
    }
  }

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProdutos();
  }, []);

  const [produtos, setProdutos] = useState<any[]>([]);

  interface PerguntaData {
    _id: string;
    pergunta: string;
    resposta: string;
  }

  const [perguntas, setPerguntas] = useState<PerguntaData[]>([]);
  const [loadingPerguntas, setLoadingPerguntas] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPerguntas = async () => {
      const timeoutId = setTimeout(() => {
        controller.abort();
      }, 15000);

      try {
        const response = await fetch(`${API_BASE_URL}/perguntas`, {
          signal: controller.signal,
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        if (Array.isArray(result.data)) {
          const normalized = result.data.map((item: any) => ({
            _id: item._id,
            pergunta: item.pergunta ?? item.question ?? "",
            resposta: item.resposta ?? item.answer ?? "",
          }));
          setPerguntas(normalized);
        }

        setLoadingPerguntas(false);
      } catch (error) {
        setError("Erro ao carregar perguntas");
        setLoadingPerguntas(false);
      }
    };

    fetchPerguntas();
    return () => controller.abort();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background-primary">
      <Header navLinks={navLinks} />

      <div>
        <HeroSection
          logo="/icons/Mini Logo Florir.png"
          title="Transformando flores em"
          highlight="memória afetiva"
          text="Cada criação nasce para celebrar um momento e permanecer como lembrança."
          images={[
            { src: "/images/Buquê.jpeg", alt: "Buquê de flores desidratadas" },
            { src: "/images/exemplo5.jpeg", alt: "Guirlanda de flores desidratadas" },
            { src: "/images/exemplo1.jpg", alt: "Arranjo de flores em um jardim" },
            { src: "/images/exemplo3.jpeg", alt: "Quadro com flores prensadas" },
            { src: "/images/exemplo4.jpeg", alt: "Cúpulas de vidro com flores" },
          ]}
          buttonText="Ver Produtos"
        />
      </div>

      <Line />
      <Carousel
        images={[
          { src: "/images/Anel Florido.jpeg", alt: "Slide 1" },
          { src: "/images/tatiana-jardim.jpg", alt: "Slide 2" },
          { src: "/images/Tati Bolo.jpeg", alt: "Slide 3" },
        ]}
      />
      <Line />

      <div className="w-full flex justify-start px-16">
        <SectionDivision text="Quem sou eu" />
      </div>

      <AboutSection
        image1="/images/Tati Bolo.jpeg"
        image2="/images/Tati Flores.jpeg"
        title="Tatiana Leão Kiefer de Albuquerque Mello"
        text={`Sou a fundadora da Florir, apaixonada por flores e design floral.
                    Com anos de experiência no mercado, combinei criatividade
                    e técnica para criar arranjos únicos que encantam meus clientes.

                    Minha visão é transformar espaços através da beleza das flores,
                    trazendo alegria e elegância para cada ocasião.`}
        buttonText="Saiba Mais"
        buttonStatus={true}
        buttonLink={() => (window.location.href = "/sectionPages/sobre")}
      />

      {loading ? (
        <p className="text-center text-gray-500 py-10">
          Carregando produtos...
        </p>
      ) : produtos.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          Nenhum produto encontrado.
        </p>
      ) : (
        <>
          <ProdutoGrid
            produtos={produtos}
            quantidade={null}
            mostrarBotaoVerTodos={false}
            topMenu={false}
            adminEdit={false}
          />
        </>
      )}

      <Line />

      <QuestionHandler
        perguntas={perguntas.map((p) => ({
          _id: p._id,
          pergunta: p.pergunta,
          resposta: p.resposta,
        }))}
        quantidade={3} // ou null para mostrar todas
        mostrarBotaoVerTodas={true}
      />

      <Footer navLinks={navLinks} />
    </div>
  );
}
