
const catalogoAnimes = [
    {
        nome: "One Piece",
        genero: "Aventura/Shonen",
        nota: 9.7,
        censura: 12,
        episodios: 1100,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1244/138851.jpg",
        resumo: "Luffy navega com sua tripulação em busca do tesouro supremo para se tornar o Rei dos Piratas.",
        curiosidade: "O autor, Eiichiro Oda, dorme apenas 3 horas por noite durante a semana."
    },
    {
        nome: "Death Note",
        genero: "Suspense/Sobrenatural",
        nota: 8.6,
        censura: 16,
        episodios: 37,
        linkImagem: "https://cdn.myanimelist.net/images/anime/9/9453.jpg",
        resumo: "Um estudante encontra um caderno que mata qualquer pessoa cujo nome seja escrito nele.",
        curiosidade: "Originalmente, os Shinigamis seriam muito mais atraentes e humanos."
    },
    {
        nome: "Naruto Shippuden",
        genero: "Ação/Shonen",
        nota: 8.2,
        censura: 12,
        episodios: 500,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1565/111305.jpg",
        resumo: "Naruto retorna após anos de treinamento para proteger sua vila da Akatsuki.",
        curiosidade: "O prato favorito de Naruto, o Ichiraku Ramen, existe na vida real."
    },
    {
        nome: "Attack on Titan",
        genero: "Drama/Fantasia",
        nota: 9.1,
        censura: 16,
        episodios: 88,
        linkImagem: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
        resumo: "A humanidade vive isolada por muralhas para se proteger de gigantes devoradores.",
        curiosidade: "O design dos Titãs foi inspirado em lutadores de MMA."
    },
    {
        nome: "Demon Slayer",
        genero: "Ação/Fantasia",
        nota: 8.7,
        censura: 14,
        episodios: 55,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
        resumo: "Tanjiro busca uma cura para sua irmã e vingança por sua família.",
        curiosidade: "O estilo de respiração foi inspirado em gravuras tradicionais ukiyo-e."
    },
    {
        nome: "Steins;Gate",
        genero: "Ficção Científica",
        nota: 9.1,
        censura: 12,
        episodios: 24,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1935/127974.jpg",
        resumo: "Um grupo descobre um método de enviar mensagens para o passado.",
        curiosidade: "As teorias científicas são baseadas em conceitos reais da física quântica."
    },
    {
        nome: "My Hero Academia",
        genero: "Shonen/Superpoderes",
        nota: 7.9,
        censura: 12,
        episodios: 138,
        linkImagem: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
        resumo: "Um garoto sem dons luta para ser o maior herói do mundo.",
        curiosidade: "O autor é um grande fã de quadrinhos da Marvel e DC."
    },
    {
        nome: "Spy x Family",
        genero: "Comédia/Ação",
        nota: 8.5,
        censura: 12,
        episodios: 37,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg",
        resumo: "Um espião e uma assassina fingem ser uma família para manter a paz.",
        curiosidade: "A personagem Anya foi baseada em um rascunho de uma história de terror."
    },
    {
        nome: "Jujutsu Kaisen",
        genero: "Ação/Sobrenatural",
        nota: 8.7,
        censura: 14,
        episodios: 47,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1127/127114.jpg",
        resumo: "Um jovem ingere um objeto amaldiçoado e entra em uma escola de feiticeiros.",
        curiosidade: "O autor usa um avatar de gato de um olho só para manter sigilo."
    },
    {
        nome: "Cowboy Bebop",
        genero: "Sci-Fi/Neo-noir",
        nota: 8.7,
        censura: 14,
        episodios: 26,
        linkImagem: "https://cdn.myanimelist.net/images/anime/4/19644.jpg",
        resumo: "Caçadores de recompensa espaciais enfrentam seus passados.",
        curiosidade: "A trilha sonora de jazz é icônica na história dos animes."
    },
    {
        nome: "Dragon Ball Z",
        genero: "Ação/Artes Marciais",
        nota: 8.2,
        censura: 10,
        episodios: 291,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1607/111303.jpg",
        resumo: "Goku defende a Terra enquanto descobre suas origens guerreiras.",
        curiosidade: "A luta contra Freeza é a mais longa da história dos animes."
    },
    {
        nome: "Vinland Saga",
        genero: "Histórico/Drama",
        nota: 8.8,
        censura: 16,
        episodios: 48,
        linkImagem: "https://cdn.myanimelist.net/images/anime/1500/103005.jpg",
        resumo: "Um jovem viking busca vingança em meio a guerras políticas.",
        curiosidade: "Muitos personagens são baseados em figuras históricas reais."
    },
    {
        nome: "Bleach",
        genero: "Ação/Sobrenatural",
        nota: 7.9,
        censura: 12,
        episodios: 366,
        linkImagem: "https://cdn.myanimelist.net/images/anime/3/40451.jpg",
        resumo: "Ichigo ganha poderes de Ceifeiro para proteger os vivos de espíritos.",
        curiosidade: "O nome 'Bleach' sugere a ideia de purificação de almas."
    },
    {
        nome: "Monster",
        genero: "Mistério/Psicológico",
        nota: 8.8,
        censura: 16,
        episodios: 74,
        linkImagem: "https://cdn.myanimelist.net/images/anime/10/18793.jpg",
        resumo: "Um neurocirurgião persegue um assassino em série que ele salvou no passado.",
        curiosidade: "A história é famosa pelo seu realismo geográfico na Alemanha."
    },
    {
        nome: "Your Lie in April",
        genero: "Drama/Romance",
        nota: 8.6,
        censura: 12,
        episodios: 22,
        linkImagem: "https://cdn.myanimelist.net/images/anime/3/67177.jpg",
        resumo: "Um prodígio do piano volta à música ao conhecer uma violinista vibrante.",
        curiosidade: "As cenas de piano usam técnicas reais de músicos gravadas."
    }
];

let idadeUsuario = 18;

const container = document.getElementById('anime-container');

function renderizarCatalogo() {
    container.innerHTML = "";
    
    catalogoAnimes.forEach(anime => {
        
        const isPremium = (anime.nota > 9 && anime.episodios > 100) ? "premium" : "";
        
        
        const corCard = anime.nota >= 9 ? "border-gold" : "border-blue";

       
        const acessoRestrito = idadeUsuario < anime.censura;

      
        const cardHTML = `
            <div class="card ${corCard} ${isPremium}">
                <img src="${anime.linkImagem}" class="${acessoRestrito ? 'blur-effect' : ''}" alt="${anime.nome}">
                
                <div class="card-content">
                    <h3>${anime.nome}</h3>
                    <div class="info-row">
                        <span><strong>Gênero:</strong> ${anime.genero}</span>
                        <span style="color: #ffcc00">★ ${anime.nota}</span>
                    </div>
                    
                    <div class="resumo-box">
                        <p class="${acessoRestrito ? 'blur-effect' : ''}">
                            <strong>Resumo:</strong> ${acessoRestrito ? '⚠️ CONTEÚDO RESTRITO' : anime.resumo}
                        </p>
                    </div>

                    <div class="curiosidade">
                        <strong>💡 Você sabia?</strong>
                        <p>${anime.curiosidade}</p>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}


renderizarCatalogo();