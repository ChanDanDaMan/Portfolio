// Portfolio Interactive JavaScript ("The Jazz")
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Persistent Dark Mode Toggle
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("portfolioTheme");
    
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        if (themeToggle) themeToggle.textContent = "☀️ Light Mode";
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            localStorage.setItem("portfolioTheme", isDark ? "dark" : "light");
            themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
        });
    }

    // 2. Interactive Slideshow / Carousel (Homepage)
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        if (slides.length === 0) return;
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides.forEach(s => s.classList.remove("active-slide"));
        dots.forEach(d => d.classList.remove("active-dot"));

        slides[currentSlide].classList.add("active-slide");
        if (dots[currentSlide]) dots[currentSlide].classList.add("active-dot");
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    if (slides.length > 0) {
        if (nextBtn) nextBtn.addEventListener("click", () => {
            nextSlide();
            resetTimer();
        });
        if (prevBtn) prevBtn.addEventListener("click", () => {
            prevSlide();
            resetTimer();
        });
        dots.forEach((dot, idx) => {
            dot.addEventListener("click", () => {
                showSlide(idx);
                resetTimer();
            });
        });

        function startTimer() {
            slideInterval = setInterval(nextSlide, 5000);
        }
        function resetTimer() {
            clearInterval(slideInterval);
            startTimer();
        }
        startTimer();
    }

    // 3. Interactive Skills Category Filter (Resume Page)
    const filterBtns = document.querySelectorAll(".filter-btn");
    const skillItems = document.querySelectorAll(".skills-list li");

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                const category = btn.getAttribute("data-filter");

                skillItems.forEach(item => {
                    if (category === "all" || item.getAttribute("data-category") === category) {
                        item.style.display = "inline-block";
                    } else {
                        item.style.display = "none";
                    }
                });
            });
        });
    }

    // 4. Interactive Lightbox Modal (Interests Page)
    const interestCards = document.querySelectorAll(".interest-item");
    const lightbox = document.getElementById("interestLightbox");
    const lbTitle = document.getElementById("lbTitle");
    const lbDesc = document.getElementById("lbDesc");
    const lbClose = document.getElementById("lbClose");

    if (interestCards.length > 0 && lightbox) {
        interestCards.forEach(card => {
            card.addEventListener("click", () => {
                const title = card.getAttribute("data-title");
                const details = card.getAttribute("data-details");
                lbTitle.textContent = title;
                lbDesc.textContent = details;
                lightbox.classList.add("open");
            });
        });

        lbClose.addEventListener("click", () => {
            lightbox.classList.remove("open");
        });

        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove("open");
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && lightbox.classList.contains("open")) {
                lightbox.classList.remove("open");
            }
        });
    }

    // 5. Interactive Donation Form (Donate Page)
    const donationForm = document.getElementById("donationForm");
    const dateInput = document.getElementById("donationDate");
    const priceInput = document.getElementById("price");
    const presetBtns = document.querySelectorAll(".preset-btn");
    const ccInput = document.getElementById("ccNumber");
    const confirmationBanner = document.getElementById("confirmationBanner");

    // Auto-fill today's date
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.value = today;
    }

    // Preset donation amount buttons
    if (presetBtns.length > 0 && priceInput) {
        presetBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                presetBtns.forEach(b => b.classList.remove("selected"));
                btn.classList.add("selected");
                priceInput.value = btn.getAttribute("data-amount");
            });
        });
    }

    // Auto-format Credit Card number with spaces every 4 digits
    if (ccInput) {
        ccInput.addEventListener("input", (e) => {
            let value = e.target.value.replace(/\D/g, "");
            value = value.substring(0, 16);
            const formatted = value.match(/.{1,4}/g)?.join(" ") || "";
            e.target.value = formatted;
        });
    }

    // Form submission handler with live receipt summary
    if (donationForm) {
        donationForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = document.querySelector('input[name="title"]:checked')?.value || "";
            const firstName = document.getElementById("firstName").value.trim();
            const lastName = document.getElementById("lastName").value.trim();
            const price = parseFloat(priceInput.value).toFixed(2);
            const email = document.getElementById("email").value.trim();

            confirmationBanner.innerHTML = `
                <strong>✅ Thank you, ${title} ${firstName} ${lastName}!</strong><br>
                Your contribution of <strong>$${price} USD</strong> has been recorded. A confirmation receipt has been sent to <em>${email}</em>.
            `;
            confirmationBanner.style.display = "block";
            confirmationBanner.scrollIntoView({ behavior: "smooth" });
        });
    }
});
