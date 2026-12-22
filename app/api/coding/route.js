
import { NextResponse } from "next/server";
import OpenAI from "openai";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

const PISTON_BASE_URL = "https://emkc.org/api/v2/piston";

function getCategories() {
    const filePath = path.join(
        process.cwd(),
        "data",
        "coding-categories.json"
    );

    if (!fs.existsSync(filePath)) {
        throw new Error(
            "data/coding-categories.json file not found. Create the data folder in the project root."
        );
    }

    const fileData = fs.readFileSync(filePath, "utf8");
    const parsedData = JSON.parse(fileData);

    if (!Array.isArray(parsedData.categories)) {
        throw new Error("Invalid coding-categories.json format.");
    }

    return parsedData.categories
        .filter(item =>
            item &&
            typeof item.name === "string" &&
            Array.isArray(item.specializations)
        )
        .map(item => ({
            name: item.name,
            description: `${item.specializations.length} Specializations`,
            icon:
                item.name === "Electronics" ? "cpu" :
                item.name === "Electrical" ? "zap" :
                item.name === "Mechanical" ? "settings" :
                item.name === "DSA" ? "layers" : "code",
            specializations: item.specializations
                .filter(topic => typeof topic === "string" && topic.trim())
                .map(name => ({
                    name,
                    description: `Practice ${name} coding problems`
                }))
        }));
}

function getOpenAIClient() {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
        throw new Error(
            "OPENAI_API_KEY is missing. Add your OpenAI API key to .env.local."
        );
    }

    return new OpenAI({ apiKey });
}

async function generateJSON(prompt) {
    const openai = getOpenAIClient();

    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        temperature: 0.7,
        response_format: {
            type: "json_object"
        },
        messages: [
            {
                role: "system",
                content: `
                    You are an expert programming educator and coding interview mentor.

                    Return valid JSON only.
                    Generate practical coding problems only.
                    Never generate theory-only or definition-based questions.
                    Every question must require actual code implementation.
                    Provide correct, executable programming solutions.
                `
            },
            {
                role: "user",
                content: prompt
            }
        ]
    });

    const content = response.choices?.[0]?.message?.content;

    if (!content || !content.trim()) {
        throw new Error("OpenAI returned an empty response.");
    }

    try {
        return JSON.parse(content);
    } catch {
        throw new Error("OpenAI returned invalid JSON.");
    }
}

async function getRuntimes() {
    const response = await fetch(
        `${PISTON_BASE_URL}/runtimes`,
        { cache: "no-store" }
    );

    if (!response.ok) {
        throw new Error("Unable to fetch compiler languages.");
    }

    const runtimes = await response.json();

    if (!Array.isArray(runtimes)) {
        throw new Error("Invalid compiler runtime response.");
    }

    return runtimes;
}

export async function GET() {
    try {
        return NextResponse.json({
            success: true,
            categories: getCategories()
        });
    } catch (error) {
        console.error("CODING GET ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: error.message
            },
            { status: 500 }
        );
    }
}

export async function POST(req) {
    try {
        const body = await req.json();
        const { action } = body;

        // CATEGORIES - JSON FILE
        if (action === "categories") {
            return NextResponse.json({
                success: true,
                categories: getCategories()
            });
        }

        // TOPICS - JSON FILE
        if (action === "topics") {
            const { category } = body;

            if (!category) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "Category is required."
                    },
                    { status: 400 }
                );
            }

            const selectedCategory = getCategories().find(
                item => item.name === category
            );

            if (!selectedCategory) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "Invalid category selected."
                    },
                    { status: 400 }
                );
            }

            return NextResponse.json({
                success: true,
                topics: selectedCategory.specializations
            });
        }

        // CODING QUESTIONS - OPENAI
        if (action === "questions") {
            const {
                category,
                topic,
                difficulty = "All Levels",
                count = 10
            } = body;

            const selectedCategory = getCategories().find(
                item => item.name === category
            );

            const validTopic = selectedCategory?.specializations.some(
                item => item.name === topic
            );

            if (!selectedCategory || !validTopic) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "Please select a valid category and specialization."
                    },
                    { status: 400 }
                );
            }

            const questionCount = Math.min(
                Math.max(Number(count) || 10, 1),
                20
            );

            const data = await generateJSON(`
                Generate exactly ${questionCount} original coding problems.

                Category: ${category}
                Specialization: ${topic}
                Difficulty: ${difficulty}

                Rules:
                - Generate practical coding and implementation tasks only.
                - No theory, definitions or explanation-only questions.
                - Every question must require writing executable code.
                - Match every problem to the selected specialization.
                - Include sample input and sample output.
                - Include relevant tags.
                - Difficulty must be Easy, Medium or Hard.
                - Do not repeat questions.
                - For engineering domains, create relevant programming,
                  simulation, calculation or automation coding tasks.
                - Return valid JSON only.

                JSON structure:
                {
                    "questions": [
                        {
                            "title": "Problem title",
                            "description": "Complete problem statement",
                            "difficulty": "Easy",
                            "tags": ["Programming"],
                            "sampleInput": "Sample input",
                            "sampleOutput": "Sample output",
                            "timeLimit": "10 min"
                        }
                    ]
                }
            `);

            return NextResponse.json({
                success: true,
                questions: Array.isArray(data.questions)
                    ? data.questions
                    : []
            });
        }

        // VIEW ANSWER / AI ASSISTANT - OPENAI
        if (action === "answer" || action === "assistant") {
            const {
                category,
                topic,
                question,
                language,
                code
            } = body;

            if (!question) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "Question is required."
                    },
                    { status: 400 }
                );
            }

            let prompt;

            if (action === "answer") {
                prompt = `
                    Solve the following coding problem completely.

                    Category: ${category}
                    Specialization: ${topic}
                    Problem: ${JSON.stringify(question)}
                    Programming language: ${language || "JavaScript"}

                    Provide:
                    - Correct approach
                    - Complete executable code
                    - Step-by-step explanation
                    - Time and space complexity

                    Return JSON:
                    {
                        "approach": "Solution approach",
                        "code": "Complete executable code",
                        "complexity": "Time and space complexity",
                        "explanation": "Detailed explanation"
                    }

                    Do not return pseudocode.
                `;
            } else {
                prompt = `
                    Act as an expert AI coding assistant.

                    Category: ${category}
                    Specialization: ${topic}
                    Problem: ${JSON.stringify(question)}
                    Programming language: ${language || "JavaScript"}

                    User submitted code:
                    ${code || "No code submitted yet."}

                    Review the code, identify bugs, explain improvements,
                    provide hints and complete corrected code.

                    Return JSON:
                    {
                        "analysis": "Code review and analysis",
                        "hints": ["Hint 1", "Hint 2"],
                        "code": "Complete corrected code",
                        "complexity": "Time and space complexity"
                    }
                `;
            }

            const result = await generateJSON(prompt);

            return NextResponse.json({
                success: true,
                result
            });
        }

        // COMPILER LANGUAGES - NO OPENAI
        if (action === "runtimes") {
            const runtimes = await getRuntimes();

            return NextResponse.json({
                success: true,
                runtimes
            });
        }

        // RUN CODE - PISTON
        if (action === "run") {
            const {
                language,
                code,
                input = ""
            } = body;

            if (!language || !code?.trim()) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "Language and code are required."
                    },
                    { status: 400 }
                );
            }

            const runtimes = await getRuntimes();

            const selectedRuntime = runtimes.find(
                item =>
                    item.language?.toLowerCase() === language.toLowerCase()
            );

            if (!selectedRuntime) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "Selected language is not supported."
                    },
                    { status: 400 }
                );
            }

            const response = await fetch(
                `${PISTON_BASE_URL}/execute`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        language: selectedRuntime.language,
                        version: selectedRuntime.version,
                        files: [
                            {
                                content: code
                            }
                        ],
                        stdin: input
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Code execution failed."
                );
            }

            return NextResponse.json({
                success: true,
                output: result.run?.output || "",
                stdout: result.run?.stdout || "",
                stderr: result.run?.stderr || "",
                compileOutput: result.compile?.output || "",
                status: result.run?.code === 0 ? "Success" : "Error"
            });
        }

        return NextResponse.json(
            {
                success: false,
                error: "Invalid action."
            },
            { status: 400 }
        );

    } catch (error) {
        console.error("CODING API ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: error.message || "Something went wrong."
            },
            { status: 500 }
        );
    }
}
