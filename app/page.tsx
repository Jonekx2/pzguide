'use client'
import { useState } from 'react'

export default function Home() {
  const [menuAberto, setMenuAberto] = useState(false)
  const [abaAtiva, setAbaAtiva] = useState('inicio')

  const dicas = [
    {
      titulo: "Sobrevivência Básica",
      descricao: "Sempre procure comida e água nos primeiros dias. Fique atento aos sons de zombies.",
      icone: "🎒",
      imagem: "https://i.pinimg.com/736x/02/81/d1/0281d12ad5e5d959e865d59014a97ee6.jpg"
    },
    {
      titulo: "Base Segura",
      descricao: "Construa uma base fortificada longe das cidades. Use barricadas e janelas reforçadas.",
      icone: "🏠",
      imagem: "https://i.pinimg.com/736x/74/b9/e1/74b9e1fbb4cfcbaaefbd8eb8cd014f69.jpg"
    },
    {
      titulo: "Habilidades",
      descricao: "Leve carpintaria e agricultura. São essenciais para sobrevivência a longo prazo.",
      icone: "🔨",
      imagem: "https://i.pinimg.com/736x/18/a9/99/18a999d3afd436452d3e45c55124c971.jpg"
    },
    {
      titulo: "Cuidado com Ruídos",
      descricao: "Evite armas de fogo no início. O barulho atrai hordas de zombies.",
      icone: "🔇",
      imagem: "https://www.giantbomb.com/a/uploads/original/108/1086687/3386974-1101378058-foote.png"
    }
  ]

  const profissoes = [
    { 
      nome: "Bombeiro", 
      vantagem: "+2 Força, +1 Machado", 
      cor: "bg-gradient-to-br from-red-600 to-red-800",
      imagem: "https://preview.redd.it/im-a-project-zomboid-noob-and-just-tried-basing-at-the-v0-jcocc8jjm4rf1.jpeg?width=1080&crop=smart&auto=webp&s=8561c0256c92c94bc5e2f6de566239869115bcdd"
    },
    { 
      nome: "Policial", 
      vantagem: "+2 Recarga, +1 Mira", 
      imagem: "https://images.steamusercontent.com/ugc/1817789128698384494/23D5605D7979785EAFEF5E005DA525823655F741/?imw=5000&imh=5000&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
    },
    { 
      nome: "Carpinteiro", 
      vantagem: "+3 Carpintaria", 
      cor: "bg-gradient-to-br from-amber-600 to-amber-800",
      imagem: "https://gamerempire.net/wp-content/uploads/2023/03/Project-Zomboid-3-Level-Wooden-Walls.jpg"
    },
    { 
      nome: "Fazendeiro", 
      vantagem: "+2 Agricultura, +1 Força", 
      cor: "bg-gradient-to-br from-green-600 to-green-800",
      imagem: "https://projectzomboid.com/blog/content/uploads/2022/11/image-44.png"
    }
  ]

  const screenshots = [
    {
      url: "https://clan.fastly.steamstatic.com/images//4460946/227b44398b93ee51f417a942c6414c832a3ae5d6.jpg",
      titulo: "Exploração Urbana",
      descricao: "Saqueie lojas e casas em busca de suprimentos"
    },
    {
      url: "https://preview.redd.it/i-just-want-to-share-my-base-after-100-hrs-of-playtime-its-v0-yn9f8nlftt0d1.png?width=1080&crop=smart&auto=webp&s=13eaf5575edae075820fedfee60a6cf2090fa34a",
      titulo: "Base Fortificada",
      descricao: "Construa defesas contra as hordas"
    },
    {
      url: "https://preview.redd.it/horde-night-experience-v0-vkz2dyr0d05b1.jpg?width=1080&crop=smart&auto=webp&s=846b7473022f9228bc34332c9c828c521d7dd324",
      titulo: "Sobrevivência Noturna",
      descricao: "A noite é mais perigosa - prepare-se"
    }
  ]

  const renderConteudo = () => {
    switch(abaAtiva) {
      case 'inicio':
        return (
          <div>
            {/* Hero Section com Parallax */}
            <section 
              className="relative h-screen bg-cover bg-center bg-fixed flex items-center justify-center text-center overflow-hidden"
              style={{
                backgroundImage: "url('https://wallpapercave.com/wp/wp10856874.jpg')"
              }}
            >
              <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/70"></div>
              <div className="absolute inset-0 bg-red-900/20"></div>
              
              <div className="relative z-10 px-4 max-w-5xl">
                <div className="bg-black/50 backdrop-blur-md rounded-3xl p-12 border border-red-500/30 shadow-2xl">
                  <h1 className="text-7xl md:text-8xl font-black text-white mb-6 drop-shadow-2xl tracking-tight">
                     PROJECT ZOMBOID
                  </h1>
                  <p className="text-2xl md:text-3xl text-red-400 mb-4 font-bold">
                    "Foi assim que você morreu!"
                  </p>
                  <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                    Guia Definitivo de Sobrevivência ao Apocalipse Zumbi
                  </p>
                  <div className="flex gap-4 justify-center flex-wrap">
                    <button 
                      onClick={() => setAbaAtiva('guias')}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full transition transform hover:scale-110 shadow-lg hover:shadow-red-500/50 text-lg"
                    >
                      🎮 Começar a Sobreviver
                    </button>
                    <button 
                      onClick={() => setAbaAtiva('recursos')}
                      className="bg-gray-800/80 hover:bg-gray-700 text-white font-bold py-4 px-10 rounded-full transition transform hover:scale-110 shadow-lg border border-gray-600 text-lg"
                    >
                      📚 Ver Recursos
                    </button>
                  </div>
                </div>
              </div>

              {/* Scroll indicator */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="text-white text-4xl opacity-70">↓</div>
              </div>
            </section>

            {/* Screenshots Gallery */}
            <section className="py-20 px-4 bg-linear-to-b from-gray-900 to-black">
              <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-bold text-white mb-4 text-center">
                  🎮 Gameplay
                </h2>
                <p className="text-gray-400 text-center mb-12 text-xl">
                  Explore o mundo pós-apocalíptico
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  {screenshots.map((screen, index) => (
                    <div 
                      key={index}
                      className="group relative overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition duration-500"
                    >
                      <img 
                        src={screen.url} 
                        alt={screen.titulo}
                        className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-linear-to-b from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition">
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <h3 className="text-2xl font-bold text-white mb-2">{screen.titulo}</h3>
                          <p className="text-gray-300">{screen.descricao}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Sobre o Jogo com Imagem */}
            <section className="py-20 px-4 bg-black relative overflow-hidden">
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-red-600"></div>
              </div>
              <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-5xl font-bold text-white mb-6">
                      Sobre o Jogo
                    </h2>
                    <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                      <p>
                        Project Zomboid é um jogo de sobrevivência em mundo aberto ambientado em um apocalipse zumbi. 
                        Você está em Knox County, Kentucky, durante os primeiros dias da infecção.
                      </p>
                      <p>
                        Sua missão é sobreviver o máximo possível em um mundo hostil, onde cada decisão pode 
                        significar a diferença entre a vida e a morte. Construa bases, cultive alimentos, 
                        lute contra hordas e tente não se tornar mais um zumbi.
                      </p>
                      <div className="flex gap-4 pt-4">
                        <div className="bg-red-600/20 border border-red-500 rounded-lg p-4 flex-1">
                          <div className="text-3xl font-bold text-red-400">1000+</div>
                          <div className="text-sm text-gray-400">Horas de Gameplay</div>
                        </div>
                        <div className="bg-red-600/20 border border-red-500 rounded-lg p-4 flex-1">
                          <div className="text-3xl font-bold text-red-400">∞</div>
                          <div className="text-sm text-gray-400">Possibilidades</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-red-600/20 blur-3xl"></div>
                    <img 
                      src="https://projectzomboid.com.br/wp-content/uploads/2022/09/project-zomboid-wallpaper-2.webp"
                      alt="Survival"
                      className="relative rounded-2xl shadow-2xl border-4 border-red-600/30 transform rotate-2 hover:rotate-0 transition duration-500"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Cards de Dicas Renovados */}
            <section className="py-20 px-4 bg-linear-to-b from-black to-gray-900">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-5xl font-bold text-white mb-4 text-center">
                  💡 Dicas Essenciais
                </h2>
                <p className="text-gray-400 text-center mb-12 text-xl">
                  Aprenda a sobreviver no apocalipse
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {dicas.map((dica, index) => (
                    <div 
                      key={index}
                      className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-red-900/50 transition transform hover:-translate-y-3 duration-300"
                    >
                      <div className="absolute inset-0">
                        <img 
                          src={dica.imagem}
                          alt={dica.titulo}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-linear-to-b from-black via-black/80 to-black/40"></div>
                      </div>
                      <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                        <div className="text-5xl mb-4 transform group-hover:scale-125 transition">{dica.icone}</div>
                        <h3 className="text-2xl font-bold text-white mb-3">
                          {dica.titulo}
                        </h3>
                        <p className="text-gray-300">
                          {dica.descricao}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 px-4 bg-linear-to-b from-red-900 via-red-800 to-red-900 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-black"></div>
              </div>
              <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="text-5xl font-bold text-white mb-6">
                  Pronto para Sobreviver?
                </h2>
                <p className="text-xl text-gray-200 mb-8">
                  Junte-se a milhares de sobreviventes e descubra quanto tempo você consegue durar
                </p>
                <button 
                  onClick={() => setAbaAtiva('guias')}
                  className="bg-white hover:bg-gray-100 text-red-900 font-bold py-4 px-12 rounded-full transition transform hover:scale-110 shadow-2xl text-xl"
                >
                  📖 Ver Todos os Guias
                </button>
              </div>
            </section>
          </div>
        )

      case 'guias':
        return (
          <div className="py-16 px-4 bg-linear-to-b from-gray-900 via-black to-gray-900 min-h-screen">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-6xl font-bold text-white mb-4">
                  📖 Guias de Sobrevivência
                </h2>
                <p className="text-gray-400 text-xl">
                  Domine as técnicas essenciais para sobreviver
                </p>
              </div>

              {/* Guia: Primeiros Dias */}
              <div className="bg-linear-to-b from-gray-800 to-gray-900 rounded-2xl p-8 mb-8 shadow-2xl border border-red-500/20 backdrop-blur">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-red-600 w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                    🌅
                  </div>
                  <h3 className="text-3xl font-bold text-white">
                    Primeiros Dias (Dias 1-7)
                  </h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <ul className="space-y-4 text-gray-300">
                      <li className="flex items-start bg-black/30 p-4 rounded-xl">
                        <span className="text-green-500 mr-3 text-2xl">✓</span>
                        <div>
                          <strong className="text-white">Dia 1:</strong> Procure uma casa pequena perto de supermercados. Evite o centro da cidade.
                        </div>
                      </li>
                      <li className="flex items-start bg-black/30 p-4 rounded-xl">
                        <span className="text-green-500 mr-3 text-2xl">✓</span>
                        <div>
                          <strong className="text-white">Equipamentos:</strong> Mochila, martelo, chave de fenda, latas de comida e garrafas de água.
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <ul className="space-y-4 text-gray-300">
                      <li className="flex items-start bg-black/30 p-4 rounded-xl">
                        <span className="text-green-500 mr-3 text-2xl">✓</span>
                        <div>
                          <strong className="text-white">Barricadas:</strong> Feche todas as janelas do primeiro andar com tábuas.
                        </div>
                      </li>
                      <li className="flex items-start bg-black/30 p-4 rounded-xl">
                        <span className="text-green-500 mr-3 text-2xl">✓</span>
                        <div>
                          <strong className="text-white">Água:</strong> Encha todas as panelas e garrafas. A água será cortada em breve.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Guia: Construção com Imagem */}
              <div className="bg-linear-to-b from-blue-900/40 to-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-blue-500/20 mb-8">
                <div className="grid md:grid-cols-2">
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                        🏗️
                      </div>
                      <h3 className="text-3xl font-bold text-white">
                        Construindo Base
                      </h3>
                    </div>
                    <div className="space-y-4 text-gray-300">
                      <div className="bg-black/30 p-4 rounded-xl">
                        <h4 className="font-bold text-white mb-2 text-lg">Localização Ideal:</h4>
                        <p>Casas isoladas com quintais grandes. Próximo a floresta para lenha.</p>
                      </div>
                      <div className="bg-black/30 p-4 rounded-xl">
                        <h4 className="font-bold text-white mb-2 text-lg">Materiais:</h4>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>Tábuas</li>
                          <li>Pregos</li>
                          <li>Serra</li>
                          <li>Martelo</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="relative h-full min-h-[300px]">
                    <img 
                      src="https://www.exitlag.com/blog/wp-content/uploads/2025/07/Project-Zomboid-Map-Survive-Explore-and-Dominate-Every-City.webp"
                      alt="Base"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-b from-gray-900 to-transparent"></div>
                  </div>
                </div>
              </div>

              {/* Guia: Combate */}
              <div className="bg-linear-to-b from-red-900/40 to-gray-900 rounded-2xl p-8 shadow-2xl border border-red-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-red-600 w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                    ⚔️
                  </div>
                  <h3 className="text-3xl font-bold text-white">
                    Combate e Táticas
                  </h3>
                </div>
                <div className="space-y-4 text-gray-300">
                  <div className="bg-yellow-600/20 border-l-4 border-yellow-500 p-4 rounded">
                    <p className="text-yellow-200"><strong>Regra de Ouro:</strong> Sempre ataque um zumbi por vez. Nunca lute cercado.</p>
                  </div>
                  <div className="bg-black/30 p-6 rounded-xl">
                    <h4 className="font-bold text-white mb-4 text-xl">🗡️ Melhores Armas:</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                        <div className="text-2xl mb-2">🔪</div>
                        <h5 className="font-bold text-white">Lança</h5>
                        <p className="text-sm text-gray-400">Faca + Tábua = Distância segura</p>
                      </div>
                      <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                        <div className="text-2xl mb-2">🪓</div>
                        <h5 className="font-bold text-white">Machado</h5>
                        <p className="text-sm text-gray-400">Alto dano, cansa rápido</p>
                      </div>
                      <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                        <div className="text-2xl mb-2">⚾</div>
                        <h5 className="font-bold text-white">Taco</h5>
                        <p className="text-sm text-gray-400">Durável e silencioso</p>
                      </div>
                      <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                        <div className="text-2xl mb-2">🔧</div>
                        <h5 className="font-bold text-white">Chave Inglesa</h5>
                        <p className="text-sm text-gray-400">Indestrutível</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'profissoes':
        return (
          <div className="py-16 px-4 bg-linear-to-b from-gray-900 via-black to-gray-900 min-h-screen">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-6xl font-bold text-white mb-4">
                  👤 Profissões e Builds
                </h2>
                <p className="text-gray-400 text-xl">
                  Escolha sua especialização e domine o apocalipse
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {profissoes.map((prof, index) => (
                  <div 
                    key={index}
                    className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-red-900/50 transition transform hover:-translate-y-2 duration-300"
                  >
                    <div className="absolute inset-0">
                      <img 
                        src={prof.imagem}
                        alt={prof.nome}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-linear-to-b from-black via-black/80 to-transparent"></div>
                    </div>
                    <div className="relative z-10 p-8 h-80 flex flex-col justify-end">
                      <div className={`${prof.cor} w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-4 shadow-xl`}>
                        {prof.nome === "Bombeiro" && "🚒"}
                        {prof.nome === "Policial" && "👮"}
                        {prof.nome === "Carpinteiro" && "🔨"}
                        {prof.nome === "Fazendeiro" && "🌾"}
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-3">{prof.nome}</h3>
                      <div className="bg-black/50 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                        <p className="text-gray-200 mb-2">
                          <strong className="text-white">Vantagens:</strong> {prof.vantagem}
                        </p>
                        <p className="text-sm text-gray-400">
                          {prof.nome === "Bombeiro" && "Ideal para jogadores que gostam de combate direto e exploração."}
                          {prof.nome === "Policial" && "Perfeito para quem prefere armas de fogo e táticas defensivas."}
                          {prof.nome === "Carpinteiro" && "Melhor escolha para construir bases fortificadas e seguras."}
                          {prof.nome === "Fazendeiro" && "Excelente para sobrevivência a longo prazo com agricultura."}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Build Recomendada */}
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <div className="absolute inset-0 bg-linear-to-b from-purple-900 via-red-900 to-purple-900"></div>
                <div className="relative z-10 p-10">
                  <h3 className="text-4xl font-bold text-white mb-8 text-center">
                    🌟 Build Recomendada para Iniciantes
                  </h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-green-500/30">
                      <h4 className="text-2xl font-bold text-green-400 mb-4 flex items-center gap-2">
                        <span>✅</span> Traços Positivos
                      </h4>
                      <ul className="space-y-3 text-gray-200">
                        <li className="flex items-center gap-3 bg-green-900/20 p-3 rounded-lg">
                          <span className="text-2xl">💪</span>
                          <span><strong>Atlético</strong> (+5)</span>
                        </li>
                        <li className="flex items-center gap-3 bg-green-900/20 p-3 rounded-lg">
                          <span className="text-2xl">🦁</span>
                          <span><strong>Destemido</strong> (+3)</span>
                        </li>
                        <li className="flex items-center gap-3 bg-green-900/20 p-3 rounded-lg">
                          <span className="text-2xl">🌲</span>
                          <span><strong>Ao Ar Livre</strong> (+2)</span>
                        </li>
                        <li className="flex items-center gap-3 bg-green-900/20 p-3 rounded-lg">
                          <span className="text-2xl">🛡️</span>
                          <span><strong>Pele Grossa</strong> (+5)</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-red-500/30">
                      <h4 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-2">
                        <span>❌</span> Traços Negativos
                      </h4>
                      <ul className="space-y-3 text-gray-200">
                        <li className="flex items-center gap-3 bg-red-900/20 p-3 rounded-lg">
                          <span className="text-2xl">📚</span>
                          <span><strong>Leituras Lentas</strong> (-2)</span>
                        </li>
                        <li className="flex items-center gap-3 bg-red-900/20 p-3 rounded-lg">
                          <span className="text-2xl">👀</span>
                          <span><strong>Conspícuo</strong> (-4)</span>
                        </li>
                        <li className="flex items-center gap-3 bg-red-900/20 p-3 rounded-lg">
                          <span className="text-2xl">😴</span>
                          <span><strong>Dorminhoco</strong> (-2)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'recursos':
        return (
          <div className="py-16 px-4 bg-linear-to-b from-gray-900 via-black to-gray-900 min-h-screen">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-6xl font-bold text-white mb-4">
                  </h2>
                <p className="text-gray-400 text-center mb-12 text-xl">
                  Ferramentas e comunidade para sobreviver melhor
                </p>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
                  <h3 className="text-2xl font-bold text-blue-400 mb-4">🗺️ Mapas Interativos</h3>
                  <p className="text-gray-300 mb-3">
                    Use mapas online para planejar rotas e encontrar recursos importantes
                  </p>
                  <ul className="text-gray-400 space-y-2 ml-4">
                    <li>• Map Project Zomboid</li>
                    <li>• PZwiki Maps</li>
                    <li>• Knox County Navigator</li>
                  </ul>
                </div>

                <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
                  <h3 className="text-2xl font-bold text-green-400 mb-4">📚 Wiki e Guias</h3>
                  <p className="text-gray-300 mb-3">
                    Documentação completa sobre mecânicas, itens e estratégias
                  </p>
                  <ul className="text-gray-400 space-y-2 ml-4">
                    <li>• Project Zomboid Wiki (Oficial)</li>
                    <li>• Steam Community Guides</li>
                    <li>• Reddit r/projectzomboid</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navegação */}
      <nav className="bg-black bg-opacity-90 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <span className="text-3xl"></span>
              <span className="text-white font-bold text-xl">Project Zomboid Guide</span>
            </div>

            {/* Menu Desktop */}
            <div className="hidden md:flex space-x-1">
              <button
                onClick={() => setAbaAtiva('inicio')}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  abaAtiva === 'inicio' 
                    ? 'bg-red-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                Início
              </button>
              <button
                onClick={() => setAbaAtiva('guias')}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  abaAtiva === 'guias' 
                    ? 'bg-red-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                Guias
              </button>
              <button
                onClick={() => setAbaAtiva('profissoes')}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  abaAtiva === 'profissoes' 
                    ? 'bg-red-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                Profissões
              </button>
              <button
                onClick={() => setAbaAtiva('recursos')}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  abaAtiva === 'recursos' 
                    ? 'bg-red-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                Recursos
              </button>
            </div>

            {/* Botão Menu Mobile */}
            <button
              onClick={() => setMenuAberto(!menuAberto)}
              className="md:hidden text-white text-2xl"
            >
              ☰
            </button>
          </div>

          {/* Menu Mobile */}
          {menuAberto && (
            <div className="md:hidden pb-4 space-y-2">
              <button
                onClick={() => { setAbaAtiva('inicio'); setMenuAberto(false); }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded"
              >
                Início
              </button>
              <button
                onClick={() => { setAbaAtiva('guias'); setMenuAberto(false); }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded"
              >
                Guias
              </button>
              <button
                onClick={() => { setAbaAtiva('profissoes'); setMenuAberto(false); }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded"
              >
                Profissões
              </button>
              <button
                onClick={() => { setAbaAtiva('recursos'); setMenuAberto(false); }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded"
              >
                Recursos
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Conteúdo Principal */}
      <main>
        {renderConteudo()}
      </main>

      {/* Footer */}
      <footer className="bg-black py-8 mt-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-gray-400 mb-2">
             Project Zomboid Guide - Feito por fãs para fãs
          </p>
          <p className="text-gray-600 text-sm">
            "Este é o jeito que você morre" 💀
          </p>
        </div>
      </footer>
    </div>
  )
}