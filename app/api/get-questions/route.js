
import { NextResponse } from "next/server";
import OpenAI from "openai";

const getCache = () => {
    if (!globalThis.__questionsCache) {
        globalThis.__questionsCache = new Map();
    }

    return globalThis.__questionsCache;
};

const clean = (value, maxLength = 500) => {
    if (typeof value !== "string") return "";
    return value.trim().slice(0, maxLength);
};

export async function POST(req) {
    try {
        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { success: false, error: "OpenAI API key is missing" },
                { status: 500 }
            );
        }

        const body = await req.json();

        const category = clean(body.category || body.role);
        const experience = clean(String(body.experience ?? ""), 50);
        const topic = clean(body.topic, 300);
        const difficulty = clean(body.difficulty, 50);
        const searchTerm = clean(body.searchTerm || body.query);
        const subject = clean(body.subject, 300);
        const offset = Number(body.offset ?? 0);

        if (
            (!category && !searchTerm && !topic && !subject) ||
            !Number.isInteger(offset) ||
            offset < 0 ||
            offset > 15
        ) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Please provide a valid search, role, subject or topic."
                },
                { status: 400 }
            );
        }

        const start = offset;
        const targetCount = Math.min(start + 5, 20);
        const generateCount = targetCount - start;

        const normalizedTopic =
            topic.toLowerCase() === "all topics" ? "" : topic;

        const normalizedDifficulty =
            difficulty.toLowerCase() === "all difficulty"
                ? ""
                : difficulty;

        const cacheKey = JSON.stringify({
            category: category.toLowerCase(),
            experience,
            topic: normalizedTopic.toLowerCase(),
            difficulty: normalizedDifficulty.toLowerCase(),
            searchTerm: searchTerm.toLowerCase(),
            subject: subject.toLowerCase()
        });

        const cache = getCache();

        if (!cache.has(cacheKey)) {
            cache.set(cacheKey, []);
        }

        const existingQuestions = cache.get(cacheKey);

        if (existingQuestions.length < targetCount) {
            const openai = new OpenAI({ apiKey });

            const previousQuestions = existingQuestions.map(
                item => item.question
            );

            const completion = await openai.chat.completions.create({
                model: "gpt-4o-mini",
                response_format: {
                    type: "json_object"
                },
                temperature: 0.7,
                messages: [
                    {
                        role: "system",
                        content: `
You are an advanced AI educational and professional question generator.

You have expertise in:
- School education
- All academic classes and grades
- Graduation and postgraduate courses
- Engineering and technology
- Medical and healthcare education
- Government and competitive examinations
- Civil services and defence examinations
- Professional careers and interviews
- Business, management and finance
- Science, commerce, arts and humanities
- Any other academic or professional subject.

IMPORTANT:
Never restrict yourself to a predefined category, course,
role, subject, profession or topic list.

Understand the user's input intelligently.

Automatically identify whether the input represents:
- A profession
- A course
- An academic class
- A subject
- A technology
- An examination
- A topic
- A general knowledge query
- Any other learning or professional domain.

Generate questions appropriate to the actual input.

Return valid JSON only.
`
                    },
                    {
                        role: "user",
                        content: `
Generate exactly ${generateCount} NEW and UNIQUE questions.

USER SEARCH:
${searchTerm || "No search query provided"}

SELECTED ROLE / CATEGORY:
${category || "Automatically identify from user search"}

SELECTED TOPIC:
${normalizedTopic || "Automatically identify relevant topics"}

SUBJECT:
${subject || "Automatically identify if applicable"}

EXPERIENCE / EDUCATION LEVEL:
${experience || "Automatically determine an appropriate level"}

DIFFICULTY:
${normalizedDifficulty || "Mix suitable difficulty levels"}

PREVIOUSLY GENERATED QUESTIONS:
${JSON.stringify(previousQuestions)}

GENERATION INSTRUCTIONS:

1. Give the highest priority to the user's search query.
2. Understand the complete meaning and context of the search.
3. Automatically identify the relevant academic or professional domain.
4. If the user searches for a school class, generate age-appropriate school questions.
5. If the user searches for a graduation course, generate questions from relevant subjects.
6. If the user searches for a profession, generate professional interview questions.
7. If the user searches for an examination, generate examination-oriented questions.
8. If the user searches for a technology, generate technical questions.
9. If the user searches for a specific topic, generate questions focused on that topic.
10. If the selected role and search query are different, prioritize the search query while using the selected role as supporting context.
11. If no education or experience level is provided, intelligently determine the appropriate level.
12. If difficulty is specified, follow it strictly.
13. If difficulty is not specified, create a suitable mixture.
14. Generate conceptual, practical, analytical and application-based questions.
15. Never generate unrelated questions.
16. Never repeat previously generated questions.
17. Do not generate answers.
18. Questions must be clear, meaningful and factually relevant.
19. Do not use predefined question lists.
20. Do not invent academic facts or incorrect syllabus information.

Return exactly this JSON structure:

{
    "questions": [
        {
            "question": "Question text",
            "difficulty": "Easy"
        }
    ]
}

Difficulty must be Easy, Medium or Hard.
Return exactly ${generateCount} questions.
`
                    }
                ]
            });

            const content = completion.choices?.[0]?.message?.content;

            if (!content) {
                throw new Error("Empty AI response");
            }

            const parsed = JSON.parse(content);

            if (
                !Array.isArray(parsed.questions) ||
                parsed.questions.length !== generateCount ||
                parsed.questions.some(
                    item =>
                        !item ||
                        typeof item.question !== "string" ||
                        !item.question.trim()
                )
            ) {
                throw new Error("Invalid AI questions response");
            }

            const newQuestions = parsed.questions.map(item => ({
                question: item.question.trim(),
                difficulty: ["Easy", "Medium", "Hard"].includes(
                    item.difficulty
                )
                    ? item.difficulty
                    : normalizedDifficulty || "Medium"
            }));

            cache.set(cacheKey, [
                ...existingQuestions,
                ...newQuestions
            ]);
        }

        const allQuestions = cache.get(cacheKey);

        const questions = allQuestions.slice(start, start + 5);

        return NextResponse.json({
            success: true,
            questions,
            hasMore: start + questions.length < 20,
            total: allQuestions.length
        });

    } catch (error) {
        console.error("GET QUESTIONS ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: error.message || "Failed to generate questions."
            },
            { status: 500 }
        );
    }
}
