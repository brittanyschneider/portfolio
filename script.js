const pages = [];

let currentPageIndex = 0;


/* ---------- INITIALIZE ---------- */

document.addEventListener("DOMContentLoaded", initialize);


function initialize() {

    buildTableOfContents();

    paginate();

initializeNavigation();

    showPage(
    getSavedPage()
);

}

function saveCurrentPage() {

    sessionStorage.setItem(
        "book-current-page",
        currentPageIndex
    );

}

function getSavedPage() {

    const saved =
        parseInt(
            sessionStorage.getItem(
                "book-current-page"
            ),
            10
        );

    return Number.isNaN(saved)
        ? 0
        : saved;

}


/* ---------- TOC ---------- */

function buildTableOfContents() {

    const chapters =
        document.querySelectorAll(".chapter");

    const toc =
        document.getElementById("toc-list");

    toc.innerHTML = "";

    chapters.forEach((chapter, index) => {

        const heading =
            chapter.querySelector("h1");

        const item =
            document.createElement("li");

        item.textContent =
            heading
                ? heading.textContent
                : `Chapter ${index + 1}`;

        toc.appendChild(item);

    });

}


/* ---------- PAGINATION ---------- */

function paginate() {

    const chapters =
        document.querySelectorAll(".chapter");

    const container =
        document.getElementById("page-container");

    container.innerHTML = "";

    pages.length = 0;

    chapters.forEach(chapter => {

        const page =
            createPage();

        const content =
            chapter.cloneNode(true);

        page
            .querySelector(".page-content")
            .appendChild(content);

        container.appendChild(page);

        pages.push(page);

    });

    updatePageNumbers();

}


/* ---------- PAGE CREATION ---------- */

function createPage() {

    const page =
        document.createElement("section");

    page.className = "page";

    page.innerHTML = `
        <div class="page-content"></div>
        <footer class="page-footer"></footer>
    `;

    return page;

}


/* ---------- PAGE NUMBERS ---------- */

function updatePageNumbers() {

    pages.forEach((page, index) => {

        const footer =
            page.querySelector(".page-footer");

        footer.textContent =
            `Page ${index + 1}`;

    });

}


/* ---------- VIEWER ---------- */

function showPage(index) {

    if (index < 0) return;
    if (index >= pages.length) return;

    currentPageIndex = index;

    pages.forEach(page => {
        page.style.display = "none";
    });

    pages[index].style.display = "block";

    updatePageIndicator();

    saveCurrentPage();

}


function updatePageIndicator() {

    document.getElementById(
        "page-indicator"
    ).textContent =
        `${currentPageIndex + 1} / ${pages.length}`;

}


/* ---------- NAVIGATION ---------- */

function initializeNavigation() {

    document
        .getElementById("previous-page")
        .addEventListener(
            "click",
            previousPage
        );

    document
        .getElementById("next-page")
        .addEventListener(
            "click",
            nextPage
        );

    document.addEventListener(
        "keydown",
        keyboardNavigation
    );

}


function previousPage() {

    showPage(
        currentPageIndex - 1
    );

}


function nextPage() {

    showPage(
        currentPageIndex + 1
    );

}


function keyboardNavigation(event) {

    switch(event.key) {

        case "ArrowLeft":
            previousPage();
            break;

        case "ArrowRight":
            nextPage();
            break;

    }

}