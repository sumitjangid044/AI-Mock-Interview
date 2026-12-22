
"use client";

import React from "react";

import {
    Sparkles,
    Mic,
    BookOpen,
    BriefcaseBusiness,
    BrainCircuit,
    Video,
    MessageSquare,
    ChartNoAxesColumnIncreasing,
    Target,
    Code2,
    Layers,
    GraduationCap,
    Lightbulb,
    ArrowRight,
    CheckCircle2,
    Trophy,
    Rocket,
    Star,
    PlayCircle
} from "lucide-react";

import Link from "next/link";

export default function HowItWorksPage() {

    const mockInterviewSteps = [
        {
            number: "01",
            title: "Create Interview",
            description: "Choose your desired job role, technology stack and experience level.",
            icon: BriefcaseBusiness
        },
        {
            number: "02",
            title: "AI Generates Questions",
            description: "Our AI generates personalized interview questions based on your profile.",
            icon: BrainCircuit
        },
        {
            number: "03",
            title: "Record Your Answers",
            description: "Answer questions using your webcam and microphone in a real interview environment.",
            icon: Video
        },
        {
            number: "04",
            title: "Get AI Feedback",
            description: "Receive instant feedback, ratings and suggestions to improve your answers.",
            icon: MessageSquare
        },
        {
            number: "05",
            title: "Track Your Progress",
            description: "Review your performance and practice again to build interview confidence.",
            icon: ChartNoAxesColumnIncreasing
        }
    ];

    const questionSteps = [
        {
            number: "01",
            title: "Choose Category",
            description: "Select your preferred category like Frontend, Backend, Full Stack or React.",
            icon: Layers
        },
        {
            number: "02",
            title: "Select Experience",
            description: "Choose your experience level from beginner to advanced.",
            icon: GraduationCap
        },
        {
            number: "03",
            title: "Generate Questions",
            description: "AI generates coding and theoretical interview questions.",
            icon: Code2
        },
        {
            number: "04",
            title: "Explore Answers",
            description: "Reveal correct answers and understand concepts with detailed explanations.",
            icon: Lightbulb
        },
        {
            number: "05",
            title: "Practice Again",
            description: "Practice repeatedly, strengthen your concepts and prepare for real interviews.",
            icon: Target
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#faf9ff] via-white to-[#f3efff] px-4 md:px-8 lg:px-12 py-8">

            {/* HERO SECTION */}
            <div className="max-w-7xl mx-auto mb-12">

                <div className="text-center max-w-3xl mx-auto">

                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-violet-100 border border-violet-200 text-violet-700 text-sm font-bold mb-5">
                        <Sparkles size={18} />
                        YOUR INTERVIEW GUIDE
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight">
                        How It{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-800">
                            Works
                        </span>
                    </h1>

                    <p className="text-gray-500 text-base md:text-lg mt-5 leading-8">
                        Your journey to interview success starts here.
                        Learn, practice and improve with your personal
                        AI interview assistant.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 mt-7">

                        <div className="flex items-center gap-2 bg-white border border-violet-100 rounded-full px-4 py-2 shadow-sm">
                            <BrainCircuit size={18} className="text-violet-600" />
                            <span className="text-sm font-semibold text-gray-700">
                                AI Powered
                            </span>
                        </div>

                        <div className="flex items-center gap-2 bg-white border border-violet-100 rounded-full px-4 py-2 shadow-sm">
                            <Mic size={18} className="text-violet-600" />
                            <span className="text-sm font-semibold text-gray-700">
                                Voice Practice
                            </span>
                        </div>

                        <div className="flex items-center gap-2 bg-white border border-violet-100 rounded-full px-4 py-2 shadow-sm">
                            <Trophy size={18} className="text-violet-600" />
                            <span className="text-sm font-semibold text-gray-700">
                                Instant Feedback
                            </span>
                        </div>

                    </div>

                </div>

            </div>

            {/* MAIN SECTIONS */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-7">

                {/* MOCK INTERVIEW CARD */}
                <div className="group bg-white border border-violet-200 rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(109,40,217,0.06)] hover:shadow-[0_15px_45px_rgba(109,40,217,0.12)] transition-all duration-300">

                    {/* Card Header */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-800 p-7 md:p-8">

                        <div className="absolute -right-12 -top-16 w-56 h-56 bg-white/10 rounded-full"></div>
                        <div className="absolute right-20 bottom-[-80px] w-48 h-48 bg-white/10 rounded-full"></div>

                        <div className="relative flex items-center justify-between gap-4">

                            <div>
                                <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-white px-3 py-1.5 rounded-full text-xs font-bold mb-4">
                                    <Sparkles size={15} />
                                    AI POWERED
                                </div>

                                <h2 className="text-3xl font-extrabold text-white">
                                    Mock Interview
                                </h2>

                                <p className="text-violet-100 mt-2 text-sm leading-6">
                                    Practice like a real interview with AI.
                                </p>
                            </div>

                            <div className="hidden sm:flex w-20 h-20 bg-white/15 border border-white/20 rounded-2xl items-center justify-center">
                                <Mic size={42} className="text-white" />
                            </div>

                        </div>

                    </div>

                    {/* Steps */}
                    <div className="p-6 md:p-8">

                        <div className="relative">

                            <div className="absolute left-[21px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-violet-300 via-purple-200 to-transparent"></div>

                            <div className="space-y-7">

                                {mockInterviewSteps.map((step, index) => {

                                    const Icon = step.icon;

                                    return (
                                        <div
                                            key={index}
                                            className="relative flex gap-4 items-start group/step"
                                        >

                                            <div className="relative z-10 shrink-0 w-[44px] h-[44px] rounded-xl bg-violet-100 border border-violet-200 flex items-center justify-center group-hover/step:bg-violet-600 transition-colors duration-300">
                                                <Icon
                                                    size={21}
                                                    className="text-violet-700 group-hover/step:text-white transition-colors"
                                                />
                                            </div>

                                            <div className="flex-1 pt-1">

                                                <div className="flex items-center gap-2 mb-1">

                                                    <span className="text-xs font-extrabold text-violet-600">
                                                        STEP {step.number}
                                                    </span>

                                                </div>

                                                <h3 className="font-bold text-gray-900 text-lg">
                                                    {step.title}
                                                </h3>

                                                <p className="text-gray-500 text-sm leading-6 mt-1">
                                                    {step.description}
                                                </p>

                                            </div>

                                        </div>
                                    );
                                })}

                            </div>

                        </div>

                        {/* Bottom Info */}
                        <div className="mt-9 p-4 rounded-2xl bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-100 flex gap-3 items-center">

                            <div className="bg-white rounded-xl p-3 shadow-sm">
                                <Trophy size={23} className="text-violet-600" />
                            </div>

                            <div>
                                <h4 className="font-bold text-gray-900 text-sm">
                                    Become Interview Ready
                                </h4>

                                <p className="text-gray-500 text-xs mt-1">
                                    Practice smarter and improve every day.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* INTERVIEW QUESTIONS CARD */}
                <div className="group bg-white border border-indigo-200 rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(79,70,229,0.06)] hover:shadow-[0_15px_45px_rgba(79,70,229,0.12)] transition-all duration-300">

                    {/* Card Header */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-700 to-violet-800 p-7 md:p-8">

                        <div className="absolute -right-12 -top-16 w-56 h-56 bg-white/10 rounded-full"></div>
                        <div className="absolute right-20 bottom-[-80px] w-48 h-48 bg-white/10 rounded-full"></div>

                        <div className="relative flex items-center justify-between gap-4">

                            <div>
                                <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-white px-3 py-1.5 rounded-full text-xs font-bold mb-4">
                                    <BookOpen size={15} />
                                    LEARN & PRACTICE
                                </div>

                                <h2 className="text-3xl font-extrabold text-white">
                                    Interview Questions
                                </h2>

                                <p className="text-indigo-100 mt-2 text-sm leading-6">
                                    Explore questions and learn concepts.
                                </p>
                            </div>

                            <div className="hidden sm:flex w-20 h-20 bg-white/15 border border-white/20 rounded-2xl items-center justify-center">
                                <BookOpen size={42} className="text-white" />
                            </div>

                        </div>

                    </div>

                    {/* Steps */}
                    <div className="p-6 md:p-8">

                        <div className="relative">

                            <div className="absolute left-[21px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-indigo-300 via-blue-200 to-transparent"></div>

                            <div className="space-y-7">

                                {questionSteps.map((step, index) => {

                                    const Icon = step.icon;

                                    return (
                                        <div
                                            key={index}
                                            className="relative flex gap-4 items-start group/step"
                                        >

                                            <div className="relative z-10 shrink-0 w-[44px] h-[44px] rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center group-hover/step:bg-indigo-600 transition-colors duration-300">

                                                <Icon
                                                    size={21}
                                                    className="text-indigo-700 group-hover/step:text-white transition-colors"
                                                />

                                            </div>

                                            <div className="flex-1 pt-1">

                                                <div className="flex items-center gap-2 mb-1">

                                                    <span className="text-xs font-extrabold text-indigo-600">
                                                        STEP {step.number}
                                                    </span>

                                                </div>

                                                <h3 className="font-bold text-gray-900 text-lg">
                                                    {step.title}
                                                </h3>

                                                <p className="text-gray-500 text-sm leading-6 mt-1">
                                                    {step.description}
                                                </p>

                                            </div>

                                        </div>
                                    );
                                })}

                            </div>

                        </div>

                        {/* Bottom Info */}
                        <div className="mt-9 p-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 flex gap-3 items-center">

                            <div className="bg-white rounded-xl p-3 shadow-sm">
                                <GraduationCap size={23} className="text-indigo-600" />
                            </div>

                            <div>
                                <h4 className="font-bold text-gray-900 text-sm">
                                    Build Strong Fundamentals
                                </h4>

                                <p className="text-gray-500 text-xs mt-1">
                                    Learn concepts and prepare with confidence.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* BOTTOM CTA SECTION */}
            <div className="max-w-7xl mx-auto mt-10">

                <div className="relative overflow-hidden bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-800 rounded-3xl p-8 md:p-12">

                    <div className="absolute -right-16 -top-24 w-72 h-72 rounded-full bg-white/10"></div>
                    <div className="absolute -left-20 -bottom-28 w-72 h-72 rounded-full bg-white/10"></div>

                    <div className="relative flex flex-col md:flex-row justify-between items-center gap-7">

                        <div className="text-center md:text-left">

                            <div className="flex items-center justify-center md:justify-start gap-2 text-violet-200 font-semibold text-sm mb-3">
                                <Rocket size={20} />
                                YOUR FUTURE STARTS HERE
                            </div>

                            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                                Ready to Crack Your Next Interview?
                            </h2>

                            <p className="text-violet-100 mt-3 max-w-xl leading-7">
                                Start practicing today, improve your skills
                                and take one step closer to your dream job.
                            </p>

                        </div>

                        <Link href="/dashboard">

                            <button className="shrink-0 flex items-center gap-3 px-8 py-4 bg-white text-violet-700 font-bold rounded-xl shadow-xl hover:bg-violet-50 hover:scale-105 transition-all duration-300">
                                Get Started
                                <ArrowRight size={20} />
                            </button>

                        </Link>

                    </div>

                </div>

            </div>

            {/* FOOTER TEXT */}
            <div className="max-w-7xl mx-auto mt-8 pb-4 text-center">

                <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
                    <Star size={15} className="text-amber-400 fill-amber-400" />
                    <span>Practice. Improve. Succeed.</span>
                    <Star size={15} className="text-amber-400 fill-amber-400" />
                </div>

            </div>

        </div>
    );
}
