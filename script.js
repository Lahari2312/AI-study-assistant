// Display response in the output area
function displayResponse(text) {
    document.getElementById("response").innerHTML = marked.parse(text);
}
// Send request to backend
async function sendRequest(prompt) {
    const responseBox = document.getElementById("response");
    responseBox.innerText = "⏳ Thinking...";

    try {
        const response = await fetch("http://localhost:5000/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: prompt
            })
        });

        const data = await response.json();

        if (data.answer) {
            displayResponse(data.answer);
        } else {
            displayResponse("No response received.");
        }
    } catch (error) {
        displayResponse("❌ Error connecting to the server.");
        console.error(error);
    }
}

// Ask AI
function askAI() {
    const text = document.getElementById("userInput").value.trim();

    if (text === "") {
        alert("Please enter a question.");
        return;
    }

    sendRequest(text);
}

// Summarize
function summarize() {
    const text = document.getElementById("userInput").value.trim();

    if (text === "") {
        alert("Please enter some text.");
        return;
    }

    sendRequest("Summarize this in simple points:\n\n" + text);
}

// Generate Quiz
function generateQuiz() {
    const text = document.getElementById("userInput").value.trim();

    if (text === "") {
        alert("Please enter a topic.");
        return;
    }

    sendRequest(
        "Generate 5 multiple-choice quiz questions with answers on this topic:\n\n" +
        text
    );
}

// Explain Simply
function explainSimple() {
    const text = document.getElementById("userInput").value.trim();

    if (text === "") {
        alert("Please enter a topic.");
        return;
    }

    sendRequest(
        "Explain this in very simple words suitable for a beginner:\n\n" +
        text
    );
}

// Clear
function clearText() {
    document.getElementById("userInput").value = "";
    document.getElementById("response").innerText =
        "Your answer will appear here...";
}