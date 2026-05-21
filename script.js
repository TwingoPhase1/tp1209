document.addEventListener('DOMContentLoaded', function() {
    const textarea = document.getElementById('message');
    const counter = document.getElementById('char-counter');
    const maxLength = 500;

    if (textarea && counter) {
        textarea.addEventListener('input', function() {
            const remaining = maxLength - textarea.value.length;
            counter.textContent = `Nombre de caractères restants : ${remaining}`;
        });
    }
});
