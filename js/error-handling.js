document.addEventListener("DOMContentLoaded", () => {

  const filterButtons = document.querySelectorAll(".filter-btn");
  const squareCards = document.querySelectorAll(".squares .square");

  if (filterButtons.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const selectedCategory = button.getAttribute("data-category");

        squareCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          if (selectedCategory === "all" || cardCategory === selectedCategory) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const formStatus = document.getElementById("form-status");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const showError = (errorElement, inputElement, message) => {
      if (errorElement) errorElement.textContent = message;
      if (inputElement) inputElement.classList.add("input-error");
    };

    const clearError = (errorElement, inputElement) => {
      if (errorElement) errorElement.textContent = "";
      if (inputElement) inputElement.classList.remove("input-error");
    };

    if (nameInput) {
      nameInput.addEventListener("input", () => {
        if (nameInput.value.trim().length >= 2) clearError(nameError, nameInput);
      });
    }

    if (emailInput) {
      emailInput.addEventListener("input", () => {
        if (emailRegex.test(emailInput.value.trim())) clearError(emailError, emailInput);
      });
    }

    if (messageInput) {
      messageInput.addEventListener("input", () => {
        if (messageInput.value.trim().length >= 10) clearError(messageError, messageInput);
      });
    }

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      let isValid = true;

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const messageVal = messageInput ? messageInput.value.trim() : "";

      if (nameVal.length < 2) {
        showError(nameError, nameInput, "Please enter your name.");
        isValid = false;
      } else {
        clearError(nameError, nameInput);
      }

      if (!emailRegex.test(emailVal)) {
        showError(emailError, emailInput, "Please enter a valid email address.");
        isValid = false;
      } else {
        clearError(emailError, emailInput);
      }

      if (messageVal.length < 10) {
        showError(messageError, messageInput, "Message must be at least 10 characters long.");
        isValid = false;
      } else {
        clearError(messageError, messageInput);
      }

      if (isValid) {
        try {
          const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: nameVal, email: emailVal, message: messageVal })
          });

          const data = await response.json();

          if (response.ok) {
            formStatus.textContent = data.message;
            formStatus.className = "status-success";
            contactForm.reset();
          } else {
            formStatus.textContent = data.message || "Failed to submit.";
            formStatus.className = "status-error";
          }
        } catch (err) {
          console.error("Submission error:", err);
          formStatus.textContent = "Server error. Please try again later.";
          formStatus.className = "status-error";
        }
      }
    });
  }

}); 