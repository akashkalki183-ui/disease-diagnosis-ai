// ========================================
// DIAGNOSEAI - SYMPTOM CHECKER
// ========================================

let symptoms = [];
let selectedSymptoms = [];

// Get HTML elements
const symptomsGrid = document.getElementById("symptomsGrid");
const selectedSymptomsBox = document.getElementById("selectedSymptoms");
const selectedCount = document.getElementById("selectedCount");
const symptomSearch = document.getElementById("symptomSearch");

// ========================================
// FORMAT SYMPTOM FOR DISPLAY
// ========================================

function formatSymptom(symptom) {

    return symptom
        .replace(/_/g, " ")
        .replace(/\b\w/g, letter => letter.toUpperCase());
}

// ========================================
// LOAD SYMPTOMS FROM BACKEND
// ========================================

async function loadSymptoms() {

    try {

        const response = await fetch(
           "https://disease-diagnosis-ai-23se.onrender.com/symptoms"
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error("Could not load symptoms");
        }

        symptoms = data.symptoms;

        renderSymptoms();
        updateSelectedSymptoms();

        console.log("Symptoms loaded from backend:", symptoms);

    } catch (error) {

        console.error("Symptom loading error:", error);

        alert(
            "Could not load symptoms from the backend.\n" +
            "Please make sure Flask is running."
        );
    }
}

// ========================================
// RENDER SYMPTOMS
// ========================================

function renderSymptoms(list = symptoms) {

    if (!symptomsGrid) return;

    symptomsGrid.innerHTML = "";

    list.forEach(symptom => {

        const button = document.createElement("button");

        button.className = "symptom-option";
        button.type = "button";

        // Show nice name on frontend
        button.textContent = formatSymptom(symptom);

        if (selectedSymptoms.includes(symptom)) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {
            toggleSymptom(symptom);
        });

        symptomsGrid.appendChild(button);
    });
}

// ========================================
// SELECT / DESELECT SYMPTOM
// ========================================

function toggleSymptom(symptom) {

    if (selectedSymptoms.includes(symptom)) {

        selectedSymptoms = selectedSymptoms.filter(
            item => item !== symptom
        );

    } else {

        selectedSymptoms.push(symptom);
    }

    updateSelectedSymptoms();
    renderSymptoms(getFilteredSymptoms());
}

// ========================================
// UPDATE SELECTED SYMPTOMS
// ========================================

function updateSelectedSymptoms() {

    if (selectedCount) {

        selectedCount.textContent =
            `${selectedSymptoms.length} selected`;
    }

    if (!selectedSymptomsBox) return;

    selectedSymptomsBox.innerHTML = "";

    if (selectedSymptoms.length === 0) {

        const emptyMessage = document.createElement("span");

        emptyMessage.className = "empty-selection";

        emptyMessage.textContent =
            "Your selected symptoms will appear here";

        selectedSymptomsBox.appendChild(emptyMessage);

        return;
    }

    selectedSymptoms.forEach(symptom => {

        const tag = document.createElement("span");

        tag.className = "symptom-tag";

        tag.textContent = formatSymptom(symptom);

        selectedSymptomsBox.appendChild(tag);
    });
}

// ========================================
// SEARCH SYMPTOMS
// ========================================

function getFilteredSymptoms() {

    if (!symptomSearch) {
        return symptoms;
    }

    const searchText =
        symptomSearch.value.toLowerCase().trim();

    if (!searchText) {
        return symptoms;
    }

    return symptoms.filter(symptom =>
        formatSymptom(symptom)
            .toLowerCase()
            .includes(searchText)
    );
}

if (symptomSearch) {

    symptomSearch.addEventListener("input", () => {

        renderSymptoms(getFilteredSymptoms());

    });
}

// ========================================
// INITIAL LOAD
// ========================================

loadSymptoms();

// ========================================
// ANALYZE SYMPTOMS
// ========================================

async function analyzeSymptoms() {

    if (selectedSymptoms.length === 0) {

        alert("Please select at least one symptom.");

        return;
    }

    const resultCard =
        document.getElementById("resultCard");

    const emptyResult =
        document.getElementById("emptyResult");

    const predictionResult =
        document.getElementById("predictionResult");

    try {

        const response = await fetch(
            "https://disease-diagnosis-ai-23se.onrender.com/predict",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    symptoms: selectedSymptoms
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.error || "Prediction failed"
            );
        }

        if (emptyResult) {
            emptyResult.style.display = "none";
        }

        if (resultCard) {
            resultCard.classList.remove("hidden");
        }

        if (predictionResult) {
            predictionResult.textContent =
                formatSymptom(data.predicted_disease);
        }

        console.log("Selected symptoms:", selectedSymptoms);
        console.log("Prediction:", data.predicted_disease);

    } catch (error) {

        console.error("Prediction error:", error);

        alert(
            "Could not connect to the disease diagnosis server.\n" +
            "Please make sure the Flask backend is running."
        );
    }
}

// ========================================
// CLEAR ALL SELECTED SYMPTOMS
// ========================================

function clearSymptoms() {

    // Remove all selected symptoms
    selectedSymptoms = [];

    // Clear search box
    if (symptomSearch) {
        symptomSearch.value = "";
    }

    // Update selected symptoms area
    updateSelectedSymptoms();

    // Show all symptoms again
    renderSymptoms();

    // Hide result card
    const resultCard = document.getElementById("resultCard");
    if (resultCard) {
        resultCard.classList.add("hidden");
    }

    // Show empty result message
    const emptyResult = document.getElementById("emptyResult");
    if (emptyResult) {
        emptyResult.style.display = "block";
    }

    // Clear prediction text
    const predictionResult =
        document.getElementById("predictionResult");

    if (predictionResult) {
        predictionResult.textContent = "";
    }
}