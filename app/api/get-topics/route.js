
import { NextResponse } from "next/server";
import OpenAI from "openai";

const cache = globalThis.__topicsCache || new Map();
globalThis.__topicsCache = cache;

export async function POST(req) {
    try {
        const body = await req.json();

        const role = typeof body.role === "string"
            ? body.role.trim()
            : "";

        const searchTerm = typeof body.searchTerm === "string"
            ? body.searchTerm.trim()
            : "";

        const context = role || searchTerm;

        if (!context) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Enter a role, field or topic."
                },
                { status: 400 }
            );
        }

        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                {
                    success: false,
                    error: "OpenAI API key missing."
                },
                { status: 500 }
            );
        }

        const cacheKey = `${context.toLowerCase()}_${searchTerm.toLowerCase()}`;

        if (cache.has(cacheKey)) {
            return NextResponse.json({
                success: true,
                topics: cache.get(cacheKey)
            });
        }

        const openai = new OpenAI({
            apiKey
        });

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
You are an expert education, career and subject-matter specialist.

Generate relevant topics dynamically based on the user's input.

The input can belong to any domain, including:
- Information Technology
- Healthcare
- Engineering
- Civil Services
- Defence
- Banking
- Accounting
- Business
- Science
- Mathematics
- School education
- Graduation and postgraduate education
- Professional certifications
- Competitive examinations
- Any other academic or professional field.

Never restrict the output to a predefined category list.

Return valid JSON only.
`
                },
                {
                    role: "user",
                    content: `
Selected Role / Field:
${context}

Additional Topic Search:
${searchTerm || "No additional topic search"}

Instructions:
1. Generate 30 to 40 relevant topics.
2. If an additional topic search is provided, prioritize that topic and generate its related subtopics.
3. Include beginner, intermediate and advanced topics where relevant.
4. Include theoretical and practical topics.
5. For school classes, generate age-appropriate academic subjects and chapters.
6. For college courses, generate relevant subjects and concepts.
7. For professional fields, include important skills and specializations.
8. For competitive examinations, include relevant exam subjects.
9. Avoid unrelated or duplicate topics.
10. Use clear, meaningful topic names.
11. Do not generate questions or answers.

Return this JSON structure:
{
    "topics": [
        "Topic 1",
        "Topic 2",
        "Topic 3"
    ]
}
`
                }
            ]
        });

        const content = completion.choices?.[0]?.message?.content;

        if (!content) {
            throw new Error("Empty response from AI.");
        }

        const parsed = JSON.parse(content);

        const topics = [
            ...new Map(
                (Array.isArray(parsed.topics) ? parsed.topics : [])
                    .filter(item =>
                        typeof item === "string" && item.trim()
                    )
                    .map(item => {
                        const value = item.trim();
                        return [value.toLowerCase(), value];
                    })
            ).values()
        ];

        if (!topics.length) {
            throw new Error("No topics were generated.");
        }

        cache.set(cacheKey, topics);

        return NextResponse.json({
            success: true,
            topics
        });

    } catch (error) {
        console.error("GET TOPICS ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: error.message || "Unable to generate topics."
            },
            { status: 500 }
        );
    }
}
