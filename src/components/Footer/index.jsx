import React from 'react';

export default function Footer(){
    return(
        <footer className="bg-gray-800 text-white py-12" id="footer">
            <div className="container mx-auto px-4 text-center">
                <div className="mb-8">
                    <h2 className="text-2xl font-semibold">Fale conosco</h2>
                    <p className="mt-3 text-gray-300 max-w-2xl mx-auto">
                        Não perca tempo, venha conhecer uma de nossas lojas ou entre em contato através de nossas redes sociais ou da central de atendimento.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
                    <div className="flex flex-col items-center">
                        <h3 className="text-xl font-semibold mb-4">Contato</h3>
                        <ul className="space-y-4 text-gray-300">
                            <li className="flex items-center justify-center gap-3">
                                <span className="text-2xl">📍</span>
                                <span>Nova iguaçu, RJ</span>
                            </li>
                            <li className="flex items-center justify-center gap-3">
                                <span className="text-2xl">📞</span>
                                <span>(21) 1234-5678</span>
                            </li>
                            <li className="flex items-center justify-center gap-3">
                                <span className="text-2xl">✉️</span>
                                <span>contato@otica vida.com.br</span>
                            </li>
                        </ul>
                    </div>
                    <div className="flex flex-col items-center">
                        <h3 className="text-xl font-semibold mb-4">Nossas Redes Sociais</h3>
                        <div className="flex items-center justify-center gap-4 text-2xl text-gray-300">
                            <a href="#" className="hover:text-white">👍</a>
                            <a href="#" className="hover:text-white">📷</a>
                            <a href="#" className="hover:text-white">🐦</a>
                            <a href="#" className="hover:text-white">💼</a>
                        </div>
                    </div>
                </div>
                <div className="mt-10 border-t border-gray-700 pt-5 text-sm text-gray-400 text-center">
                    &copy; {new Date().getFullYear()} Ótica Vida. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    )
}