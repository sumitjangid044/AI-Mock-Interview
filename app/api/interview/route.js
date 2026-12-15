
import { NextResponse } from "next/server";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { eq, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const email = searchParams.get("email");

        if (!email) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Email is required"
                },
                { status: 400 }
            );
        }

        const result = await db
            .select()
            .from(MockInterview)
            .where(eq(MockInterview.createdBy, email))
            .orderBy(desc(MockInterview.id));

        return NextResponse.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error("INTERVIEW LIST ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: "Failed to fetch interviews"
            },
            { status: 500 }
        );
    }
}
