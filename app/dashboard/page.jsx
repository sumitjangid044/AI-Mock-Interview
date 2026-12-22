
import React from "react";
import {
    Sparkles,
    Mic,
    Brain,
    Zap,
    ChartNoAxesColumnIncreasing,
    Target
} from "lucide-react";

import AddNewInterview from "./_components/AddNewInterview";
import InterviewList from "./_components/InterviewList";

function Dashboard() {
    return (
        <div className="dashboard-page w-full min-h-screen bg-[#f7f8fc] overflow-x-hidden">

            <main className="w-full min-h-[calc(100vh-65px)] px-4 sm:px-6 lg:px-7 py-4 flex flex-col">

                {/* Hero Section */}
                <section className="
                    relative w-full
                    min-h-[210px] sm:min-h-[225px] lg:min-h-[235px]
                    rounded-2xl overflow-hidden
                    border border-indigo-100
                    bg-gradient-to-r from-[#f0efff] via-[#f3f0ff] to-[#eaf5ff]
                    flex items-center
                    px-5 sm:px-8 lg:px-11
                    mb-5 shrink-0
                ">

                    <div className="relative z-10 w-full lg:w-[65%]">

                        <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full text-xs font-semibold text-indigo-600 mb-3">
                            <Sparkles size={14} />
                            AI Powered
                        </div>

                        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-extrabold tracking-tight text-[#111a3a]">
                            AI Mock{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                                Interview
                            </span>
                        </h1>

                        <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-xl leading-relaxed">
                            Create, practice, and improve your interview skills
                            with AI-generated questions and personalized feedback.
                        </p>

                        <div className="flex flex-wrap gap-4 sm:gap-6 mt-4">

                            <div className="flex items-center gap-2">
                                <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                                    <Zap size={19} />
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-700">
                                    Realistic<br />Questions
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
                                    <ChartNoAxesColumnIncreasing size={19} />
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-700">
                                    AI Feedback<br />& Analysis
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="bg-green-100 p-2 rounded-lg text-green-600">
                                    <Target size={19} />
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-700">
                                    Track Your<br />Progress
                                </span>
                            </div>

                        </div>
                    </div>

                    {/* Right Illustration */}
                    <div className="hidden lg:flex absolute right-[10%] top-1/2 -translate-y-1/2 items-center justify-center">

                        <div className="relative w-44 h-44 xl:w-48 xl:h-48 rounded-full border-[16px] border-purple-200/70 flex items-center justify-center bg-white/40">

                            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-300/60">
                                <Mic size={46} className="text-white" />
                            </div>

                            <div className="absolute -top-2 -right-3 bg-white p-3 rounded-xl shadow-md text-indigo-600">
                                <Brain size={22} />
                            </div>

                            <div className="absolute bottom-0 -left-3 bg-white p-3 rounded-xl shadow-md text-purple-600">
                                <ChartNoAxesColumnIncreasing size={22} />
                            </div>

                        </div>
                    </div>

                </section>

                {/* Add New Interview */}
                <section className="w-full mb-5 shrink-0">

                    <div className="
                        w-full min-h-[105px]
                        rounded-2xl border border-indigo-200
                        bg-gradient-to-r from-white via-indigo-50/60 to-purple-50/70
                        shadow-sm hover:shadow-md transition-all
                        p-4 sm:px-6 sm:py-5 lg:px-8
                        flex items-center
                    ">

                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">

                            <div className="flex items-center gap-3 sm:gap-4 w-full">

                                <div className="hidden sm:flex w-14 h-14 rounded-xl bg-blue-100 items-center justify-center text-indigo-600 shrink-0">
                                    <Mic size={28} />
                                </div>

                                <div className="min-w-0">
                                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 mb-1">
                                        <Sparkles size={14} />
                                        START PRACTICING
                                    </div>

                                    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#172044]">
                                        Add New Interview
                                    </h2>

                                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                                        Create a personalized AI mock interview based on your job role, technical skills, and experience.
                                    </p>
                                </div>

                            </div>

                            <div className="w-full sm:w-auto sm:min-w-[220px] sm:border-l border-indigo-200 sm:pl-6">
                                <AddNewInterview />
                            </div>

                        </div>

                    </div>

                </section>

                {/* Previous Interviews */}
                <section className="
                    w-full flex-1 min-h-[300px]
                    rounded-2xl border border-gray-200
                    bg-white shadow-sm
                    p-4 sm:p-5 lg:p-6
                ">
                    <InterviewList />
                </section>

            </main>
        </div>
    );
}

export default Dashboard;
