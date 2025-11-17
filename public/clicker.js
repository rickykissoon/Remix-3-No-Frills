document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('clicker');
    const out = document.getElementById('output');

    if (!btn || !out) return;

    let count = 0;
    btn.addEventListener('click', () => {
        count++;
        out.textContent = `Clicked ${count} times`;
    });
});