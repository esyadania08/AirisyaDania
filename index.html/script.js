// Shared JavaScript file for all pages.
// Task 1 and Task 2 do not require extra interactions.
// Task 3 uses JavaScript for the individual demonstration.

document.addEventListener("DOMContentLoaded", function () {
    const applyButton = document.getElementById("applyChanges");

    // If this is not the responsive cards page, there is nothing else to run.
    if (!applyButton) {
        return;
    }

    const titleInput = document.getElementById("titleInput");
    const firstCardTitle = document.getElementById("firstCardTitle");
    const hoverColor = document.getElementById("hoverColor");
    const cards = document.querySelectorAll(".custom-card");
    const preview = document.getElementById("cardsPreview");
    const viewportStatus = document.getElementById("viewportStatus");
    const viewportButtons = document.querySelectorAll(".viewport-btn");

    // Demonstration: edit a card title and choose the hover background colour.
    applyButton.addEventListener("click", function () {
        const newTitle = titleInput.value.trim();

        if (newTitle.length > 0) {
            firstCardTitle.textContent = newTitle;
        }

        cards.forEach(function (card) {
            card.style.setProperty("--card-hover-color", hoverColor.value);
        });

        applyButton.textContent = "Changes applied â";
        window.setTimeout(function () {
            applyButton.textContent = "Apply changes â";
        }, 1600);
    });

    // Demonstration: preview the Bootstrap grid at desktop, tablet and mobile widths.
    // Bootstrap columns are col-12, col-md-6 and col-lg-4:
    // 1 card per row on mobile, 2 on tablet and 3 on desktop.
    viewportButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const width = button.dataset.width;

            preview.classList.remove(
                "preview-desktop",
                "preview-tablet",
                "preview-mobile"
            );

            if (width === "1200") {
                preview.classList.add("preview-desktop");
                viewportStatus.textContent =
                    "Desktop preview selected (1200px): 3 cards per row.";
            } else if (width === "768") {
                preview.classList.add("preview-tablet");
                viewportStatus.textContent =
                    "Tablet preview selected (768px): 2 cards per row.";
            } else {
                preview.classList.add("preview-mobile");
                viewportStatus.textContent =
                    "Mobile preview selected (375px): 1 card per row.";
            }
        });
    });
});