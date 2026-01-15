// ================================
// AI Job Recommendation Frontend
// ================================

// 🔗 Backend API URL (Render)
const API_URL = "https://ai-job-recommendation-api.onrender.com/recommend";

// DOM Elements
const form = document.getElementById("jobForm");
const resultBox = document.getElementById("results");
const loadingText = document.getElementById("loading");

// -------------------------------
// Form Submit Handler
// -------------------------------
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    resultBox.innerHTML = "";
    loadingText.style.display = "block";

    // Read Inputs
    const skillsInput = document.getElementById("skills").value;
    const education = document.getElementById("education").value;
    const experience = document.getElementById("experience").value;
    const interest = document.getElementById("interest").value;

    // Validation
    if (!skillsInput.trim()) {
        loadingText.style.display = "none";
        resultBox.innerHTML = "<p class='error'>⚠️ Please enter at least one skill.</p>";
        return;
    }

    // Convert skills to array
    const skills = skillsInput.split(",").map(skill => skill.trim());

    // Prepare Payload
    const payload = {
        skills: skills,
        education: education || null,
        experience: experience || null,
        career_interest: interest || null
    };

    try {
        // Call Backend API
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error("Server error. Please try again.");
        }

        const data = await response.json();
        loadingText.style.display = "none";

        displayResults(data);

    } catch (error) {
        loadingText.style.display = "none";
        resultBox.innerHTML = `<p class="error">❌ ${error.message}</p>`;
    }
});

// -------------------------------
// Display Results
// -------------------------------
function displayResults(data) {
    if (!data.recommended_jobs || data.recommended_jobs.length === 0) {
        resultBox.innerHTML = `
            <p class="error">
                ❌ No matching jobs found.<br>
                Try adding more technical or soft skills.
            </p>`;
        return;
    }

    let html = `<h3>🎯 Recommended Job Roles</h3>`;

    data.recommended_jobs.forEach((job, index) => {
        html += `
            <div class="job-card">
                <h4>${index + 1}. ${job.job_role}</h4>
                <p><strong>Matched Skills:</strong> ${job.matched_skills.join(", ")}</p>
                <p><strong>Confidence Score:</strong> ${job.confidence_score}</p>
            </div>
        `;
    });

    if (data.skill_gap_suggestions && data.skill_gap_suggestions.length > 0) {
        html += `
            <div class="skill-gap">
                <h4>📚 Skill Gap Suggestions</h4>
                <ul>
                    ${data.skill_gap_suggestions.map(skill => `<li>${skill}</li>`).join("")}
                </ul>
            </div>
        `;
    }

    resultBox.innerHTML = html;
}


