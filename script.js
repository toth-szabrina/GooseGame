function showPage(pageId) {
    // Minden oldal elrejtése
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    // Kiválasztott oldal megjelenítése
    document.getElementById(pageId).classList.add("active");
}

let xpCount = 24;
let skillXpCount = 12;

const xpCounter = document.getElementById("counter");
xpCounter.innerHTML = xpCount;

const checkboxes = document.querySelectorAll('input[type="checkbox"]');

checkboxes.forEach(checkbox => {

    checkbox.addEventListener("change", () => {

        if (checkbox.checked) {

            // Megkeressük az azonos name-mel rendelkező checkboxokat
            const group = document.querySelectorAll(
                `input[type="checkbox"][name="${checkbox.name}"]`
            );

            // Csak az adott csoport többi elemét kapcsoljuk ki
            group.forEach(other => {
                if (other !== checkbox) {
                    other.checked = false;
                }
            });
        }

    });

});