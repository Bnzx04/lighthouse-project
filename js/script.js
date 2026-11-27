
function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(pageId);

    selectedPage.classList.remove("hidden");

    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(function(item) {

        item.classList.remove("active");

        if (item.textContent.trim().toLowerCase() === pageId) {
            item.classList.add("active");
        }

    });

    window.scrollTo(0, 0);

}
