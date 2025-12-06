async function loadLanguage(lang) {
    const res = await fetch(`translations/${lang}.json`);
    const dict = await res.json();

    document.querySelectorAll("[data-key]").forEach(el => {
        let key = el.getAttribute("data-key");
        if (dict[key]) {
            el.innerText = dict[key];
        }
    });
}

document.getElementById("languageSelect").addEventListener("change", function () {
    const lang = this.value;

    if (lang === "en") {
        location.reload(); // restore original English page
    } else {
        loadLanguage(lang);
    }
});

