"use client";

import Clock from "@/app/components/clock";
import Typewriter from "typewriter-effect";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

import { useLanguage } from "./components/languageProvider";

export default function Home() {
    const {t, locale, setLocale} = useLanguage()

    const pt = t.hero.greeting;
    const year = new Date().getFullYear();

    return (
        <div className="max-w-5xl mx-auto px-5 flex flex-col gap-8">

            <header className="flex items-center justify-between gap-4 py-4">

                <button
                onClick={()=>{

                    setLocale(locale == "en" ? "pt-BR" : "en")
                }}
                className="cursor-pointer"
                >
                
                {(locale == "en") ? "Português" : "English"}

                </button>

                <nav className="flex gap-5 text-sm text-neutral-400">
                    <a href="#inicio" className="hover:text-white">
                        {t.navigation.home}
                    </a>

                    <a href="#projetos" className="hover:text-white">
                        {t.navigation.projects}
                    </a>
                </nav>

                <div className="border p-3 rounded-xl border-[#666666]">
                    <Clock classes="text-red-500" />
                </div>

            </header>

            {/* Introduction */}
            <section
                id="inicio"
                className="flex flex-col items-start gap-4 p-6 md:p-8 border border-[#666666] rounded-xl"
            >

                <div className="text-sm text-neutral-400">
                    <Typewriter
                      key={locale}
                      onInit={(typewriter) => {
                        typewriter.typeString(t.hero.greeting).start();
                      }}
                    />
                </div>

                <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
                    {t.hero.title}
                </h1>

                <p className="max-w-2xl text-base text-neutral-400">
                    {t.hero.description}                    
                </p>

                <div className="flex items-center gap-5">

                    <a
                        href="https://www.linkedin.com/in/nelson-lucas-539765325"
                        aria-label="LinkedIn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-red-500 transition-colors"
                    >
                        <FaLinkedin size={24} />
                    </a>

                    <a
                        href="https://github.com/5tack-s"
                        aria-label="GitHub"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-red-500 transition-colors"
                    >
                        <FaGithub size={24} />
                    </a>

                </div>

            </section>

            <section id="projetos" className="flex flex-col gap-5">

                <h2 className="text-2xl font-semibold">
                    {t.projects.title}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <article className="flex flex-col gap-3 p-5 border border-[#666666] rounded-2xl">

                        <div className="relative aspect-video overflow-hidden rounded-lg bg-[#141414]">
                            <Image
                                src="https://raw.githubusercontent.com/5tack-s/sshfileexplorer/refs/heads/main/examples/explorer.png"
                                loading="eager"
                                alt="SSH File Explorer"
                                fill
                                sizes="(min-width: 1024px) 438px, (min-width: 768px) 50vw, 100vw"
                                className="object-contain"
                            />
                        </div>

                        <h3 className="text-xl font-semibold">
                            SSH File Explorer
                        </h3>

                        <p className="text-sm text-neutral-400">
                            {t.projects.sshFileExplorer.description}
                        </p>

                        <p className="text-xs text-neutral-400">
                            Flutter · Dart · SSH/SFTP · GitHub Actions
                        </p>

                        <a
                            href="https://github.com/5tack-s/sshfileexplorer/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto flex items-center gap-2 text-sm hover:text-red-500 transition-colors"
                        >
                            <FaGithub />
                            {t.projects.viewRepository}
                        </a>

                    </article>

                    <article className="flex flex-col gap-3 p-5 border border-[#666666] rounded-2xl">

                        <div className="relative aspect-video overflow-hidden rounded-lg bg-[#141414]">
                            <Image
                                src="/images/endpoint.png"
                                alt="Commerce"
                                fill
                                sizes="(min-width: 1024px) 438px, (min-width: 768px) 50vw, 100vw"
                                className="object-contain"
                            />
                        </div>

                        <h3 className="text-xl font-semibold">
                            Commerce
                        </h3>

                        <p className="text-xs text-neutral-400">
                            {t.projects.commerce.status}
                        </p>

                        <p className="text-sm text-neutral-400">
                            {t.projects.commerce.description}
                        </p>

                        <p className="text-xs text-neutral-400">
                            Rust · Axum · PostgreSQL · SeaORM
                        </p>

                        <a
                            href="https://github.com/5tack-s/commerce"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto flex items-center gap-2 text-sm hover:text-red-500 transition-colors"
                        >
                            <FaGithub />
                            {t.projects.viewRepository}
                        </a>

                    </article>

                    <article className="flex flex-col gap-3 p-5 border border-[#666666] rounded-2xl">

                        <div className="relative aspect-video overflow-hidden rounded-lg bg-[#141414]">
                            <Image
                                src="/images/libbpf-exp.png"
                                alt="libbpf-exp"
                                fill
                                sizes="(min-width: 1024px) 438px, (min-width: 768px) 50vw, 100vw"
                                className="object-contain"
                            />
                        </div>

                        <h3 className="text-xl font-semibold">
                            libbpf-exp
                        </h3>

                        <p className="text-sm text-neutral-400">
                            {t.projects.libbpfExp.description}
                        </p>

                        <p className="text-xs text-neutral-400">
                            C · eBPF · LSM · cgroups v2 · CMake
                        </p>

                        <a
                            href="https://github.com/5tack-s/libbpf-exp"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto flex items-center gap-2 text-sm hover:text-red-500 transition-colors"
                        >
                            <FaGithub />
                            {t.projects.viewRepository}
                        </a>

                    </article>

                    <article className="flex flex-col gap-3 p-5 border border-[#666666] rounded-2xl">

                        <div className="relative aspect-video overflow-hidden rounded-lg bg-[#141414]">
                            <Image
                                src="/images/knight-game.png"
                                alt="Knight Game"
                                fill
                                sizes="(min-width: 1024px) 438px, (min-width: 768px) 50vw, 100vw"
                                className="object-contain"
                            />
                        </div>

                        <h3 className="text-xl font-semibold">
                            Knight Game
                        </h3>

                        <p className="text-sm text-neutral-400">
                            {t.projects.knightGame.description}
                        </p>

                        <p className="text-xs text-neutral-400">
                            C++ · SDL3 · CMake · Emscripten
                        </p>

                        <a
                            href="https://github.com/5tack-s/knight_game"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto flex items-center gap-2 text-sm hover:text-red-500 transition-colors"
                        >
                            <FaGithub />
                            {t.projects.viewRepository}
                        </a>

                    </article>

                </div>

            </section>

            <footer className="border-t border-[#666666] py-5 text-center text-sm text-neutral-400">
                Nelson Lucas &copy; {year}
            </footer>

        </div>
    );
}
