document.addEventListener("DOMContentLoaded", () => {
    const ctaButton = document.getElementById("cta-button");
    const heroTitle = document.getElementById("hero-title");
    const modal = document.getElementById("register-modal");
    const closeBtn = document.querySelector(".close-btn");
    const abVariantInput = document.getElementById("ab-variant-input");
    const signupForm = document.getElementById("signup-form");
    const modalMainContent = document.getElementById("modal-main-content");

    // 1. Asignar o recuperar la variante del experimento (50/50 split)
    let userGroup = localStorage.getItem("ab_test_group");
    if (!userGroup) {
        userGroup = Math.random() < 0.5 ? "A" : "B";
        localStorage.setItem("ab_test_group", userGroup);
    }

    // 2. Modificar el DOM dinámicamente según el grupo asignado
    if (userGroup === "A") {
        ctaButton.classList.add("btn-control");
        ctaButton.innerText = "Register Now";
    } else {
        ctaButton.classList.add("btn-variant-b");
        ctaButton.innerText = "Join the Team - Limited Spots! ⚽";
        heroTitle.innerText = "Give Your Child Memories That Last a Lifetime!";
    }

    if (abVariantInput) {
        abVariantInput.value = userGroup;
    }

    console.log(`[Analytics Simulation] Page loaded under Variant: ${userGroup}`);

    // 3. UI Lógica: Abrir y cerrar el modal interactivo
    ctaButton.addEventListener("click", () => {
        console.log(`[Analytics Simulation] Click Goal Achieved for Variant: ${userGroup}`);
        modal.style.display = "flex";
    });

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    // 4. Capturar el envío del formulario sin PHP
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita que la página se recargue

        const parentName = document.getElementById("parent_name").value;
        const userEmail = document.getElementById("email").value;

        // Simulamos la estructura de datos que iría a la base de datos SQL o API
        console.log("%c[SQL Log] Ready to execute: INSERT INTO registrations (name, email, variant) VALUES...", "color: #00bcd4; font-weight: bold;");
        console.log(`[Analytics Simulation] Form Submitted. Lead captured via Variant ${userGroup}: ${userEmail}`);

        // Reemplazar dinámicamente el contenido del modal por un mensaje de éxito (Mejor UX)
        modalMainContent.innerHTML = `
            <span class="close-btn" onclick="document.getElementById('register-modal').style.display='none'">&times;</span>
            <div style="text-align: center; padding: 20px 0;">
                <h2 style="color: #28a745; margin-bottom: 15px;">Thank You, ${parentName}! 🎉</h2>
                <p style="color: #333; margin-bottom: 20px;">Your pre-registration has been successfully simulated and tracked via <strong>Variant ${userGroup}</strong>.</p>
                <div style="background: #e9ecef; padding: 15px; border-radius: 6px; font-family: monospace; text-align: left; font-size: 0.85rem;">
                    <strong>[Console Analytics Triggered]:</strong><br>
                    • Database Payload Ready (SQL)<br>
                    • Brevo API Contact Sync: 201 Created
                </div>
            </div>
        `;
    });
});