// ============================================
// KUHN COMPUTING - SHARED NAVIGATION
// ============================================

// Identify the course
const navigationScript = document.currentScript;

const course = navigationScript.dataset.course || "alevel";

const courseName = course === "gcse" ? "GCSE" : "A Level";
const courseLink = course === "gcse" ? "gcse.html" : "alevel.html";


// ============================================
// Navigation button styling
// ============================================

const navigationStyle = document.createElement("style");

navigationStyle.textContent = `

.kc-navigation {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 9px;
    flex-wrap: wrap;
    margin-left: auto;
}

.kc-navigation a,
.kc-navigation button {
    display: inline-flex;
    align-items: center;
    justify-content: center;

    background: #15263c;
    color: #eff6ff;

    border: 1px solid #334964;
    border-radius: 9px;

    padding: 8px 12px;
    min-height: 38px;

    font-family: system-ui, sans-serif;
    font-size: 14px;
    font-weight: 600;

    text-decoration: none;
    cursor: pointer;

    transition: all 0.2s ease;
}

.kc-navigation a:hover,
.kc-navigation button:hover {
    border-color: #63efcf;
    color: #63efcf;
    transform: translateY(-2px);
}

.kc-navigation button[hidden] {
    display: none;
}

@media (max-width: 600px) {
    .kc-navigation {
        gap: 6px;
    }

    .kc-navigation a,
    .kc-navigation button {
        font-size: 12px;
        padding: 7px 9px;
    }
}

`;

document.head.appendChild(navigationStyle);


// ============================================
// Create the navigation buttons
// ============================================

const navigationBar = document.createElement("div");

navigationBar.className = "kc-navigation";

navigationBar.innerHTML = `

    <a href="index.html">
        ⌂ Home
    </a>

    <a href="${courseLink}">
        ← ${courseName}
    </a>

    <button id="kc-fullscreen" type="button">
        ⛶ Full screen
    </button>

`;


// ============================================
// Insert navigation into the lesson header
// ============================================

const lessonHeader = document.querySelector("header");

if (lessonHeader) {
    lessonHeader.appendChild(navigationBar);
} else {
    document.body.prepend(navigationBar);
}


// ============================================
// Full screen functionality
// ============================================

const fullscreenButton =
    document.getElementById("kc-fullscreen");

fullscreenButton.onclick = async function () {

    try {

        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }

    } catch (error) {
        console.error("Full screen unavailable", error);
    }

};


// Update button text when entering or exiting
// full screen, including when pressing Escape.

document.addEventListener("fullscreenchange", function () {

    if (document.fullscreenElement) {
        fullscreenButton.textContent = "⛶ Exit full screen";
    } else {
        fullscreenButton.textContent = "⛶ Full screen";
    }

});


// Hide the button if full screen is unavailable.

fullscreenButton.hidden = !document.fullscreenEnabled;
