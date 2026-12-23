
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    const formData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    if (
        !formData.name ||
        !formData.email ||
        !formData.subject ||
        !formData.message
    ) {
        formStatus.textContent = "Please fill all fields.";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "";

    try {

        const response = await fetch("/api/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(formData)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Something went wrong.");
        }

        formStatus.textContent = "Message sent successfully!";
        formStatus.style.color = "#15803d";

        contactForm.reset();

    } catch (error) {

        formStatus.textContent =
            error.message || "Unable to send message. Please try again.";

        formStatus.style.color = "#dc2626";

    } finally {

        submitButton.disabled = false;

        submitButton.innerHTML =
            'Send Message <i data-lucide="send"></i>';

        if (window.lucide) {
            lucide.createIcons();
        }

    }

});
