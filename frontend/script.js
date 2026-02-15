let sessionId = 'user_' + Math.random().toString(36).substr(2, 9);

async function sendMessage() {
    const input = document.getElementById('userInput');
    const question = input.value.trim();
    
    if (!question) return;
    
    input.disabled = true;
    document.getElementById('sendBtn').disabled = true;
    document.getElementById('btnText').style.display = 'none';
    document.getElementById('btnLoader').style.display = 'inline';
    
    addMessage(question, 'user');
    input.value = '';
    
    try {
        const response = await fetch('http://localhost:5000/api/ask', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                question: question,
                session_id: sessionId
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            addMessage(data.answer, 'bot');
            updateStatus(`Response: ${data.response_time}s`);
        } else {
            addMessage('Sorry, error occurred.', 'bot');
        }
        
    } catch (error) {
        addMessage('Cannot connect to server. Is backend running?', 'bot');
    }
    
    input.disabled = false;
    document.getElementById('sendBtn').disabled = false;
    document.getElementById('btnText').style.display = 'inline';
    document.getElementById('btnLoader').style.display = 'none';
    input.focus();
}

function addMessage(text, sender) {
    const messagesDiv = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = `<p>${text}</p>`;
    
    messageDiv.appendChild(contentDiv);
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function updateStatus(text) {
    document.getElementById('status').textContent = text;
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

window.onload = async function() {
    try {
        const response = await fetch('http://localhost:5000/api/health');
        updateStatus('✅ Connected to LushBot');
    } catch (error) {
        updateStatus('⚠️ Backend offline');
    }
}
