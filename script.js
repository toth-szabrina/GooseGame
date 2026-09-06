function showPage(pageId) {
    // Minden oldal elrejtése
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    // Kiválasztott oldal megjelenítése
    document.getElementById(pageId).classList.add("active");
}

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

const buttonArchetype = document.getElementById("ButtonA");

const archetypeSelection1 = document.getElementById("archetype1");
const archetypeSelection2 = document.getElementById("archetype2");

const archetypeFieldset = document.getElementById("archetypeFieldset");

const skillsFieldset = document.querySelector(".skillsLock");
const combatSkillsFieldset = document.querySelector(".combatSkillsLock");

const characteristics = document.querySelector(".characteristicsLock");


buttonArchetype.addEventListener("click", (event) => {

    // Mivel a gomb form-on belül van,
    // megakadályozzuk a form elküldését
    event.preventDefault();


    // Kiválasztott archetype-ok
    const archetype1 = archetypeSelection1.value.toLowerCase();
    const archetype2 = archetypeSelection2.value.toLowerCase();


    // Ne lehessen ugyanazt kétszer választani
    if (archetype1 === archetype2) {
        alert("Choose two different archetypes.");
        return;
    }


    // 1. Archetype választás lezárása
    archetypeFieldset.disabled = true;


    // 2. Skills feloldása
    skillsFieldset.disabled = false;


    // 3. Combat feloldása
    combatSkillsFieldset.disabled = false;



    // 4. Minden archetype talent checkbox lezárása,
    // kivéve a két kiválasztott archetype-ot

    document.querySelectorAll("#archetypes table").forEach(table => {

        const tableArchetype = table.classList[0].toLowerCase();

        const isSelected =
            tableArchetype === archetype1 ||
            tableArchetype === archetype2;


        // A táblázat checkboxai
        const talentCheckboxes =
            table.querySelectorAll('input[type="checkbox"]');


        talentCheckboxes.forEach(checkbox => {
            checkbox.disabled = !isSelected;
        });


        // CSS-hez
        table.classList.toggle("lockedArchetype", !isSelected);

    });

});

const MAX_SKILL_LEVEL = 3;
const MAX_SKILL_XP = 12;

let remainingSkillXp = MAX_SKILL_XP;

const skillXPcounter = document.getElementById("skillXPcounter");

const skillCheckboxes = document.querySelectorAll(
    ".Skills input[type='checkbox'], .combat.skills input[type='checkbox']"
);


// 4-es és 5-ös skill rank lezárása
skillCheckboxes.forEach(checkbox => {

    if (Number(checkbox.value) > MAX_SKILL_LEVEL) {
        checkbox.disabled = true;
    }

});


function updateSkillXp() {

    let usedXp = 0;

    skillCheckboxes.forEach(checkbox => {

        if (checkbox.checked) {
            usedXp += Number(checkbox.value);
        }

    });

    remainingSkillXp = MAX_SKILL_XP - usedXp;

    skillXPcounter.textContent = remainingSkillXp;
}


skillCheckboxes.forEach(checkbox => {

    checkbox.addEventListener("change", () => {

        // Ha ezt választottuk ki
        if (checkbox.checked) {

            // Az adott skill többi rankját kikapcsoljuk
            const group = document.querySelectorAll(
                `input[type="checkbox"][name="${checkbox.name}"]`
            );

            group.forEach(other => {

                if (other !== checkbox) {
                    other.checked = false;
                }

            });
        }


        // XP újraszámítása
        updateSkillXp();


        // Nem költhet többet, mint amennyi XP-je van
        if (remainingSkillXp < 0) {

            checkbox.checked = false;

            updateSkillXp();

            alert("You don't have enough Skill XP.");
        }

    });

});


updateSkillXp();