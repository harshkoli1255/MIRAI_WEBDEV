const userIn = document.querySelector(".userIn");
const btn = document.querySelector(".btn");
const container = document.querySelector(".container");
const chatBOTLOGO = document.querySelector(".chatBOTLOGO");

function scrollToBottom() {
    container.scrollTop = container.scrollHeight;
}

async function sendQuery(query) {
    const response = await fetch("/ask", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({userQuery: query})
    });
    const result = await response.text();
    return result;
}

function placeUserPrompt(res) {
    let userPromptContainer = document.createElement("div");
    let para = document.createElement("p");
    userPromptContainer.classList.add("userPrompt");
    para.innerText = res;
    userPromptContainer.appendChild(para); 
    container.appendChild(userPromptContainer);
    scrollToBottom();
    return userPromptContainer;
}

function placeAIResponse(res) {
    let aiResponseContainer = document.createElement("div");
    let para = document.createElement("p");
    aiResponseContainer.classList.add("aiResponse");
    para.innerText = res;
    aiResponseContainer.appendChild(para); 
    container.appendChild(aiResponseContainer);
    scrollToBottom();
}

btn.addEventListener("click", async () => {
    let q = userIn.value;
    let trimedQ = q.trim();
    if (trimedQ) {
        const currentPrompt = placeUserPrompt(trimedQ);
        chatBOTLOGO.style.display = "none";
        userIn.value = "";
        currentPrompt.classList.add("dotanimation");
        let aiResponse = await sendQuery(trimedQ);
        placeAIResponse(aiResponse);
        currentPrompt.classList.remove("dotanimation");
    }
})

userIn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        btn.click();
    }
})
