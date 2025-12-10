const input = document.getElementById("email");
const hint = document.getElementById("hint");
const btn  = document.getElementById("send");

function validateEmail(email) {
    email = email.trim();

    if (email.includes(" ")) return false;
    if (!email.includes("@")) return false;

    const [local, domain] = email.split("@");

    if (!local || !domain) return false;
    if (local.startsWith(".") || local.endsWith(".")) return false;

    if (!/^[A-Za-z0-9._%+\-]+$/.test(local)) return false;

    if (!domain.includes(".")) return false;

    const parts = domain.split(".");
    if (parts.some(p => p.length === 0)) return false;

    if (parts[parts.length - 1].length < 2) return false;

    return true;
}

input.addEventListener("input", () => {
    const email = input.value.trim();
    const ok = validateEmail(email);

    if (ok) {
        input.className = "ok";
        hint.className = "ok";
        hint.textContent = "Ок";
        btn.disabled = false;
    } else {
        input.className = "error";
        hint.className = "error";
        hint.textContent = "Некорректный e-mail";
        btn.disabled = true;
    }
});

btn.addEventListener("click", () => {
    alert(input.value.trim());
});
