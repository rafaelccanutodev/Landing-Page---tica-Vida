import React from 'react';
import atendimentoimg from '../assets/atendimento.png'
import lojapng from '../assets/loja.png'
export default function About(){
    return (
        <>
            <section className="bg-white py-24 sm:py-32 lg:py-40" id="about">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-8 text-center">Sobre Nós</h2>
                    <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
                        Bem-vindo à Ótica Vida! Somos uma empresa dedicada a oferecer produtos ópticos de alta qualidade, incluindo óculos de grau, óculos de sol, lentes de contato e armações infantis. Nossa missão é proporcionar conforto, estilo e proteção para a visão de nossos clientes.
                    </p>

                    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <img src={atendimentoimg} alt="Atendimento" className="w-full h-48 object-cover rounded-lg shadow-sm" />
                        <img src={lojapng} alt="Loja" className="w-full h-48 object-cover rounded-lg shadow-sm" />
                        <div>
                            <h3 className="text-xl font-semibold mb-2">Atendimento Personalizado</h3>
                            <p className="text-gray-700">
                                Nossa equipe está pronta para oferecer um atendimento personalizado, ajudando você a escolher os produtos que melhor atendem às suas necessidades.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold mb-2">Produtos de Qualidade</h3>
                            <p className="text-gray-700">
                                Trabalhamos com marcas renomadas e produtos de alta qualidade, garantindo durabilidade e conforto para nossos clientes. 
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        
        </>
    )
}