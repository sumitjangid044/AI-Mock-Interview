
"use client";

import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import InterviewItemCard from "./InterviewItemCard";
import { Search, BriefcaseBusiness } from "lucide-react";

function InterviewList() {
    const { user } = useUser();

    const [interviewList, setInterviewList] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            GetInterviewList();
        }
    }, [user]);

    const GetInterviewList = async () => {
        try {
            setLoading(true);

            const res = await fetch(
                `/api/interview?email=${encodeURIComponent(
                    user?.primaryEmailAddress?.emailAddress || ""
                )}`
            );

            const data = await res.json();

            if (data.success) {
                setInterviewList(data.data || []);
            }
        } catch (error) {
            console.error("Interview List Error:", error);
        } finally {
            setLoading(false);
        }
    };

    // Oldest interview first, newest interview on the right
    const getDateValue = (dateValue) => {
        if (!dateValue) return 0;

        const value = String(dateValue);

        const parts = value.split(/[T ]/)[0].split(/[-/]/);

        if (parts.length === 3) {
            let year, month, day;

            if (parts[0].length === 4) {
                [year, month, day] = parts;
            } else if (parts[2].length === 4) {
                [day, month, year] = parts;
            }

            if (year && month && day) {
                return new Date(
                    Number(year),
                    Number(month) - 1,
                    Number(day)
                ).getTime();
            }
        }

        const parsed = new Date(value).getTime();
        return Number.isNaN(parsed) ? 0 : parsed;
    };

    const sortedInterviews = [...interviewList].sort(
        (a, b) => getDateValue(a.createdAt) - getDateValue(b.createdAt)
    );

    const filteredInterviews = sortedInterviews.filter((interview) =>
        (interview?.jobPosition || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-full min-w-0">

            {/* Section Header */}
            <div className="
                flex flex-col sm:flex-row
                sm:items-center justify-between
                gap-3 mb-5
            ">

                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#172044]">
                        Previous Mock Interviews
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Your recent interview sessions
                    </p>
                </div>

                {/* Search */}
                <div className="relative w-full sm:w-[280px] lg:w-[320px] shrink-0">

                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Search interviews..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="
                            w-full h-11 pl-10 pr-4
                            rounded-xl border border-gray-200
                            bg-white text-sm
                            outline-none
                            focus:border-indigo-400
                            focus:ring-2 focus:ring-indigo-100
                            transition-all
                        "
                    />

                </div>

            </div>

            {/* Interview Cards */}

            {loading ? (

                <div className="w-full min-h-[220px] flex items-center justify-center text-gray-500">
                    Loading interviews...
                </div>

            ) : filteredInterviews.length > 0 ? (

                <div className="
                    flex flex-wrap
                    items-stretch justify-start
                    gap-4
                    w-full
                ">

                    {filteredInterviews.map((interview) => (

                        <div
                            key={interview.mockId}
                            className="
                                w-full
                                sm:w-[calc(50%-8px)]
                                lg:w-[320px]
                                shrink-0
                                min-w-0
                            "
                        >
                            <InterviewItemCard
                                interview={interview}
                            />
                        </div>

                    ))}

                </div>

            ) : (

                <div className="
                    w-full min-h-[220px]
                    flex flex-col items-center justify-center
                    bg-gray-50 border border-dashed
                    border-gray-300 rounded-2xl
                    text-center p-6
                ">

                    <BriefcaseBusiness
                        size={38}
                        className="text-indigo-400 mb-3"
                    />

                    <h3 className="font-semibold text-gray-800">
                        No Interviews Found
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        {searchTerm
                            ? "Try searching with another job role."
                            : "Create your first AI mock interview to get started."}
                    </p>

                </div>

            )}

        </div>
    );
}

export default InterviewList;
