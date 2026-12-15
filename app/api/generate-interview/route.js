
import { NextResponse } from "next/server";
import OpenAI from "openai";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { v4 as uuidv4 } from "uuid";
import moment from "moment";

export async function POST(req) {
    try {
        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
            throw new Error("OPENAI_API_KEY is missing");
        }

        const {
            jobPosition,
            jobDesc,
            jobExperience,
            createdBy
        } = await req.json();

        if (!jobPosition || !jobDesc || !jobExperience || !createdBy) {
            return NextResponse.json(
                { success: false, error: "Missing required fields" },
                { status: 400 }
            );
        }

        const openai = new OpenAI({ apiKey });

        const prompt = `
Generate exactly 5 interview questions with answers.

Return ONLY valid JSON in this format:
[
    {
        "question": "Interview question",
        "answer": "Detailed interview answer"
    }
]

Job Role: ${jobPosition}
Description: ${jobDesc}
Experience: ${jobExperience} years
`;

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            response_format: {
                type: "json_object"
            },
            temperature: 0.7
        });

        const text = completion.choices?.[0]?.message?.content;

        if (!text) {
            throw new Error("OpenAI returned empty response");
        }

        const parsed = JSON.parse(text);

        // Support both JSON array and JSON object responses
        const parsedJson = Array.isArray(parsed)
            ? parsed
            : parsed.questions;

        if (
            !Array.isArray(parsedJson) ||
            parsedJson.length !== 5 ||
            parsedJson.some(
                item => !item.question || !item.answer
            )
        ) {
            throw new Error("Invalid interview JSON structure");
        }

        const mockId = uuidv4();

        await db.insert(MockInterview).values({
            mockId,
            jsonMockResp: JSON.stringify(parsedJson),
            jobPosition,
            jobDesc,
            jobExperience: String(jobExperience),
            createdBy,
            createdAt: moment().format("DD-MM-YYYY")
        });

        return NextResponse.json({
            success: true,
            mockId
        });

    } catch (error) {
        console.error("GENERATE INTERVIEW ERROR:", {
            message: error.message,
            status: error.status,
            code: error.code,
            type: error.type
        });

        return NextResponse.json(
            {
                success: false,
                error: "Failed to generate interview",
                details: error.message
            },
            { status: 500 }
        );
    }
}
