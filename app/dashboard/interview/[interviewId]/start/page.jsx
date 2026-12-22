
"use client";

import React, { useEffect, useState } from "react";

import QuestionSection from "./_components/QuestionSection";
import RecordAnswerSection from "./_components/RecordAnswerSection";

import {
    Sparkles,
    Clock3,
    Timer
} from "lucide-react";

function StartInterview({ params }) {

    const [interviewData, setInterviewData] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [mockInterviewQuestion, setMockInterviewQuestion] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInterview();
    }, [params.interviewId]);

    const fetchInterview = async () => {
        try {
            setLoading(true);

            const resp = await fetch(
                `/api/interview/${params.interviewId}`
            );

            if (!resp.ok) {
                throw new Error("Interview API failed");
            }

            const res = await resp.json();
            const interview = res?.data;

            if (!interview || !interview.jsonMockResp) {
                throw new Error("Invalid interview data");
            }

            const questions = extractQuestions(
                interview.jsonMockResp
            );

            setMockInterviewQuestion(questions);
            setInterviewData(interview);

        } catch (err) {
            console.error("Fetch error:", err);
        } finally {
            setLoading(false);
        }
    };

    const extractQuestions = (raw) => {
        try {
            if (typeof raw === "string") {
                raw = JSON.parse(raw);
            }

            if (!Array.isArray(raw)) return [];

            return raw.map((q) => ({
                question: q.question,
                answer: q.answer
            }));

        } catch (err) {
            console.error("Question parse error:", err);
            return [];
        }
    };

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <p className="text-violet-600 font-semibold animate-pulse">
                    Loading interview...
                </p>
            </div>
        );
    }

    if (!interviewData || !mockInterviewQuestion.length) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <p className="text-red-500 font-semibold">
                    Interview questions not found.
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#faf9ff] via-white to-[#f1eaff] px-4 md:px-8 lg:px-10 py-6">

            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">

                <div>

                    <div className="flex items-center gap-2 text-violet-600 font-bold mb-2">
                        <Sparkles size={19} />
                        <span>AI MOCK INTERVIEW</span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                        Interview in{" "}
                        <span className="text-violet-600">
                            Progress
                        </span>
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Answer each question naturally. Click on
                        "Record Answer" to record your response.
                    </p>

                </div>

                {/* Progress Card */}
                <div className="bg-white border border-violet-200 rounded-2xl shadow-sm p-5 flex items-center gap-7 md:min-w-[390px]">

                    <div className="flex items-center gap-3">
                        <div className="bg-violet-100 p-3 rounded-full">
                            <Timer className="text-violet-700" size={28} />
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Question
                            </p>

                            <h3 className="text-2xl font-extrabold text-gray-900">
                                {activeIndex + 1} / {mockInterviewQuestion.length}
                            </h3>
                        </div>
                    </div>

                    <div className="h-12 w-px bg-violet-200"></div>

                    <div className="flex items-center gap-3">
                        <div className="bg-violet-100 p-3 rounded-full">
                            <Clock3 className="text-violet-700" size={28} />
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Total Time
                            </p>

                            <h3 className="text-2xl font-extrabold text-gray-900">
                                ~ 10 mins
                            </h3>
                        </div>
                    </div>

                </div>

            </div>

            {/* Main Interview Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.88fr] gap-5 lg:gap-6 items-start">

                {/* Left Question Section */}
                <div className="w-full">
                    <QuestionSection
                        mockInterviewQuestion={mockInterviewQuestion}
                        activeIndex={activeIndex}
                        setActiveIndex={setActiveIndex}
                        interviewId={interviewData.mockId}
                    />
                </div>

                {/* Right Recording Section */}
                <div className="w-full">
                    <RecordAnswerSection
                        mockInterviewQuestion={mockInterviewQuestion}
                        activeIndex={activeIndex}
                        interviewData={interviewData}
                    />
                </div>

            </div>

        </div>
    );
}

export default StartInterview;
