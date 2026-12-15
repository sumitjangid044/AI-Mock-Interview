
import { NextResponse } from "next/server";
import OpenAI from "openai";

const getCache = () => {
    if (!globalThis.__questionsCache) {
        globalThis.__questionsCache = {};
    }

    return globalThis.__questionsCache;
};

export async function POST(req) {
    try {
        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
            console.error("OPENAI_API_KEY is missing");

            return NextResponse.json(
                {
                    success: false,
                    error: "OpenAI API key is not configured"
                },
                { status: 500 }
            );
        }

        const {
            category,
            experience,
            offset = 0
        } = await req.json();

        if (
            !category ||
            experience === undefined ||
            experience === null ||
            !Number.isInteger(Number(offset)) ||
            Number(offset) < 0
        ) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Invalid category, experience or offset"
                },
                { status: 400 }
            );
        }

        const start = Number(offset);
        const cacheKey = `${category}-${experience}`;
        const cache = getCache();

        if (!cache[cacheKey]) {
            cache[cacheKey] = [];
        }

        const targetCount = Math.min(start + 5, 15);

        if (cache[cacheKey].length < targetCount) {
            const generateCount = targetCount - cache[cacheKey].length;

            const openai = new OpenAI({ apiKey });

            const completion = await openai.chat.completions.create({
                model: "gpt-4o-mini",
                response_format: {
                    type: "json_object"
                },
                messages: [
                    {
                        role: "system",
                        content:
                            "You are a senior technical interviewer. Return valid JSON only."
                    },
                    {
                        role: "user",
                        content: `
Generate exactly ${generateCount} unique interview questions.

Role: ${category}
Experience: ${experience} years

Rules:
- Match difficulty to experience.
- Mix theoretical and JavaScript coding questions.
- Do not include answers.
- Avoid repeating previously generated questions.

Return JSON only in this format:
{
    "questions": [
        { "question": "Interview question" }
    ]
}
`
                    }
                ],
                temperature: 0.4
            });

            const content = completion.choices?.[0]?.message?.content;

            if (!content) {
                throw new Error("Empty response from OpenAI");
            }

            const parsed = JSON.parse(content);

            if (
                !Array.isArray(parsed.questions) ||
                parsed.questions.length !== generateCount ||
                parsed.questions.some(
                    item => !item || typeof item.question !== "string" ||
                    !item.question.trim()
                )
            ) {
                throw new Error("Invalid questions format received from OpenAI");
            }

            cache[cacheKey].push(...parsed.questions);
        }

        const questions = cache[cacheKey].slice(start, start + 5);

        return NextResponse.json({
            success: true,
            questions,
            hasMore: start + questions.length < 15
        });

    } catch (error) {
        console.error("GET QUESTIONS ERROR:", {
            message: error.message,
            status: error.status,
            code: error.code
        });

        return NextResponse.json(
            {
                success: false,
                error: "Failed to generate questions. Please try again."
            },
            { status: 500 }
        );
    }
}
