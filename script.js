
// arrow toggle
const toggles = document.querySelectorAll(".arrow-toggle");

toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-target");
        const panel = document.getElementById(targetId);
        if (!panel) return;

        const openedPanel = panel.classList.toggle("open");
        btn.classList.toggle("open", openedPanel);

    }
        
    );
}
    
);

// theme changes


    const logo = document.querySelector('.logo');
    const themes = ['default', 'pink', 'blue', 'magenta'];
    const STORAGE_KEY = 'theme';

    function toggleTheme(name) {
        ['pink', 'blue', 'magenta'].forEach (c => document.body.classList.remove(c));
        if(name!== 'default') document.body.classList.add(name);
        localStorage.setItem(STORAGE_KEY, name);
    }

    toggleTheme(localStorage.getItem(STORAGE_KEY) || 'default');

    logo.addEventListener('click', () => {
        const current = localStorage.getItem(STORAGE_KEY) || 'default';
        const i = themes.indexOf(current);
        const next = themes[(i + 1) % themes.length];
        toggleTheme(next);

    });

