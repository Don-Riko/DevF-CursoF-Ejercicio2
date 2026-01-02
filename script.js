// Optional global button handler (if an element with id "btnToggle" exists)
const btnToggle = document.getElementById('btnToggle');
let isClicked = false;
if (btnToggle) {
    btnToggle.addEventListener('click', function(e) {
        e.preventDefault();
        if (!isClicked) {
            btnToggle.textContent = 'You Clicked Me!';
            isClicked = true;
        } else {
            btnToggle.textContent = 'Click Me!';
            isClicked = false;
        }
    });
}

// Grid boxes: hover shows "Click Me!" and click toggles 2x2 expansion
const boxes = document.querySelectorAll('.rainbowBox');
let expandedBox = null;

boxes.forEach(box => {
    // store original text
    const orig = box.textContent.trim();
    box.dataset.orig = orig;

    box.addEventListener('mouseenter', () => {
        if (box !== expandedBox) box.textContent = 'Click Me!';
    });

    box.addEventListener('mouseleave', () => {
        if (box !== expandedBox) box.textContent = box.dataset.orig;
        else box.textContent = 'you clicked me!';
    });

    box.addEventListener('click', () => {
        // collapse previously expanded box (if any and different)
        if (expandedBox && expandedBox !== box) {
            expandedBox.classList.remove('expanded');
            expandedBox.textContent = expandedBox.dataset.orig;
            expandedBox = null;
        }

        if (box.classList.contains('expanded')) {
            box.classList.remove('expanded');
            box.textContent = box.dataset.orig;
            expandedBox = null;
        } else {
            box.classList.add('expanded');
            // show expanded message and keep it even after mouseleave
            box.textContent = 'You clicked me!';
            expandedBox = box;
        }
    });
});