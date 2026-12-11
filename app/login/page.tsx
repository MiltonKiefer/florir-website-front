"use client";
import React, { useState } from 'react';
import { TextField } from './components/TextField';
import { SectionTitle } from '../sharedComponents/ui/SectionTitle';
import { Button } from '../sharedComponents/ui/Button';
import { Toast, ToastVariant } from '../sharedComponents/ui/Toast';
import Image from 'next/image';
import { Header } from '../sharedComponents/layout/Header';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState<{ message: string; variant: ToastVariant } | null>(null);

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setToast(null); // um erro repetido ganha um toast novo, com o tempo completo
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/users/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password: senha })
            });
            if (res.ok) {
                const data = await res.json();
                localStorage.setItem("authToken", data.data.token); // Salva o token
                localStorage.setItem("userId", data.data.userId);
                localStorage.setItem("username", data.data.username);
                
                window.setTimeout(() => {
                    window.location.href = "/adminPage/produtos";
                }, 1000);
                setToast({ message: "Login realizado com sucesso!", variant: "success" });
            } else {
                setToast({ message: "E-mail ou senha inválidos.", variant: "error" });
            }
        } catch {
            setToast({ message: "Erro ao conectar ao servidor.", variant: "error" });
        } finally {
            setLoading(false);
        }
    }

    const navLinks = [
        { label: 'VOLTAR', href: '/' },
    ];

    return (
        <div>
            <Header
                navLinks={navLinks}
            />
            {toast && (
                <Toast
                    message={toast.message}
                    variant={toast.variant}
                    duration={toast.variant === "success" ? 2000 : 4000}
                    onClose={() => setToast(null)}
                />
            )}
            <div className="flex flex-col items-center justify-center min-h-screen bg-background-primary">
                <SectionTitle
                    title="Login de Usuário"
                    text="Faça Login para gerenciar as informações do site"
                />
                <div className="flex flex-row bg-[#DDB7AB] rounded-3xl
                    p-8 mb-20 gap-8 mt-8 shadow-lg max-w-3xl
                    md:w-full justify-center items-center">
                    {/* Formulário */}
                    <form onSubmit={handleLogin} className="flex flex-col">
                        <div className="bg-white rounded-2xl p-8 gap-4 w-[320px] min-w-[280px] max-w-[350px]">
                            <TextField
                                title="E-mail:"
                                type="email"
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="exemplo@email.com"
                            />
                            <TextField
                                title="Senha:"
                                type="password"
                                required
                                value={senha}
                                onChange={e => setSenha(e.target.value)}
                                placeholder="Digite sua senha"
                            />
                        </div>
                        <div className="flex justify-center mt-4">
                            <Button text={loading ? "Entrando..." : "Login"} buttonColor="light" />
                        </div>
                    </form>
                    {/* Imagem */}
                    <div className="hidden md:block">
                        <Image
                            src="/images/Bolo Florido.jpeg"
                            alt="Login Visual"
                            width={260}
                            height={260}
                            className="rounded-2xl object-cover"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}