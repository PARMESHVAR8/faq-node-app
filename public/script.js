// Toggle add form
function toggleForm() {
    const form = document.getElementById("faqForm");
    form.style.display = form.style.display === "none" ? "block" : "none";
}

// Add FAQ
async function addFAQ() {
    const question = document.getElementById("question").value;
    const answer = document.getElementById("answer").value;

    if (!question || !answer) {
        alert("Fill all fields");
        return;
    }

    await fetch("/api/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, answer })
    });

    document.getElementById("question").value = "";
    document.getElementById("answer").value = "";

    alert("FAQ Added");
    loadFAQsForDashboard();
}

// Load FAQs on dashboard
async function loadFAQsForDashboard() {
    const res = await fetch("/api/faqs");
    const faqs = await res.json();

    const list = document.getElementById("faqList");
    list.innerHTML = "";

    faqs.forEach((faq, index) => {
        const div = document.createElement("div");
        div.className = "faq-item";

        div.innerHTML = `
            <div class="faq-question">
                ${index + 1}. ${faq.question}
            </div>
            <div class="faq-answer" style="max-height:unset; padding-bottom:15px;">
                ${faq.answer}
            </div>
        `;

        list.appendChild(div);
    });
}

// Public FAQ page loader (already used)
async function loadFAQs() {
    const res = await fetch("/api/faqs");
    const faqs = await res.json();

    const list = document.getElementById("faqList");

    faqs.forEach(faq => {
        const div = document.createElement("div");
        div.className = "faq-item";

        div.innerHTML = `
            <div class="faq-question">
                ${faq.question}
                <span>⌄</span>
            </div>
            <div class="faq-answer">
                <p>${faq.answer}</p>
            </div>
        `;

        div.querySelector(".faq-question").onclick = () => {
            div.classList.toggle("active");
        };

        list.appendChild(div);
    });
}
