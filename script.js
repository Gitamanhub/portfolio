// Contact Form Handling
// Demo: right now this will send data with fetch (you can connect to Formspree, Web3Forms, or your backend)

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    try {
      // Example: send to Formspree / your backend
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        alert(`✅ Thank you, ${name}! Your message has been received.`);
        form.reset();
      } else {
        alert("❌ Something went wrong. Please try again later.");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Network error. Please try again later.");
    }
  });
});
