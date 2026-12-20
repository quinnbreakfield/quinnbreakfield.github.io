// Debug outlines (press E). Only active when running locally,
// so visitors to the live site can't toggle it by accident.
const isLocal = location.protocol === 'file:'
    || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

if (isLocal) {
    document.addEventListener('keydown', (e) => {
        if (e.code !== 'KeyE' || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target.closest('input, textarea, [contenteditable]')) return;
        document.documentElement.classList.toggle('debug');
    });
}
