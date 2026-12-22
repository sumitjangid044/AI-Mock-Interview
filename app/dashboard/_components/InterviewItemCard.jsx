
"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

import {
    Code2,
    BriefcaseBusiness,
    CalendarDays,
    CheckCircle2,
    MessageSquareText,
    Play
} from "lucide-react";

function InterviewItemCard({ interview }) {

    const router = useRouter();

    const onStart = () => {
        router.push("/dashboard/interview/" + interview?.mockId);
    };

    const onFeedbackPress = () => {
        router.push(
            "/dashboard/interview/" + interview?.mockId + "/feedback"
        );
    };

    return (
        <div className="
            group relative w-full h-full min-h-[225px]
            flex flex-col
            overflow-hidden
            bg-white
            border border-gray-200
            rounded-2xl
            shadow-sm
            hover:shadow-lg
            hover:border-indigo-200
            transition-all duration-300
        ">

            {/* Background Decoration */}
            <div className="
                absolute -top-12 -right-10
                w-32 h-32 rounded-full
                bg-gradient-to-br
                from-indigo-100 to-purple-100
                opacity-70
                group-hover:scale-125
                transition-transform duration-500
            " />

            {/* Card Content */}
            <div className="relative z-10 p-4 sm:p-5 flex flex-col flex-1">

                {/* Top Row */}
                <div className="flex items-center justify-between mb-4">

                    <div className="
                        w-11 h-11 rounded-xl
                        flex items-center justify-center
                        bg-indigo-50 text-indigo-600
                    ">
                        <Code2 size={23} />
                    </div>

                    <div className="
                        flex items-center gap-1
                        px-3 py-1.5 rounded-full
                        bg-green-50 text-green-700
                        text-xs font-medium
                    ">
                        <CheckCircle2 size={13} />
                        Ready
                    </div>

                </div>

                {/* Job Position */}
                <h3 className="
                    text-base sm:text-lg font-bold
                    text-[#172044]
                    truncate mb-4
                ">
                    {interview?.jobPosition || "Mock Interview"}
                </h3>

                {/* Experience */}
                <div className="
                    flex items-center gap-2
                    text-sm text-gray-600 mb-3
                ">
                    <BriefcaseBusiness
                        size={16}
                        className="text-indigo-500 shrink-0"
                    />

                    <span>
                        {interview?.jobExperience} Years of Experience
                    </span>
                </div>

                {/* Created Date */}
                <div className="
                    flex items-center gap-2
                    text-sm text-gray-500 mb-4
                ">
                    <CalendarDays
                        size={16}
                        className="text-indigo-500 shrink-0"
                    />

                    <span className="truncate">
                        Created At: {interview?.createdAt}
                    </span>
                </div>

                {/* Buttons */}
                <div className="
                    flex items-center gap-2
                    mt-auto pt-3
                    border-t border-gray-100
                ">

                    <Button
                        variant="outline"
                        onClick={onFeedbackPress}
                        className="
                            flex-1 h-10
                            rounded-lg
                            border-gray-200
                            text-gray-700
                            hover:text-indigo-600
                            hover:bg-indigo-50
                            text-xs sm:text-sm
                        "
                    >
                        <MessageSquareText
                            size={15}
                            className="mr-1.5"
                        />
                        Feedback
                    </Button>

                    <Button
                        onClick={onStart}
                        className="
                            flex-1 h-10
                            rounded-lg
                            bg-gradient-to-r
                            from-indigo-600 to-purple-600
                            hover:from-indigo-700
                            hover:to-purple-700
                            text-white
                            text-xs sm:text-sm
                        "
                    >
                        <Play
                            size={15}
                            className="mr-1.5"
                        />
                        Start
                    </Button>

                </div>

            </div>

        </div>
    );
}

export default InterviewItemCard;
