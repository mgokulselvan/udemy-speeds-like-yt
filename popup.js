const forwardStepInput = document.getElementById("forwardStep");
const backwardStepInput = document.getElementById("backwardStep");
const holdSpeedInput = document.getElementById("holdSpeed");

const saveButton = document.getElementById("save");

async function loadSettings() {

    const {
        FORWARD_STEP = 0.3,
        BACKWARD_STEP = 0.3,
        HOLD_SPEED = 2
    } = await browser.storage.local.get();

    forwardStepInput.value = FORWARD_STEP;
    backwardStepInput.value = BACKWARD_STEP;
    holdSpeedInput.value = HOLD_SPEED;
}

saveButton.addEventListener("click", async () => {

    await browser.storage.local.set({

        FORWARD_STEP: Number(forwardStepInput.value),
        BACKWARD_STEP: Number(backwardStepInput.value),
        HOLD_SPEED: Number(holdSpeedInput.value)

    });

    window.close(); // Optional: closes popup after saving
});

loadSettings();
