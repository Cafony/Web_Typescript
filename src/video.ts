
import './style.css';
import { videos } from './videos-data';

const categories = [
    "Todos",
    "Guitarra Elétrica",
    "Guitarra Portuguesa",
    "Karaoke",
    "Viola de Fado",
    "Viola Clássica"
];

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
    throw new Error("App element not found.");
}

app.innerHTML = `

    <section class="videos-section">

        <h1>Os Meus Vídeos</h1>

        <p class="videos-intro">
            Conhece alguns dos meus trabalhos musicais.
        </p>

        <div class="video-filters">
            ${categories.map(category => `
                <button
                    class="filter-btn ${category === "Todos" ? "active" : ""}"
                    data-category="${category}">
                    ${category}
                </button>
            `).join('')}
        </div>

        <div class="video-grid" id="videoGrid"></div>

    </section>

`;

const videoGrid =
    document.querySelector<HTMLDivElement>('#videoGrid')!;

let selectedCategory = "Todos";

// Category filtering
document.querySelectorAll<HTMLButtonElement>('.filter-btn')
    .forEach(button => {

        button.addEventListener('click', () => {

            selectedCategory =
                button.dataset.category || "Todos";

            document.querySelectorAll('.filter-btn')
                .forEach(btn => btn.classList.remove('active'));

            button.classList.add('active');

            displayVideos();

        });

    });



function displayVideos(): void {

    const filteredVideos = videos
        .map((video, index) => ({
            video: video,
            id: index
        }))
        .filter(item =>
            selectedCategory === "Todos" ||
            item.video.categories.includes(selectedCategory)
        );

    if (filteredVideos.length === 0) {

        videoGrid.innerHTML = `
            <p class="no-videos">
                Não existem vídeos nesta categoria.
            </p>
        `;

        return;
    }

    videoGrid.innerHTML = filteredVideos.map(item => `

        <article class="video-card" data-id="${item.id}">

            <div class="video-container">

                <img
                    src="https://img.youtube.com/vi/${item.video.youtubeId}/hqdefault.jpg"
                    alt="${item.video.title}"
                    class="video-thumbnail"
                    loading="lazy">

                <button class="play-video"
                        aria-label="Reproduzir ${item.video.title}">
                    ▶
                </button>

            </div>

            <div class="video-info">

                <h3>${item.video.title}</h3>

                <p>${item.video.description}</p>

                <div class="video-tags">
                    ${item.video.categories.map(category => `
                        <span class="video-tag">${category}</span>
                    `).join('')}
                </div>

                <button class="btn-message"
                        data-video="${item.video.title}">
                    Enviar Mensagem
                </button>
            </div>

        </article>

    `).join('');

}

// Message about video
videoGrid.addEventListener('click', event => {

    const target = event.target as HTMLElement;
    const button = target.closest('.btn-message');

    if (!button) return;

    const videoTitle = button.getAttribute('data-video');

    window.location.href =
        `/client_form.html?video=${encodeURIComponent(videoTitle || "")}`;

});



// Play YouTube video
videoGrid.addEventListener('click', event => {

    const target = event.target as HTMLElement;

    const playButton = target.closest('.play-video');

    if (!playButton) return;

    const card = playButton.closest('.video-card');

    if (!card) return;

    const videoIndex = Number(card.getAttribute('data-id'));

    const video = videos[videoIndex];

    if (!video) return;

    const container = card.querySelector('.video-container');

    if (!container) return;

    container.innerHTML = `

        <iframe
            src="https://www.youtube.com/embed/${video.youtubeId}?autoplay=1"
            title="${video.title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
        </iframe>

    `;

});


// Initial gallery
displayVideos();
