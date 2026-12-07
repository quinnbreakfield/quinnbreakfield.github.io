// Debug outlines: press E to toggle (only loaded in development)
document.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyE' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest('input, textarea, [contenteditable]')) return;
    document.documentElement.classList.toggle('debug');
});
