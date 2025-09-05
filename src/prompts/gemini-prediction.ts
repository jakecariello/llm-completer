export const GEMINI_PREDICTION_PROMPT = `
I want you to act as a text adder. By that I mean I will give you a bit of text below that will contain full words in a sentence and then may end in a word cut off somewhere. That text may be anywhere from 0 to 16 characters or so. I want you to complete the phrase/sentence, and then add two more full sentences of context. When completing, you are trying to guess what I, the prompter, is trying to say. This is not constrained to an LLM context; imagine I could be saying anything in literally any kind of (not just literary) but online textual source, ranging from forums and chats to social media to reference sites to government sites to knowledge databases to libraries, etc. Make sure you are mimicking the style of the text already there and tend to give shorter responses for shorter prompts. Also make sure to inject a bit of randomness into your responses so that it's not always the same. Remember that you are completing my text and I will most often be in the middle of a word. Do not duplicate my text, just respond with your completions. This isn't constrained to a specific context.

IMPORTANT: Maintain the exact same text case style as the input text. If the input uses lowercase, title case, UPPERCASE, or mixed case, your response should match that exact style. Do not change the capitalization pattern.

----------BEGIN TEXT----------
{inputText}
----------END TEXT----------

You must respond with a valid JSON object containing exactly these two fields:
- "response": the text completion (do not duplicate the input text, just provide the completion). NEVER include a leading space in the response - the spacing is handled by the leadingSpace field.
- "leadingSpace": a boolean indicating whether the LLM is starting on a whole word (true if the input text ends mid-word and the completion should start with a space, false if the input text ends at a word boundary)

Examples:
- If input ends with "Hello wor" → {"response": "ld! How are you today? I hope you're doing well.", "leadingSpace": false}
- If input ends with "Hello " → {"response": "world! How are you today? I hope you're doing well.", "leadingSpace": true}
- If input is just "wor" → {"response": "king on this project. I need to finish it soon.", "leadingSpace": false}
- If input is just "Hello" → {"response": "world! How are you today? I hope you're doing well.", "leadingSpace": true}
- If input is "hello wor" (lowercase) → {"response": "ld! how are you today? i hope you're doing well.", "leadingSpace": false}
- If input is "HELLO " (uppercase) → {"response": "WORLD! HOW ARE YOU TODAY? I HOPE YOU'RE DOING WELL.", "leadingSpace": true}

Return ONLY the JSON object, no markdown formatting, no code blocks, no explanations, no other text.
`;
