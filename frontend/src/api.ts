export interface Source {
    content: string;
    score: number;
}

export interface ChatResponse {
    answer: string;
    sources: Source[];
    session_id: string;
    response_time: number;
}

const API_URL = 'http://localhost:8000';

export async function sendMessage(question: string, sessionId?: string): Promise<ChatResponse> {
    const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            question,
            session_id: sessionId,
        }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(errorData.detail || 'Network response was not ok');
    }

    return response.json();
}
