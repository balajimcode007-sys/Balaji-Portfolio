
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Automatic footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Back to top
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.style.display =
        window.scrollY > 400 ? "block" : "none";
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Active navigation
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            links.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, {
    rootMargin: "-20% 0px -60% 0px"
});

sections.forEach(section => observer.observe(section));
// Copy Email
const copyEmail = document.getElementById("copyEmail");

if (copyEmail) {
    copyEmail.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText("your@email.com");
            copyEmail.textContent = "Copied!";

            setTimeout(() => {
                copyEmail.textContent = "Copy";
            }, 2000);
        } catch {
            copyEmail.textContent = "Copy failed";
        }
    });
}

// Contact Form Submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const status = document.getElementById("formStatus");
        const button = contactForm.querySelector(".send-message");

        button.disabled = true;
        button.textContent = "Sending...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                status.textContent = "Message sent successfully!";
                status.style.color = "green";
                contactForm.reset();
            } else {
                throw new Error("Submission failed");
            }

        } catch {
            status.textContent = "Unable to send. Please try again.";
            status.style.color = "red";
        }

        button.disabled = false;
        button.textContent = "Send Message →";
    });
}
