const root = document.querySelector(':root');

document.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyE' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest('input, textarea, [contenteditable]')) return;
    document.documentElement.classList.toggle('debug');
});
