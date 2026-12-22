
"use client";

import React, { useEffect, useState } from "react";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

import {
    ChevronsUpDown,
    ChevronUp,
    Trophy,
    Star,
    UserRound,
    CircleCheck,
    MessageSquareText,
    Home,
    PartyPopper,
    Sparkles,
    Loader2
} from "lucide-react";

function Feedback({ params }) {

    const [feedbackList, setFeedbackList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openIndex, setOpenIndex] = useState(0);

    const router = useRouter();

    useEffect(() => {
        GetFeedback();
    }, [params.interviewId]);

    const GetFeedback = async () => {
        try {
            setLoading(true);

            const res = await fetch(
                `/api/feedback/${params.interviewId}`
            );

            if (!res.ok) {
                throw new Error("Failed to fetch feedback");
            }

            const data = await res.json();

            if (data.success) {
                setFeedbackList(data.data || []);
            }

        } catch (error) {
            console.error("Feedback Error:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
                <Loader2 className="animate-spin text-violet-600" size={35} />
                <p className="text-gray-500 font-medium">
                    Loading your interview feedback...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#faf9ff] via-white to-[#f5f0ff] px-4 md:px-7 py-5">

            {/* Congratulations Banner */}
            <div className="relative overflow-hidden bg-gradient-to-r from-[#f3eaff] via-[#faf7ff] to-[#e9dcff] rounded-2xl border border-violet-100 p-6 md:p-8 mb-5">

                <div className="absolute -right-10 -top-20 w-72 h-72 rounded-full bg-violet-200/30 blur-3xl"></div>

                <div className="relative flex flex-col md:flex-row items-center gap-7">

                    {/* Trophy */}
                    <div className="shrink-0 bg-white/70 rounded-full w-32 h-32 flex items-center justify-center shadow-md">
                        <Trophy
                            size={75}
                            strokeWidth={1.5}
                            className="text-amber-500 fill-amber-400"
                        />
                    </div>

                    {/* Text */}
                    <div className="text-center md:text-left">

                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <Sparkles className="text-violet-600" size={23} />

                            <h1 className="text-3xl md:text-4xl font-extrabold text-violet-700">
                                Congratulations!
                            </h1>

                            <PartyPopper className="text-amber-500" size={25} />
                        </div>

                        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mt-2">
                            Here is your interview feedback
                        </h2>

                        <p className="text-gray-600 mt-2 text-sm md:text-base">
                            Find below interview question with correct answer and feedback.
                        </p>

                    </div>

                </div>

            </div>

            {/* Feedback Section */}
            {feedbackList.length === 0 ? (

                <div className="bg-white border border-violet-100 rounded-2xl p-10 text-center shadow-sm">
                    <MessageSquareText
                        size={45}
                        className="mx-auto text-violet-400 mb-4"
                    />

                    <h2 className="font-bold text-xl text-gray-800">
                        No Interview Feedback Record Found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Complete your interview to view your feedback.
                    </p>
                </div>

            ) : (

                <div className="flex flex-col gap-3">

                    {feedbackList.map((item, index) => (

                        <Collapsible
                            key={item.id || index}
                            open={openIndex === index}
                            onOpenChange={(open) =>
                                setOpenIndex(open ? index : null)
                            }
                            className={`bg-white border rounded-xl overflow-hidden transition-all duration-200 ${
                                openIndex === index
                                    ? "border-violet-200 shadow-md shadow-violet-100/50"
                                    : "border-gray-200 shadow-sm"
                            }`}
                        >

                            {/* Question Header */}
                            <CollapsibleTrigger className="w-full flex items-center justify-between gap-4 px-4 md:px-6 py-3 bg-gradient-to-r from-violet-50 to-[#f1eaff] hover:from-violet-100 hover:to-purple-100 transition-colors text-left">

                                <div className="flex items-center gap-4 min-w-0">

                                    <div className="shrink-0 bg-violet-100 text-violet-700 rounded-lg px-3 py-2 font-extrabold text-lg">
                                        Q{index + 1}
                                    </div>

                                    <h3 className="font-bold text-gray-900 text-base md:text-lg">
                                        {item.question}
                                    </h3>

                                </div>

                                {openIndex === index ? (
                                    <ChevronUp
                                        className="shrink-0 text-violet-800"
                                        size={23}
                                    />
                                ) : (
                                    <ChevronsUpDown
                                        className="shrink-0 text-gray-700"
                                        size={23}
                                    />
                                )}

                            </CollapsibleTrigger>

                            {/* Question Details */}
                            <CollapsibleContent>

                                <div className="p-4 md:p-6 flex flex-col gap-3">

                                    {/* Rating */}
                                    <div className="flex items-center gap-4 p-3 bg-gradient-to-r from-rose-50 to-red-50 border border-rose-200 rounded-xl">

                                        <div className="bg-rose-100 p-3 rounded-lg shrink-0">
                                            <Star
                                                size={23}
                                                className="text-red-500"
                                            />
                                        </div>

                                        <div>
                                            <h4 className="font-bold text-gray-900">
                                                Rating:
                                                <span className="text-red-600 ml-2 text-lg">
                                                    {item.rating}
                                                </span>
                                            </h4>
                                        </div>

                                    </div>

                                    {/* Your Answer */}
                                    <div className="flex items-start gap-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">

                                        <div className="bg-blue-100 p-3 rounded-lg shrink-0">
                                            <UserRound
                                                size={23}
                                                className="text-blue-600"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <h4 className="font-bold text-blue-800 mb-1">
                                                Your Answer:
                                            </h4>

                                            <p className="text-gray-800 text-sm md:text-base leading-6 break-words">
                                                {item.userAns || "No answer provided"}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Correct Answer */}
                                    <div className="flex items-start gap-4 p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">

                                        <div className="bg-green-100 p-3 rounded-lg shrink-0">
                                            <CircleCheck
                                                size={23}
                                                className="text-green-600"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <h4 className="font-bold text-green-800 mb-1">
                                                Correct Answer:
                                            </h4>

                                            <p className="text-gray-800 text-sm md:text-base leading-6 break-words">
                                                {item.correctAns || "Correct answer not available"}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Feedback */}
                                    <div className="flex items-start gap-4 p-3 bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200 rounded-xl">

                                        <div className="bg-violet-100 p-3 rounded-lg shrink-0">
                                            <MessageSquareText
                                                size={23}
                                                className="text-violet-700"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <h4 className="font-bold text-violet-800 mb-1">
                                                Feedback:
                                            </h4>

                                            <p className="text-gray-800 text-sm md:text-base leading-6 break-words">
                                                {item.feedback || "No feedback available"}
                                            </p>
                                        </div>

                                    </div>

                                </div>

                            </CollapsibleContent>

                        </Collapsible>

                    ))}

                </div>

            )}

            {/* Go Home Button */}
            <div className="flex justify-center mt-7 mb-3">

                <Button
                    onClick={() => router.replace("/dashboard")}
                    className="h-12 px-10 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white font-bold text-base shadow-lg shadow-violet-200 transition-all hover:scale-105"
                >
                    <Home size={21} className="mr-2" />
                    Go Home
                </Button>

            </div>

        </div>
    );
}

export default Feedback;
