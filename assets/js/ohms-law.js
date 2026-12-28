
document.addEventListener("DOMContentLoaded", () => {

    const voltage = document.getElementById("voltage");
    const resistance = document.getElementById("resistance");

    const voltageValue = document.getElementById("voltageValue");
    const resistanceValue = document.getElementById("resistanceValue");

    const voltageReading = document.getElementById("voltageReading");
    const currentReading = document.getElementById("currentReading");
    const resistanceReading = document.getElementById("resistanceReading");

    const calculation = document.getElementById("calculation");

    const recordButton = document.getElementById("recordButton");
    const resetButton = document.getElementById("resetButton");

    const resultsBody = document.getElementById("resultsBody");

    const answer = document.getElementById("answer");
    const checkAnswer = document.getElementById("checkAnswer");
    const feedback = document.getElementById("feedback");

    let recordedResults = [];

    function calculateCurrent() {

        const V = Number(voltage.value);
        const R = Number(resistance.value);

        // Ohm's Law: I = V / R
        const I = V / R;

        voltageValue.textContent = V.toFixed(1);
        resistanceValue.textContent = R.toFixed(0);

        voltageReading.textContent = V.toFixed(2) + " V";
        currentReading.textContent = I.toFixed(3) + " A";
        resistanceReading.textContent = R.toFixed(0) + " Ω";

        calculation.textContent =
            `I = V / R = ${V} / ${R} = ${I.toFixed(3)} A`;

        return { V, R, I };
    }

    voltage.addEventListener("input", calculateCurrent);
    resistance.addEventListener("input", calculateCurrent);

    recordButton.addEventListener("click", () => {

        const result = calculateCurrent();

        recordedResults.push(result);

        renderResults();

    });

    function renderResults() {

        resultsBody.innerHTML = "";

        if (recordedResults.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 3;
            cell.textContent = "No readings recorded yet.";

            row.appendChild(cell);
            resultsBody.appendChild(row);

            return;
        }

        recordedResults.forEach(result => {

            const row = document.createElement("tr");

            const values = [
                result.V.toFixed(2),
                result.I.toFixed(3),
                result.R.toFixed(2)
            ];

            values.forEach(value => {

                const cell = document.createElement("td");
                cell.textContent = value;

                row.appendChild(cell);

            });

            resultsBody.appendChild(row);

        });

    }

    resetButton.addEventListener("click", () => {

        recordedResults = [];

        renderResults();

        answer.value = "";
        feedback.textContent = "";

        voltage.value = 2;
        resistance.value = 10;

        calculateCurrent();

    });

    checkAnswer.addEventListener("click", () => {

        const userAnswer = Number(answer.value);

        if (answer.value.trim() === "") {

            feedback.textContent = "Please enter an answer.";
            return;

        }

        if (Math.abs(userAnswer - 0.5) < 0.011) {

            feedback.textContent =
                "Correct! I = 10 / 20 = 0.5 A.";

        } else {

            feedback.textContent =
                "Not quite. Try calculating 10 divided by 20.";

        }

    });

    // Initialise the experiment
    calculateCurrent();
    renderResults();

});
