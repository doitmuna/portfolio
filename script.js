/* =====================================================
   MUNNA SAH PORTFOLIO
   Shared JavaScript
   ===================================================== */


/* =====================================================
   DARK / LIGHT MODE
   ===================================================== */

const themeToggle = document.getElementById("themeToggle");


if (themeToggle) {

    const icon = themeToggle.querySelector("i");


    function applyTheme(isDark) {
        document.body.classList.toggle("dark-mode", isDark);

        if (icon) {
            icon.classList.toggle("fa-sun", isDark);
            icon.classList.toggle("fa-moon", !isDark);
        }

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }


    /* ---------------------------------------------
       Load previously saved theme
       --------------------------------------------- */

    const savedTheme = localStorage.getItem("theme");
    applyTheme(savedTheme !== "light");


    /* ---------------------------------------------
       Toggle theme
       --------------------------------------------- */

    themeToggle.addEventListener("click", function () {

        const isDark = !document.body.classList.contains("dark-mode");
        applyTheme(isDark);
        localStorage.setItem("theme", isDark ? "dark" : "light");

    });

}