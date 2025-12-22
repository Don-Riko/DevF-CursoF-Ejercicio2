const btnToggle = document.getElementById('btnToggle');
let isClicked = false;

btnToggle.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (!isClicked) {
        btnToggle.textContent = 'Herencias CSS';
        isClicked = true;
    } else {
        btnToggle.textContent = 'Click Me!';
        isClicked = false;
    }
});