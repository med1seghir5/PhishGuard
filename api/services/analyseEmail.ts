import "dotenv/config";
import { groq } from "../configs/groq.js";

export async function analyzeMail(emailText: string) {
    const prompt = `
        You are a senior cybersecurity analyst specialized in email threat detection and phishing analysis with over 15 years of experience. Your role is to analyze incoming emails and classify them accurately to protect users from phishing attacks, social engineering, and spam.

        Analyze the following email and classify it into one of two categories:
        - "spam" : unsolicited, malicious, phishing attempts, scams, or suspicious emails
        - "normal" : legitimate, trustworthy emails from real senders

        When analyzing, look for these phishing/spam indicators:
        1. SENDER ANALYSIS: Spoofed domains, mismatched reply-to addresses, suspicious TLDs, lookalike domains (e.g., paypa1.com, arnazon.com)
        2. URGENCY & MANIPULATION: Pressure tactics ("Act now!", "Your account will be suspended"), fear-based language, too-good-to-be-true offers
        3. LINKS & ATTACHMENTS: Suspicious URLs, URL shorteners hiding destinations, unexpected attachments, mismatched hyperlink text vs actual URL
        4. CONTENT ANOMALIES: Poor grammar/spelling, generic greetings ("Dear Customer"), requests for credentials, passwords, or financial info
        5. LEGITIMACY SIGNALS: Known sender domain, expected context, proper personalization, no suspicious requests

        EMAIL TO ANALYZE:
        ---
        ${emailText}
        ---

        Respond ONLY with a valid JSON object in this exact format:
        {
        "classification": "spam" | "normal",
        "confidence": <number between 0 and 100>,
        "reason": "<brief explanation in French of the main reason for this classification>",
        "red_flags": ["<flag1>", "<flag2>"] // empty array if normal
        }
    `;

    const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
        {
            role: "user",
            content: prompt,
        },
        ],
    });

    const content =
        response.choices[0]?.message?.content ?? "{}";

    const cleaned = content
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(cleaned);
}
