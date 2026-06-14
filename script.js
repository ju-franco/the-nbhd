// 1. ESTRUTURA DE DADOS ATUALIZADA (Com a propriedade 'explicit')
const discografiaData = [
    {
        id: "imsorry",
        title: "I'm Sorry...",
        year: 2012,
        type: "ep",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b273b24b31284a05019bfc1788d4",
        spotifyId: "64uUQtKfndQguejYmA40lL",
        tracks: [
            { name: "Female Robbery", duration: "3:26", explicit: false },
            { name: "Leaving Tonight", duration: "3:23", explicit: false },
            { name: "Baby Came Home", duration: "3:46", explicit: false },
            { name: "Sweater Weather", duration: "4:00", explicit: false },
            { name: "Wires", duration: "3:12", explicit: false }
        ]
    },   
    {
        id: "thankyou",
        title: "Thank You,",
        year: 2012,
        type: "ep",
        coverUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnxcZTNRpNE6ppRWuox96E1jvaBdOvw7bH-rBa0VDHgg&s=10",
        spotifyId: "5MOCeDoizSpQ4FnpX8VFky",
        tracks: [
            { name: "Let It Go", duration: "3:17", explicit: false },
            { name: "A Little Death", duration: "3:29", explicit: false }
        ]
    },  
    {
        id: "iloveyou",
        title: "I Love You.",
        year: 2013,
        type: "album",
        coverUrl: "https://akamai.sscdn.co/uploadfile/letras/albuns/0/f/7/f/30951.jpg",
        spotifyId: "4xkM0BwLM9H2IUcbYzpcBI",
        tracks: [
            { name: "How", duration: "5:14", explicit: false },
            { name: "Afraid", duration: "4:11", explicit: true }, 
            { name: "Everybody's Watching Me (Uh Oh)", duration: "3:58", explicit: false },
            { name: "Sweater Weather", duration: "4:00", explicit: false },
            { name: "Let It Go", duration: "3:17", explicit: false },
            { name: "Alleyways", duration: "4:27", explicit: true  },
            { name: "W.D.Y.W.F.M?", duration: "4:19", explicit: true },
            { name: "Flawless", duration: "4:06", explicit: true  },
            { name: "Female Robbery", duration: "3:29", explicit: false },
            { name: "Staying Up", duration: "4:28", explicit: false },
            { name: "Float", duration: "4:21", explicit: false }
        ]
    },   
    {
        id: "iloveyou10th",
        title: "I Love You. (10th Anniversary Edition)",
        year: 2013,
        type: "album",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b273354be6d543058b65075b9d16",
        spotifyId: "5n7S9xN6tYY8aGJU3kE0Va",
        tracks: [
            { name: "How", duration: "5:14", explicit: false },
            { name: "Afraid", duration: "4:11", explicit: true }, 
            { name: "Everybody's Watching Me (Uh Oh)", duration: "3:58", explicit: false },
            { name: "Sweater Weather", duration: "4:00", explicit: false },
            { name: "Let It Go", duration: "3:17", explicit: false },
            { name: "Alleyways", duration: "4:27", explicit: true  },
            { name: "W.D.Y.W.F.M?", duration: "4:19", explicit: true },
            { name: "Flawless", duration: "4:06", explicit: true  },
            { name: "Female Robbery", duration: "3:29", explicit: false },
            { name: "Staying Up", duration: "4:28", explicit: false },
            { name: "Float", duration: "4:21", explicit: false },
            { name: "A Little Death", duration: "3:29", explicit: false },
            { name: "Baby Came Home", duration: "3:46", explicit: false },
            { name: "Wires", duration: "3:13", explicit: false },
            { name: "Leaving Tonight", duration: "3:23", explicit: false }
        ]
    },   
    {
        id: "sweatherweatherremix",
        title: "Sweather Weather (Young Saab Remix)",
        year: 2013,
        type: "single",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b273d39c80f67c29b02185ef9024",
        spotifyId: "3beYlSshfFmcdh6YB7RFWy",
        tracks: [
            { name: "Sweather Weather - Young Saab Remix", duration: "4:27", explicit: false }
        ]
    },  
    {
        id: "lovecollection",
        title: "The Love Collection",
        year: 2013,
        type: "compilacao",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b2737a3b87abbc16511639439ac2",
        spotifyId: "2RIzTjf0GcKm1I2FQV19zw",
        tracks: [
            { name: "West Coast", duration: "4:13", explicit: false },
            { name: "No Grey", duration: "3:26", explicit: false },
            { name: "$TING", duration: "4:42", explicit: false }
        ]
    },  
    {
        id: "0&F",
        title: "#000000 & #FFFFFF",
        year: 2014,
        type: "compilacao",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b273dc55b97e9bb9f1c0addc6d57",
        spotifyId: "2mKqHATk7WVbtazVkSe9w0",
        tracks: [
            { name: "*NSTYNCT (feat. Skeme & OG Maco)", duration: "4:41", explicit: true },
            { name: "Lurk", duration: "3:34", explicit: true },
            { name: "warm (feat. Raury)", duration: "5:57", explicit: true },
            { name: "Jealou$y (feat. Casey Veggies & Kossisko)", duration: "4:27", explicit: true },
            { name: "1 of those Weaks", duration: "3:14", explicit: true },
            { name: "Dangerous (feat. YG)", duration: "3:36", explicit: true },
            { name: "YG call", duration: "0:35", explicit: true },
            { name: "When I Get Back (feat. G-Eazy)", duration: "3:40", explicit: true },
            { name: "To", duration: "2:24", explicit: true },
            { name: "Rain", duration: "1:28", explicit: true },
            { name: "#icanteven (feat. French Montana)", duration: "3:54", explicit: false },
            { name: "U&I", duration: "3:34", explicit: true },
            { name: "Givin & Takin (feat. Danny Seth & DeJ Loaf)", duration: "3:48", explicit: true },
            { name: "Unfair", duration: "2:26", explicit: false },
            { name: "Silver", duration: "3:53", explicit: false },
            { name: "T$RL", duration: "2:21", explicit: true }
        ]
    },  
    {
        id: "wipedout",
        title: "Wiped Out!",
        year: 2015,
        type: "album",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b2735260c62db020e5861a51556d",
        spotifyId: "18iFxjZugvKhuNNMbLjZJF",
        tracks: [
            { name: "A Moment of Silence", duration: "0:30", explicit: false },
            { name: "Prey", duration: "4:42", explicit: false },
            { name: "Cry Baby", duration: "3:55", explicit: false },
            { name: "Wiped Out!", duration: "6:13", explicit: false },
            { name: "The Beach", duration: "4:15", explicit: false },
            { name: "Daddy Issues", duration: "4:20", explicit: true },
            { name: "Baby Came Home 2 / Valentines", duration: "6:30", explicit: false },
            { name: "Greetings from Califournia", duration: "4:04", explicit: false },
            { name: "Ferrari", duration: "3:04", explicit: false },
            { name: "Single", duration: "4:22", explicit: false },
            { name: "R.I.P. 2 My Youth", duration: "3:25", explicit: true }
        ]
    },
    {
        id: "wipedout10th",
        title: "Wiped Out! (10th Anniversary Edition)",
        year: 2015,
        type: "album",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b273020dfdf23cfe7844c16fef19",
        spotifyId: "4Vl7pjtdrmtt425KSO0Qbl",
        tracks: [
            { name: "A Moment of Silence", duration: "0:30", explicit: false },
            { name: "Prey", duration: "4:42", explicit: false },
            { name: "Cry Baby", duration: "3:55", explicit: false },
            { name: "Wiped Out!", duration: "6:13", explicit: false },
            { name: "The Beach", duration: "4:15", explicit: false },
            { name: "Daddy Issues", duration: "4:20", explicit: true },
            { name: "Baby Came Home 2 / Valentines", duration: "6:30", explicit: false },
            { name: "Greetings from Califournia", duration: "4:04", explicit: false },
            { name: "Ferrari", duration: "3:04", explicit: false },
            { name: "Single", duration: "4:22", explicit: false },
            { name: "R.I.P. 2 My Youth", duration: "3:25", explicit: true },
            { name: "Leather Weather", duration: "2:56", explicit: false },
            { name: "Maniac", duration: "3:01", explicit: false },
            { name: "Cinnamon", duration: "3:27", explicit: false },
            { name: "Pressure", duration: "5:25", explicit: false },
            { name: "Daddy Issues - Remix", duration: "3:02", explicit: false },
            { name: "The Beach - Demo", duration: "3:06", explicit: true },
            { name: "Greetings From Califournia - Demo", duration: "1:40", explicit: false },
            { name: "R.I.P. 2 My Youth - Demo", duration: "2:07", explicit: false },
            { name: "Daddy Issues - Memo", duration: "1:26", explicit: false },
            { name: "Cry Baby - Memo", duration: "1:09", explicit: true },
            { name: "Wiped Out?! - Memo", duration: "2:33", explicit: false }
        ]
    },
    {
        id: "hardtoimagine",
        title: "Hard To Imagine The Neighbourhood Ever Changing",
        year: 2018,
        type: "album",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b2739b6ac98a52f62d5cb473da40",
        spotifyId: "0ODLCdHBFVvKwJGeSfd1jy",
        tracks: [
            { name: "Dust", duration: "3:28", explicit: true },
            { name: "Kill Us All (feat. Denzel Curry)", duration: "2:41", explicit: true },
            { name: "24/7", duration: "3:39", explicit: false },
            { name: "Scary Love", duration: "3:42", explicit: false },
            { name: "Softcore", duration: "3:26", explicit: false },
            { name: "Void", duration: "3:23", explicit: false },
            { name: "Roll Call", duration: "4:10", explicit: false },
            { name: "Livin' In a Dream (feat. Nipsey Hussle)", duration: "3:15", explicit: true },
            { name: "You Get Me So High", duration: "2:33", explicit: false },
            { name: "Reflections", duration: "4:04", explicit: false },
            { name: "Blue", duration: "3:10", explicit: false },
            { name: "Paradise", duration: "3:29", explicit: false },
            { name: "Beat Take 1 (feat. Ghostface Killah)", duration: "3:27", explicit: false },
            { name: "Stuck with Me", duration: "4:18", explicit: false },
            { name: "Flowers", duration: "3:17", explicit: false },
            { name: "Compass", duration: "2:47", explicit: false },
            { name: "Noise", duration: "3:20", explicit: false },
            { name: "Heaven", duration: "3:25", explicit: false },
            { name: "Nervous", duration: "4:05", explicit: false },
            { name: "Sadderdaze", duration: "4:05", explicit: false },
            { name: "Beautiful Oblivion (feat. IDK)", duration: "4:23", explicit: true }
        ]
    },
    {
        id: "middleofsomewhere",
        title: "Middle of Somewhere",
        year: 2019,
        type: "single",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b273f48ec4b1f63768a86092bf18",
        spotifyId: "1aO0w4e1uI8DeOANHRinWy",
        tracks: [
            { name: "Middle of Somewhere", duration: "2:53", explicit: false }
        ]
    },  
    {
        id: "yellowbox",
        title: "Yellow Box",
        year: 2019,
        type: "single",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b273f3901f3da8b8b410a95bf6f4",
        spotifyId: "7g3T7Z1GGbaRztqi7ySZAQ",
        tracks: [
            { name: "Yellow Box", duration: "3:02", explicit: false }
        ]
    },  
    {
        id: "chipchrome",
        title: "Chip Chrome & The Mono-Tones",
        year: 2020,
        type: "album",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b2735aa30ba7fff59083baccc773", 
        spotifyId: "4uNgt1uQs6wZRm4giB3shX", 
        tracks: [
            { name: "Chip Chrome", duration: "0:31", explicit: false },
            { name: "Pretty Boy", duration: "3:54", explicit: false },
            { name: "Lost in Translation", duration: "3:10", explicit: false },
            { name: "Devil's Advocate", duration: "3:06", explicit: false },
            { name: "Hell or High Water", duration: "2:19", explicit: false },
            { name: "Cherry Flavoured", duration: "3:28", explicit: false },
            { name: "The Mono-Tones", duration: "1:13", explicit: false },
            { name: "BooHoo", duration: "3:11", explicit: false },
            { name: "Silver Lining", duration: "2:59", explicit: false },
            { name: "Tobacco Sunburst", duration: "4:56", explicit: false },
            { name: "Middle of Somewhere", duration: "2:51", explicit: false }
        ]
    },
    {
        id: "chipchrome_deluxe",
        title: "Chip Chrome & The Mono-Tones (Deluxe)",
        year: 2021,
        type: "album",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b27336a7b44e8382e6165c235dac",
        spotifyId: "2JyArayVlT6t3MVWLLdSwZ", 
        tracks: [
            { name: "Stargazing", duration: "3:37", explicit: false },
            { name: "Over the Influence", duration: "3:40", explicit: false },
            { name: "Here We Go Again", duration: "4:17", explicit: false },
            { name: "The Shining", duration: "3:34", explicit: false },
            { name: "Chip Chrome", duration: "0:31", explicit: false },
            { name: "Pretty Boy", duration: "3:54", explicit: false },
            { name: "Lost in Translation", duration: "3:10", explicit: false },
            { name: "Devil's Advocate", duration: "3:06", explicit: false },
            { name: "Hell or High Water", duration: "2:19", explicit: false },
            { name: "Cherry Flavoured", duration: "3:28", explicit: false },
            { name: "The Mono-Tones", duration: "1:13", explicit: false },
            { name: "BooHoo", duration: "3:11", explicit: false },
            { name: "Silver Lining", duration: "2:59", explicit: false },
            { name: "Tobacco Sunburst", duration: "4:56", explicit: false },
            { name: "Middle of Somewhere", duration: "2:51", explicit: false }
        ]
    },
    {
        id: "fallenstar",
        title: "Fallen Star",
        year: 2021,
        type: "single",
        coverUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxaum2nPdaaHAZIsl3fnx7blruaQcObca0vQQxSTgvsQ&s=10",
        spotifyId: "6GzXN4CWv0p5jIMKRU0ZBZ",
        tracks: [
            { name: "Fallen Star", duration: "3:44", explicit: false }
        
        ]
    },  
    {
        id: "private",
        title: "Private",
        year: 2026,
        type: "single",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b273e635293219bfb8618d310084",
        spotifyId: "3ZHB2EDswWPDigqKXI59CL",
        tracks: [
            { name: "Private", duration: "3:49", explicit: false },
            { name: "OMG", duration: "3:02", explicit: false },
            { name: "Lovebomb", duration: "3:20", explicit: false }
        
        ]
    },  
    {
        id: "ultrasound",
        title: " (((((ultraSOUND)))))+",
        year: 2026,
        type: "album",
        coverUrl: "https://i.scdn.co/image/ab67616d0000b2739ea16fcc48f914ea0225b5bf",
        spotifyId: "5Wa03W4vfkVvMETp0QOKcZ", 
        tracks: [
            { name: "Start", duration: "2:39", explicit: false },
            { name: "Good Grief", duration: "4:21", explicit: false },
            { name: "Lulu", duration: "3:39", explicit: false },
            { name: "Red Flag", duration: "3:11", explicit: false },
            { name: "Bed", duration: "2:27", explicit: false },
            { name: "Hula Girl", duration: "4:04", explicit: false },
            { name: "OMG", duration: "3:02", explicit: false },
            { name: "Lovebomb", duration: "3:20", explicit: false },
            { name: "Private", duration: "3:49", explicit: false },
            { name: "Lil Ol Me", duration: "3:27", explicit: false },
            { name: "Planet", duration: "4:01", explicit: false },
            { name: "Holy Ghost", duration: "4:29", explicit: false },
            { name: "Rabbit", duration: "4:59", explicit: false },
            { name: "Tides", duration: "4:16", explicit: false },
            { name: "Daisy Chain", duration: "3:26", explicit: false },
            { name: "Zombie", duration: "3:13", explicit: false },
            { name: "Mama Drama", duration: "3:50", explicit: false },
            { name: "Crushed", duration: "3:17", explicit: false },
            { name: "Mute", duration: "3:11", explicit: false },
            { name: "Stupid Boy", duration: "4:32", explicit: false }
        ]
    }
];


// 2. ESTRUTURA DE DADOS DOS INTEGRANTES
const membrosData = [
    {
        name: "Jesse Rutherford",
        role: "Vocalista Principal",
        photoUrl: "img/membros/jesse.png", 
    },
    {
        name: "Jeremy Freedman",
        role: "Guitarrista",
        photoUrl: "img/membros/jeremy.png",
    },
    {
        name: "Zach Abels",
        role: "Guitarrista",
        photoUrl: "img/membros/zach.png",
    },
    {
        name: "Michael Margott",
        role: "Baixista",
        photoUrl: "img/membros/michael.png",
    },
    {
        name: "Brandon Fried",
        role: "Baterista",
        photoUrl: "img/membros/brandon.png",
    }
];

// 3. MONITORAMENTO E INICIALIZAÇÃO DO DOM (Single Source of Truth)
document.addEventListener("DOMContentLoaded", () => {
    const discoGrid = document.getElementById("disco-grid");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const tracklistPreview = document.getElementById("tracklist-preview");
    const closePreviewBtn = document.getElementById("close-preview-btn");
    const membersGrid = document.getElementById("members-grid");

    // Função para renderizar os cards da discografia
    function renderCards(category = "all") {
        discoGrid.innerHTML = "";

        const filteredData = category === "all" 
            ? discografiaData 
            : discografiaData.filter(item => item.type === category);

        filteredData.forEach(item => {
            const card = document.createElement("div");
            card.classList.add("album-card");
            card.setAttribute("data-id", item.id);

            card.innerHTML = `
                <div class="album-cover-container">
                    <img src="${item.coverUrl}" alt="Capa de ${item.title}" class="album-img" onerror="this.src='https://placehold.co/400x400/121212/FFFFFF?text=${item.title}'">
                </div>
                <div class="album-info">
                    <h3>${item.title}</h3>
                    <p>${item.year}</p>
                </div>
            `;

            card.addEventListener("click", () => showTracklist(item.id));
            discoGrid.appendChild(card);
        });
    }

    // Função para renderizar os membros da banda
    function renderMembers() {
        if (!membersGrid) return;
        membersGrid.innerHTML = "";

        membrosData.forEach(membro => {
            const memberCard = document.createElement("div");
            memberCard.classList.add("member-card");

            memberCard.innerHTML = `
                <div class="member-photo-container">
                    <img src="${membro.photoUrl}" alt="${membro.name}" class="member-img">
                </div>
                <div class="member-info">
                    <h3 class="membros-card-title">${membro.name}</h3>
                    <span class="member-role">${membro.role}</span>
                </div>
            `;
            membersGrid.appendChild(memberCard);
        });
    }

    // Ação para o botão Fechar (X) da tracklist
    if (closePreviewBtn) {
        closePreviewBtn.addEventListener("click", () => {
            tracklistPreview.classList.add("hidden");
            document.getElementById("discography").scrollIntoView({ behavior: "smooth" });
        });
    }

    // Controle de cliques nos botões de filtro
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            
            renderCards(button.getAttribute("data-filter"));
            tracklistPreview.classList.add("hidden");
        });
    });

    // Executa as renderizações iniciais da página
    renderCards("all");
    renderMembers();
});

// 4. EXIBIÇÃO DA TRACKLIST (Músicas + Spotify + Sistema de Favoritos)
function showTracklist(id) {
    const item = discografiaData.find(album => album.id === id);
    if (!item) return;

    const selectedAlbumTitle = document.getElementById("selected-album-title");
    const albumTotalDuration = document.getElementById("album-total-duration");
    const trackList = document.getElementById("track-list");
    const spotifyPlayerContainer = document.getElementById("spotify-player-container");
    const tracklistPreview = document.getElementById("tracklist-preview");

    selectedAlbumTitle.textContent = `${item.title} (${item.year})`;
    albumTotalDuration.textContent = `Tempo total de escuta: ${calcularTempoTotal(item.tracks)}`;
    
    trackList.innerHTML = "";

    // Carrega os favoritos atuais do localStorage
    let favoritas = JSON.parse(localStorage.getItem("nbhd_favoritas")) || [];

    item.tracks.forEach((track, index) => {
        const li = document.createElement("li");
        li.classList.add("track-item");

        const explicitTag = track.explicit ? `<span class="explicit-badge" title="Conteúdo Explícito">E</span>` : "";
        
        // Chave única para o localStorage (ID do álbum + Nome da faixa)
        const trackKey = `${item.id}|${track.name}`;
        const isFavorita = favoritas.includes(trackKey);

        li.innerHTML = `
            <div class="track-content-left">
                <span class="track-number">${(index + 1).toString().padStart(2, '0')}</span>
                <button class="fav-btn ${isFavorita ? 'is-fav' : ''}" data-track-key="${trackKey}" aria-label="Favoritar música">
                    <svg class="heart-icon" viewBox="0 0 24 24" width="16" height="16">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.5 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                </button>
                <span class="track-name">${track.name}</span>
                ${explicitTag}
            </div>
            <span class="track-duration">${track.duration}</span>
        `;
        
        // Evento do clique no coração para adicionar/remover dos favoritos
        const favBtn = li.querySelector(".fav-btn");
        if (favBtn) {
            favBtn.addEventListener("click", (e) => {
                e.stopPropagation(); // Impede fechar ou rolar a página indesejadamente
                
                // Recarrega os dados locais atualizados
                favoritas = JSON.parse(localStorage.getItem("nbhd_favoritas")) || [];
                
                if (favoritas.includes(trackKey)) {
                    favoritas = favoritas.filter(key => key !== trackKey);
                    favBtn.classList.remove("is-fav");
                } else {
                    favoritas.push(trackKey);
                    favBtn.classList.add("is-fav");
                }
                
                // Grava no localStorage de forma definitiva
                localStorage.setItem("nbhd_favoritas", JSON.stringify(favoritas));
            });
        }

        trackList.appendChild(li);
    });

    // Correção dos Template Literals no Iframe do Spotify (${item.spotifyId})
    spotifyPlayerContainer.innerHTML = `
        <iframe 
            src="https://open.spotify.com/embed/album/${item.spotifyId}?utm_source=generator&theme=0" 
            width="100%" 
            height="380" 
            frameBorder="0" 
            allowfullscreen="" 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            loading="lazy">
        </iframe>
    `;

    tracklistPreview.classList.remove("hidden");
    tracklistPreview.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// 5. FUNÇÃO AUXILIAR PARA SOMA DE TEMPO DAS FAIXAS
function calcularTempoTotal(tracks) {
    let totalSegundos = 0;

    tracks.forEach(track => {
        const partes = track.duration.split(':');
        const minutos = parseInt(partes[0], 10);
        const segundos = parseInt(partes[1], 10);
        
        totalSegundos += (minutos * 60) + segundos;
    });

    const minutosTotais = Math.floor(totalSegundos / 60);
    const segundosRestantes = totalSegundos % 60;

    if (minutosTotais >= 60) {
        const horas = Math.floor(minutosTotais / 60);
        const mins = minutosTotais % 60;
        return `${horas}h ${mins}min`;
    }

    return `${minutosTotais}min ${segundosRestantes.toString().padStart(2, '0')}s`;
}

document.addEventListener("DOMContentLoaded", () => {
    // ... Seus seletores e lógicas existentes de membros e discografia continuam aqui ...

    // ==========================================================================
    // LÓGICA DO MENU HAMBÚRGUER RESPONSIVO
    // ==========================================================================
    const menuToggle = document.getElementById("menu-toggle");
    const nbhdNav = document.getElementById("nbhd-nav");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && nbhdNav) {
        // Abre ou fecha o menu ao clicar no botão hambúrguer
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation(); // Evita que o clique propague para o documento
            nbhdNav.classList.toggle("is-open");
        });

        // Fecha o menu automaticamente se o usuário clicar em qualquer link dele
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                nbhdNav.classList.remove("is-open");
            });
        });

        // Fecha o menu se o usuário clicar em qualquer lugar fora do header/menu
        document.addEventListener("click", (e) => {
            if (!nbhdNav.contains(e.target) && !menuToggle.contains(e.target)) {
                nbhdNav.classList.remove("is-open");
            }
        });
    }
});