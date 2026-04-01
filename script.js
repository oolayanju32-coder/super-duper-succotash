document.querySelectorAll('a').forEach(link =>{
    link.addEventListener('click', function(e) {
        e.preventDefault();

document.querySelector(this.getAttribute('href'))
            .scrollIntoView({
                behavior:
            'smooth'});
    });
});

const toggleButton =
document.getElementById('theme-toggle');
const body = document.body;

toggleButton.addEventListener('click', () => {
    body.classList.toggle('light-mode');

    //Optional: change button icon
    if(body.classList.contains('light-mode')) {
        toggleButton.textContent = '🌟';
    } else {
        toggleButton.textContent = '🌙';
    }
});