const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchChatbotFaqs() {
  try {
    const response = await fetch(`${API_URL}/api/chatbot-faqs`);
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data.faqs) ? data.faqs : [];
  } catch {
    return [];
  }
}
