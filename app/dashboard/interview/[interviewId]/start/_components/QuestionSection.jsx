
"use client";

import React from "react";
import {
    Lightbulb,
    Volume2,
    ArrowLeft,
    ArrowRight,
    CheckCircle,
    Play,
    Circle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function QuestionSection({
    mockInterviewQuestion = [],
    activeIndex,
    setActiveIndex,
    interviewId
}) {

    if (!mockInterviewQuestion.length) {
        return (
            <div className="bg-white p-8 rounded-2xl border text-center">
                No questions available
            </div>
        );
    }

    const isLastQuestion =
        activeIndex === mockInterviewQuestion.length - 1;

    const textToSpeech = (text) => {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();

            const speech = new SpeechSynthesisUtterance(text);
            speech.rate = 0.9;
            speech.pitch = 1;

            window.speechSynthesis.speak(speech);
        } else {
            alert("Browser does not support text to speech");
        }
    };

    return (
        <div className="bg-white border border-violet-200 rounded-[24px] p-5 md:p-6 shadow-[0_8px_35px_rgba(109,40,217,0.07)]">

            {/* Question Tabs */}
            <div className="flex flex-wrap gap-2 mb-7">

                {mockInterviewQuestion.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`flex items-center gap-2 px-4 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                            activeIndex === index
                                ? "bg-gradient-to-r from-violet-600 to-purple-700 text-white shadow-lg shadow-violet-200"
                                : "bg-violet-50 text-gray-800 hover:bg-violet-100"
                        }`}
                    >
                        {activeIndex === index ? (
                            <Play size={16} fill="currentColor" />
                        ) : (
                            <Circle size={16} className="text-violet-600" />
                        )}

                        Question #{index + 1}
                    </button>
                ))}

            </div>

            {/* Question Box */}
            <div className="border border-violet-200 bg-gradient-to-r from-violet-50 to-white rounded-2xl p-5 mb-5">

                <div className="flex items-center gap-4">

                    <div className="bg-violet-100 text-violet-800 rounded-xl px-4 py-3 font-extrabold text-2xl">
                        Q{activeIndex + 1}
                    </div>

                    <div className="w-[2px] h-12 bg-violet-300"></div>

                    <h2 className="text-lg md:text-xl font-bold text-gray-900 leading-relaxed">
                        {mockInterviewQuestion[activeIndex]?.question}
                    </h2>

                </div>

            </div>

            {/* Play Question */}
            <div className="flex flex-wrap items-center gap-5 mb-6">

                <button
                    onClick={() =>
                        textToSpeech(
                            mockInterviewQuestion[activeIndex]?.question
                        )
                    }
                    className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-purple-700 text-white font-bold shadow-md shadow-violet-200 hover:scale-105 transition"
                >
                    <Volume2 size={22} />
                    Play Question
                </button>

                {/* Waveform */}
                <div className="flex items-center gap-1 h-12">
                    {[12, 20, 28, 38, 25, 45, 32, 20, 36, 16, 28, 12].map(
                        (height, index) => (
                            <div
                                key={index}
                                className="w-1.5 rounded-full bg-violet-300"
                                style={{ height: `${height}px` }}
                            />
                        )
                    )}
                </div>

            </div>

            {/* Note Section */}
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200 rounded-2xl p-5">

                <h3 className="flex items-center gap-3 text-violet-800 font-bold text-xl mb-2">
                    <Lightbulb size={28} />
                    Note:
                </h3>

                <p className="text-gray-700 text-sm md:text-base leading-7 pl-11">
                    {process.env.NEXT_PUBLIC_QUESTION_NOTE}
                </p>

            </div>

            {/* Navigation Buttons */}
            <div className="border-t border-violet-100 mt-6 pt-5 flex justify-between items-center gap-3">

                <div>
                    {activeIndex > 0 && (
                        <Button
                            variant="outline"
                            onClick={() => setActiveIndex(activeIndex - 1)}
                            className="h-12 px-5 rounded-xl border-violet-300 text-violet-700 hover:bg-violet-50 font-semibold"
                        >
                            <ArrowLeft size={19} className="mr-2" />
                            Previous Question
                        </Button>
                    )}
                </div>

                <div>
                    {isLastQuestion ? (
                        <Link
                            href={`/dashboard/interview/${interviewId}/feedback`}
                        >
                            <Button
                                className="h-12 px-7 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white font-bold shadow-lg shadow-violet-200"
                            >
                                End Interview
                                <CheckCircle size={19} className="ml-2" />
                            </Button>
                        </Link>
                    ) : (
                        <Button
                            onClick={() => setActiveIndex(activeIndex + 1)}
                            className="h-12 px-7 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white font-bold shadow-lg shadow-violet-200"
                        >
                            Next Question
                            <ArrowRight size={19} className="ml-2" />
                        </Button>
                    )}
                </div>

            </div>

        </div>
    );
}

export default QuestionSection;
