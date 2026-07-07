import React from 'react';
import oculos01 from '../assets/oculos01.png';
import oculos02 from '../assets/oculos02.png';
import oculos03 from '../assets/oculos03.png';
import oculos04 from '../assets/oculos04.png';
export default function Products() {
    const produtos = [
        {
            id: 1,
            nome: "Óculos de Grau",
            descricao: "Modelos modernos e confortáveis.",
            valor: "R$ 200,00",
            imagem: oculos01
        },
        {
            id: 2,
            nome: "Óculos de Sol",
            descricao: "Proteção UV e muito estilo.",
            valor: "R$ 250,00",
            imagem: oculos02
        },
        {
            id: 3,
            nome: "Lentes de Contato",
            descricao: "Conforto para o seu dia a dia.",
            valor: "R$ 120,00",
            imagem: oculos03
        },
        {
            id: 4,
            nome: "Armação Infantil",
            descricao: "Leves e resistentes.",
            valor: "R$ 180,00",
            imagem: oculos04
        }
    ];
    return (
        <>
            <section className="bg-white py-24 sm:py-32 lg:py-40" id="products">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 text-center">Nossos Produtos</h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {/* Produto 1 */}
                        {produtos.map((produto) => (
                            <div
                                key={produto.id}
                                className="bg-gray-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                            >
                                <img
                                    src={produto.imagem}
                                    alt={produto.nome}
                                    className="w-full h-48 object-contain bg-white p-4"
                                />

                                <div className="p-4">
                                    <h3 className="text-xl font-semibold">
                                        {produto.nome}
                                    </h3>

                                    <p className="text-gray-600 mt-2">
                                        {produto.descricao}
                                    </p>

                                    <p className="text-2xl font-bold text-green-600 mt-4">
                                        {produto.valor}
                                    </p>

                                    <button className="mt-4 w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700">
                                        Comprar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                </div>
            </section>
        </>
    )
}