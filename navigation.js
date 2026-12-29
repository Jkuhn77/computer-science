;(() => {
if (document.querySelector(".kc-navigation")) return;
// ============================================
// KUHN COMPUTING - SHARED NAVIGATION
// ============================================

// Identify the course
const navigationScript = document.currentScript;

const course = navigationScript.dataset.course || document.documentElement.dataset.noteCourse || "alevel";

const courseName = course === "gcse" ? "GCSE" : course === "ks3" ? "KS3" : "A Level";
const courseLink = course === "gcse" ? "gcse.html" : course === "ks3" ? "ks3.html" : "alevel.html";


// ============================================
// Navigation button styling
// ============================================

const navigationStyle = document.createElement("style");

navigationStyle.textContent = `

header.kc-header {display:flex;align-items:center;flex-wrap:wrap;gap:8px}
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
    box-sizing:border-box; line-height:1.2; letter-spacing:normal; white-space:nowrap; display: inline-flex;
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
    lessonHeader.classList.add("kc-header");
    lessonHeader.appendChild(navigationBar);
} else {
    document.body.prepend(navigationBar);
}


// ============================================

navigationBar.setAttribute("role","navigation");
navigationBar.setAttribute("aria-label","Lesson navigation");
const button = document.getElementById("kc-fullscreen");
const root = document.documentElement;
const enter = root.requestFullscreen || root.webkitRequestFullscreen;
const leave = document.exitFullscreen || document.webkitExitFullscreen;
const active = () => document.fullscreenElement || document.webkitFullscreenElement;
button.hidden = !enter || !leave || (document.fullscreenEnabled ?? document.webkitFullscreenEnabled) === false;
function sync() {
    button.textContent = active() ? "⛶ Exit full screen" : "⛶ Full screen";
    window.Reveal?.layout?.();
}
button.onclick = async () => {
    try {
        if (active()) await leave.call(document);
        else await enter.call(root);
        sync();
    } catch (error) {
        console.warn("Full screen unavailable", error);
    }
};
document.addEventListener("fullscreenchange", sync);
document.addEventListener("webkitfullscreenchange", sync);
sync();
})();
