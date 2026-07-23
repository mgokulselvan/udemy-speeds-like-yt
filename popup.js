const stepInput = document.getElementById("step");

// Load saved value
browser.storage.local.get("step").then(({ step }) => {
    if (step !== undefined) {
        stepInput.value = step;
    }
});

// Save whenever changed
stepInput.addEventListener("input", () => {
    browser.storage.local.set({
        step: Number(stepInput.value)
    });
});
