
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. DATA PROJECT
    // ==========================================

    // Tambahkan foto ke dalam array images.
    // Pastikan nama dan lokasi file sesuai dengan folder project.

    const projectDetails = {
        village: {
            title: "Village Website",
            description:
                "A village information website developed using OpenSID and CodeIgniter. This website aims to facilitate the dissemination of information and the provision of services to the village community.",
            technologies: ["HTML", "PHP", "JavaScript", "WordPress", "CodeIgniter", "MySQL", "Bootstrap"],
            role: "Fullstack Developer",
            images: [
                "img/projects/pro1.jpg",
                "img/projects/pro1_1.png",
                "img/projects/pro1_2.png"
            ]
        },

        seminar: {
            title: "Village Website Implementation Seminar",
            description:
                "Documentation of the village website implementation seminar as a means of introducing and utilizing information technology in village services.",
            technologies: ["Implementation", "Documentation"],
            role: "Participant & Developer",
            images: [
                "img/projects/pro2.jpg"
            ]
        },

        library: {
            title: "Digital Library & E-learning",
            description:
                "A digital library and e-learning application developed to support information access and online learning activities.",
            technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
            role: "Web Developer",
            images: [
                "img/projects/pro3.jpg"
            ]
        },

        marketplace: {
            title: "Electronic Repair Marketplace",
            description:
                "A marketplace prototype that connects users with electronic device repair services.",
            technologies: ["HTML", "PHP", "CodeIgniter", "JavaScript", "MySQL", "Bootstrap"],
            role: "Fullstack Developer",
            images: [
                "img/projects/pro4.jpg"
            ]
        },

        work1: {
            title: "Website HRIS (Human Resource Information System)",
            description:
                "Website to manage all administration and company employee data, such as leave attendance, permits, overtime, payroll, etc.",
            technologies: ["HTML", "PHP", "jQuery", "CodeIgniter", "CSS", "JavaScript", "mySQL", "Bootstrap"],
            role: "Fullstack Developer",
            images: [
                "img/projects/pro5.jpg",
                "img/projects/pro5_1.jpeg",
                "img/projects/pro5_2.jpeg",
                "img/projects/pro5_3.jpeg",
                "img/projects/pro5_4.jpeg",
                "img/projects/pro5_5.jpeg",
                "img/projects/pro5_6.jpeg"
            ]
        },

        work2: {
            title: "Website Data Visualization for Dpt. PCD",
            description:
                "An application designed to display production and delivery data in real time. This application is developed framework CodeIgniter, and REST API to provide an interactive and informative data visualization experience.",
            technologies: ["HTML", "PHP", "CSS", "JavaScript", "jQuery", "CodeIgniter", "MySQL", "Python", "REST API"],
            role: "Fullstack Developer",
            images: [
                "img/projects/pro6.jpg",
                "img/projects/pro6_1.jpeg",
                "img/projects/pro6_2.jpeg"
            ]
        },

        work3: {
            title: "Website SIK (Sahabat Inti Korpora)",
            description:
                "A website used for managing document or logistics data focused on heavy machinery logistics and domestic freight forwarding. This website is developed using Laravel framework, and provides a user-friendly interface for managing logistics data efficiently.",
            technologies: ["Laravel", "PHP", "MySQL", "jQuery", "DataTables", "Bootstrap", "HTML", "CSS", "JavaScript", "REST API", "React Native"],
            role: "Fullstack Developer",
            images: [
                "img/projects/pro7.jpg",
                "img/projects/pro7_1.png",
                "img/projects/pro7_2.png",
                "img/projects/pro7_3.png"
            ]
        },

        work4: {
            title: "Website FLL (Friendship Logistics Line)",
            description:
                "A website used for managing logistics data focused on import and export processes with cost effective, integrated logistics solutions. This website is developed using Laravel framework, and provides a user-friendly interface for managing logistics data efficiently.",
            technologies: ["Laravel", "PHP", "MySQL", "jQuery", "DataTables", "Bootstrap", "HTML", "CSS", "JavaScript", "REST API", "React Native"],
            role: "Fullstack Developer",
            images: [
                "img/projects/pro8.jpg",
                "img/projects/pro8_1.png",
                "img/projects/pro8_2.png",
                "img/projects/pro8_3.png"
            ]
        }
    };


    // ==========================================
    // 2. ELEMEN MODAL
    // ==========================================

    const imageModalElement = document.getElementById("imageModal");
    const projectModalElement = document.getElementById("projectDetailModal");

    const imageModal = imageModalElement && window.bootstrap
        ? bootstrap.Modal.getOrCreateInstance(imageModalElement)
        : null;

    const projectModal = projectModalElement && window.bootstrap
        ? bootstrap.Modal.getOrCreateInstance(projectModalElement)
        : null;

    // ==========================================
    // FIX: IMAGE MODAL DI ATAS PROJECT MODAL
    // ==========================================

    if (imageModalElement) {

        imageModalElement.addEventListener("show.bs.modal", function () {
            this.style.zIndex = "1070";
        });

        imageModalElement.addEventListener("shown.bs.modal", function () {

            // Ambil semua backdrop Bootstrap
            const backdrops = document.querySelectorAll(".modal-backdrop");

            // Backdrop terakhir adalah backdrop imageModal
            const lastBackdrop = backdrops[backdrops.length - 1];

            if (lastBackdrop) {
                lastBackdrop.style.zIndex = "1065";
            }

        });

        imageModalElement.addEventListener("hidden.bs.modal", function () {

            // Kembalikan z-index ke kondisi default
            this.style.removeProperty("z-index");

        });

    }


    // ==========================================
    // 3. PREVIEW GAMBAR / IMAGE ZOOM
    // ==========================================

    function openImagePreview(imageSrc, imageTitle) {
        const modalImage = document.getElementById("modalImage");
        const modalTitle = document.getElementById("imageModalLabel");

        if (!modalImage || !imageModal) return;

        modalImage.src = imageSrc;
        modalImage.alt = imageTitle || "Project image";

        if (modalTitle) {
            modalTitle.textContent = imageTitle || "Image Preview";
        }

        imageModal.show();
    }

    // Event delegation:
    // Mendukung foto profil, foto project, dan semua foto galeri.

    document.addEventListener("click", function (event) {

        const galleryImage = event.target.closest("[data-gallery-image]");

        if (galleryImage) {
            openImagePreview(
                galleryImage.dataset.galleryImage,
                galleryImage.dataset.galleryTitle
            );
            return;
        }

        const previewButton = event.target.closest(".image-preview-btn");

        if (previewButton) {
            const image = previewButton.dataset.image ||
                previewButton.querySelector("img")?.src;

            const title = previewButton.dataset.title ||
                previewButton.querySelector("img")?.alt ||
                "Image Preview";

            if (image) {
                openImagePreview(image, title);
            }
        }
    });


    // ==========================================
    // 4. MEMBUAT GALERI PROJECT
    // ==========================================

    function renderProjectGallery(images, projectTitle) {

        const gallery = document.getElementById("projectGallery");

        if (!gallery) return;

        gallery.innerHTML = "";

        if (!images || images.length === 0) {
            gallery.innerHTML = `
                <p class="text-muted text-center">
                    Belum ada foto project.
                </p>
            `;
            return;
        }

        // Carousel indicators

        const indicators = images.length > 1
            ? images.map((image, index) => `
                <button
                    type="button"
                    data-bs-target="#projectGalleryCarousel"
                    data-bs-slide-to="${index}"
                    class="${index === 0 ? "active" : ""}"
                    aria-current="${index === 0 ? "true" : "false"}"
                    aria-label="Foto ${index + 1}">
                </button>
            `).join("")
            : "";

        // Carousel slides

        const slides = images.map((image, index) => `
            <div class="carousel-item ${index === 0 ? "active" : ""}">
                <img
                    src="${image}"
                    class="d-block w-100 project-gallery-image"
                    alt="${projectTitle} - Foto ${index + 1}"
                    data-gallery-image="${image}"
                    data-gallery-title="${projectTitle} - Foto ${index + 1}"
                    loading="${index === 0 ? "eager" : "lazy"}">
            </div>
        `).join("");

        // Thumbnail images

        const thumbnails = images.length > 1
            ? `
                <div class="project-thumbnails">
                    ${images.map((image, index) => `
                        <button
                            type="button"
                            class="project-thumbnail ${index === 0 ? "active" : ""}"
                            data-bs-target="#projectGalleryCarousel"
                            data-bs-slide-to="${index}"
                            aria-label="Pilih foto ${index + 1}">

                            <img
                                src="${image}"
                                alt="Thumbnail ${index + 1}"
                                loading="lazy">
                        </button>
                    `).join("")}
                </div>
            `
            : "";

        gallery.innerHTML = `
            <div
                id="projectGalleryCarousel"
                class="carousel slide"
                data-bs-interval="false">

                <div class="carousel-indicators">
                    ${indicators}
                </div>

                <div class="carousel-inner">
                    ${slides}
                </div>

                ${images.length > 1 ? `
                    <button
                        class="carousel-control-prev"
                        type="button"
                        data-bs-target="#projectGalleryCarousel"
                        data-bs-slide="prev"
                        aria-label="Foto sebelumnya">

                        <span class="carousel-control-prev-icon"></span>
                    </button>

                    <button
                        class="carousel-control-next"
                        type="button"
                        data-bs-target="#projectGalleryCarousel"
                        data-bs-slide="next"
                        aria-label="Foto berikutnya">

                        <span class="carousel-control-next-icon"></span>
                    </button>
                ` : ""}
            </div>

            ${thumbnails}

            <p class="text-center text-muted small mt-3 mb-0">
                ${images.length} foto project
                ${images.length > 1 ? "•" : ""}
            </p>
        `;

        // Update thumbnail aktif saat slide berubah

        const carouselElement = document.getElementById(
            "projectGalleryCarousel"
        );

        if (carouselElement) {
            carouselElement.addEventListener("slid.bs.carousel", function (event) {

                const activeIndex = event.to;

                const thumbnailButtons = gallery.querySelectorAll(
                    ".project-thumbnail"
                );

                thumbnailButtons.forEach((thumbnail, index) => {
                    thumbnail.classList.toggle(
                        "active",
                        index === activeIndex
                    );
                });
            });
        }
    }


    // ==========================================
    // 5. DETAIL PROJECT MODAL
    // ==========================================

    document.querySelectorAll("[data-project]").forEach(button => {

        button.addEventListener("click", function () {

            const projectId = this.dataset.project;
            const project = projectDetails[projectId];

            if (!project) {
                console.warn("Project tidak ditemukan:", projectId);
                return;
            }

            const titleElement = document.getElementById(
                "projectDetailTitle"
            );

            const descriptionElement = document.getElementById(
                "projectDetailDescription"
            );

            const technologiesElement = document.getElementById(
                "projectDetailTechnologies"
            );

            const roleElement = document.getElementById(
                "projectDetailRole"
            );

            // Judul project

            if (titleElement) {
                titleElement.textContent = project.title;
            }

            // Deskripsi project

            if (descriptionElement) {
                descriptionElement.textContent = project.description;
            }

            // Teknologi yang digunakan

            if (technologiesElement) {
                technologiesElement.innerHTML = project.technologies
                    .map(technology => `
                        <span class="badge project-tech-badge">
                            ${technology}
                        </span>
                    `)
                    .join("");
            }

            // Role / posisi

            if (roleElement) {
                roleElement.textContent = project.role;
            }

            // Tampilkan galeri foto

            renderProjectGallery(project.images, project.title);

        });

    });


    // ==========================================
    // 6. SCROLL REVEAL ANIMATION
    // ==========================================

    const revealElements = document.querySelectorAll(`
        .section-heading,
        .about-card,
        .project-card,
        .skill-card,
        .timeline-item,
        .contact-box
    `);

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    }


    // ==========================================
    // 7. NAVBAR ACTIVE LINK
    // ==========================================

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop - 180 &&
                window.scrollY < sectionTop + sectionHeight - 180
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();


    // ==========================================
    // 8. MOBILE NAVBAR AUTO CLOSE
    // ==========================================

    const navbarCollapseElement = document.getElementById(
        "navbarNav"
    );

    if (navbarCollapseElement && window.bootstrap) {

        const navbarCollapse = bootstrap.Collapse.getOrCreateInstance(
            navbarCollapseElement,
            {
                toggle: false
            }
        );

        navLinks.forEach(link => {

            link.addEventListener("click", function () {

                if (
                    navbarCollapseElement.classList.contains("show")
                ) {
                    navbarCollapse.hide();
                }

            });

        });

    }


    // ==========================================
    // 9. UPDATE COPYRIGHT YEAR
    // ==========================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
