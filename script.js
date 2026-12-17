
const revealElements = document.querySelectorAll(
    '.projects, .project-card, .contact'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});
// TEXT SCROLL ANIMATIONS
const animatedTexts = document.querySelectorAll(`
    .about .eyebrow,
    .about h2,
    .about p,
    .about-skills span,
    .skills .eyebrow,
    .skills h2,
    .skills-heading p,
    .skill-category .skill-number,
    .skill-category h3,
    .skill-tags span
`);

const textObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            textObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

animatedTexts.forEach((text, index) => {
    text.style.transitionDelay = `${(index % 5) * 0.12}s`;
    textObserver.observe(text);
});


// ==============================
// RAI GALLERY MODAL
// ==============================

window.openRaiGallery = function () {
    const modal = document.getElementById("raiModal");

    if (!modal) {
        console.error("RAI modal not found!");
        return;
    }

    modal.classList.add("active");
    document.body.classList.add("rai-modal-open");
};

window.closeRaiGallery = function () {
    const modal = document.getElementById("raiModal");

    if (!modal) return;

    modal.classList.remove("active");
    document.body.classList.remove("rai-modal-open");
};

// Close by clicking outside the content
const raiModal = document.getElementById("raiModal");

if (raiModal) {
    raiModal.addEventListener("click", function (event) {
        if (event.target === raiModal) {
            window.closeRaiGallery();
        }
    });
}

// Close using ESC
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        window.closeRaiGallery();
    }
});

const graphics = [
    "Graphics1.png",
    "Graphics2.png",
    "Graphics3.png",
    "Graphics4.png",
    "Graphics5.png",
    "Graphics6.png",
    "Graphics7.png",
    "Graphics8.png"
];

const graphicsGrid = document.getElementById("graphicsGrid");

if (graphicsGrid) {
    graphicsGrid.innerHTML = "";

    // Create two identical groups
    for (let groupIndex = 0; groupIndex < 2; groupIndex++) {
        const group = document.createElement("div");
        group.className = "graphics-group";

        graphics.forEach((file, index) => {
            path = file.startsWith("https://")
            ? file
            : "./assests/jalokVideos/" + file;

            const card = document.createElement("article");
            card.className = "graphic-card";

            card.innerHTML = `
                <div class="graphic-image">
                    <img src="${path}" alt="Jalok AI Graphic ${index + 1}">
                </div>
                <div class="graphic-info">
                    <h3>AI Graphic ${index + 1}</h3>
                    <p>AI CREATIVE DESIGN</p>
                </div>
            `;

            card.addEventListener("click", () => {
                openImage(path, "AI GRAPHIC " + (index + 1));
            });

            group.appendChild(card);
        });

        graphicsGrid.appendChild(group);
    }
}

const drmShots = document.querySelectorAll(".drm-shots .shot");
const drmLightbox = document.getElementById("drmLightbox");
const drmFullImage = document.getElementById("drmFullImage");

drmShots.forEach(shot => {
    shot.addEventListener("click", () => {
        drmFullImage.src = shot.src;
        drmLightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closeDrmImage() {
    drmLightbox.classList.remove("active");
    drmFullImage.src = "";
    document.body.style.overflow = "";
}

drmLightbox.addEventListener("click", e => {
    if (e.target === drmLightbox) {
        closeDrmImage();
    }
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        closeDrmImage();
    }
});

