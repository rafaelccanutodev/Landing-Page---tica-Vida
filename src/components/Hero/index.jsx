    import React from 'react';
    import capa from '../assets/capa.png';
    export default function Hero() {
    return (
        <section
        className="relative h-[700px] bg-cover bg-center"
        style={{ backgroundImage: `url(${capa})` }}
        >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative mx-auto flex h-full max-w-7xl items-center px-6 lg:px-8">
            <div className="max-w-xl text-white">

            <p className="mb-4 text-3xl font-light">
                Preços baixos em
            </p>

            <h1 className="mb-6 text-6xl font-bold leading-tight uppercase">
                Óculos de <br />
                Grau e de Sol
            </h1>

            <p className="text-3xl font-light">
                Você só encontra aqui
            </p>

            </div>
        </div>
        </section>
        
    );
    }