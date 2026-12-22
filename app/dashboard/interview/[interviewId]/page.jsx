
"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Webcam from "react-webcam";
import Link from "next/link";

import {
    Lightbulb,
    WebcamIcon,
    BriefcaseBusiness,
    Layers,
    ChartNoAxesColumnIncreasing,
    Sparkles,
    Play,
    MessageSquare,
    FileChartColumnIncreasing,
    Mic,
    Video,
    ShieldCheck,
    ArrowRight,
    Maximize,
} from "lucide-react";

function Interview({ params }) {
    const [interviewData, setInterviewData] = useState(null);
    const [webCamEnabled, setWebCamEnabled] = useState(false);
    const [micEnabled, setMicEnabled] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params?.interviewId) {
            fetchInterview();
        }
    }, [params?.interviewId]);

    const fetchInterview = async () => {
        try {
            setLoading(true);

            const res = await fetch(
                `/api/interview/${params.interviewId}`
            );

            if (!res.ok) {
                throw new Error("Failed to fetch interview");
            }

            const json = await res.json();

            if (json.success) {
                setInterviewData(json.data);
            }
        } catch (error) {
            console.error("Interview Error:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <p className="text-gray-500 font-medium">
                    Loading interview...
                </p>
            </div>
        );
    }

    if (!interviewData) {
        return (
            <div className="text-center mt-20">
                <p className="text-red-500 font-medium">
                    Interview details not found.
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#faf9ff] via-white to-[#f2efff] px-5 md:px-10 py-4">

            {/* Heading Section */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-5 gap-2">

                <div>
                    <div className="flex items-center gap-2 text-violet-600 font-semibold mb-1">
                        <Sparkles size={16} />
                        <span>AI MOCK INTERVIEW</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                        Let's Get <span className="text-violet-600">Started</span>
                    </h2>

                    <p className="text-gray-500 mt-1 text-sm">
                        Review your interview details, set up your camera
                        and microphone, and start your AI generated mock interview.
                    </p>
                </div>

            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* LEFT SECTION */}
                <div className="flex flex-col gap-5">

                    {/* Job Details */}
                    <div className="bg-white border border-violet-100 rounded-2xl p-6 shadow-sm">

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                            <div className="flex items-center gap-4">
                                <div className="bg-violet-50 p-3 rounded-xl">
                                    <BriefcaseBusiness className="text-violet-600" size={27} />
                                </div>

                                <div>
                                    <p className="text-gray-500 text-sm">
                                        Job Role
                                    </p>
                                    <h3 className="font-bold text-gray-900">
                                        {interviewData.jobPosition}
                                    </h3>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 md:border-l md:border-r md:px-5 border-gray-200">
                                <div className="bg-violet-50 p-3 rounded-xl">
                                    <Layers className="text-violet-600" size={27} />
                                </div>

                                <div>
                                    <p className="text-gray-500 text-sm">
                                        Tech Stack
                                    </p>
                                    <h3 className="font-bold text-gray-900">
                                        {interviewData.jobDesc}
                                    </h3>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-violet-50 p-3 rounded-xl">
                                    <ChartNoAxesColumnIncreasing className="text-violet-600" size={27} />
                                </div>

                                <div>
                                    <p className="text-gray-500 text-sm">
                                        Experience
                                    </p>
                                    <h3 className="font-bold text-gray-900">
                                        {interviewData.jobExperience} Year
                                    </h3>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Information */}
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">

                        <h3 className="flex items-center gap-3 text-amber-800 font-bold text-lg">
                            <Lightbulb className="text-amber-500" size={25} />
                            Information
                        </h3>

                        <p className="text-gray-600 mt-3 leading-7">
                            {process.env.NEXT_PUBLIC_INFORMATION}
                        </p>

                        <div className="bg-amber-100 rounded-xl p-3 mt-4 flex gap-2 items-start">
                            <ShieldCheck className="text-amber-600 shrink-0 mt-1" size={19} />

                            <p className="text-sm text-amber-800">
                                NOTE: We never record your video.
                                Webcam access can be disabled at any time.
                            </p>
                        </div>

                    </div>

                    {/* Interview Flow */}
                    <div className="mt-3">

                        <h3 className="text-xl font-bold text-gray-900 mb-5">
                            Interview Flow
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                            <div className="flex items-center gap-3 bg-white border border-violet-100 rounded-xl p-4 shadow-sm">
                                <div className="bg-violet-100 p-3 rounded-xl">
                                    <Play className="text-violet-600" size={25} />
                                </div>

                                <div>
                                    <h4 className="font-bold text-gray-900">
                                        Setup
                                    </h4>
                                    <p className="text-sm text-gray-500">
                                        Camera & Mic
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 bg-white border border-violet-100 rounded-xl p-4 shadow-sm">
                                <div className="bg-violet-100 p-3 rounded-xl">
                                    <MessageSquare className="text-violet-600" size={25} />
                                </div>

                                <div>
                                    <h4 className="font-bold text-gray-900">
                                        Answer
                                    </h4>
                                    <p className="text-sm text-gray-500">
                                        5 AI Questions
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 bg-white border border-violet-100 rounded-xl p-4 shadow-sm">
                                <div className="bg-violet-100 p-3 rounded-xl">
                                    <FileChartColumnIncreasing className="text-violet-600" size={25} />
                                </div>

                                <div>
                                    <h4 className="font-bold text-gray-900">
                                        Get Report
                                    </h4>
                                    <p className="text-sm text-gray-500">
                                        Detailed Feedback
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

                {/* RIGHT SECTION - WEBCAM */}
                <div className="bg-white border border-violet-100 rounded-2xl p-5 md:p-6 shadow-sm h-fit">

                    {/* Webcam Preview */}
                    <div className="relative bg-gray-100 rounded-xl overflow-hidden h-[280px] md:h-[360px] flex justify-center items-center">

                        {webCamEnabled ? (
                            <>
                                <Webcam
                                    mirrored
                                    audio={micEnabled}
                                    className="w-full h-full object-cover"
                                    videoConstraints={{
                                        facingMode: "user"
                                    }}
                                    onUserMedia={() => setWebCamEnabled(true)}
                                    onUserMediaError={(error) => {
                                        console.error("Webcam Error:", error);
                                        setWebCamEnabled(false);
                                    }}
                                />

                                <div className="absolute top-4 left-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
                                    Camera On
                                </div>

                                <button
                                    onClick={() => setWebCamEnabled(false)}
                                    className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-lg"
                                >
                                    <Maximize size={20} />
                                </button>

                                <div className="absolute bottom-5 flex items-center gap-3">

                                    <button
                                        onClick={() => setWebCamEnabled(false)}
                                        className="bg-gray-900/90 text-white p-4 rounded-full"
                                    >
                                        <Video size={22} />
                                    </button>

                                    <button
                                        onClick={() => setMicEnabled(!micEnabled)}
                                        className={`p-4 rounded-full text-white ${
                                            micEnabled
                                                ? "bg-gray-900/90"
                                                : "bg-red-600"
                                        }`}
                                    >
                                        <Mic size={22} />
                                    </button>

                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center text-gray-400">
                                <div className="bg-white p-8 rounded-full shadow-sm">
                                    <WebcamIcon size={65} strokeWidth={1.5} />
                                </div>

                                <p className="mt-4 font-semibold text-gray-600">
                                    Camera Preview
                                </p>

                                <p className="text-sm text-gray-400 mt-1">
                                    Enable your webcam to continue
                                </p>
                            </div>
                        )}

                    </div>

                    {/* Camera and Microphone Status */}
                    <div className="grid grid-cols-2 gap-4 mt-6">

                        <div>
                            <label className="flex items-center gap-2 font-semibold text-gray-800 mb-3">
                                <Video size={19} />
                                Camera
                            </label>

                            <div className="border border-gray-200 rounded-xl p-3 text-sm text-gray-600">
                                {webCamEnabled ? "HD Web Camera (Default)" : "Camera Disabled"}
                            </div>
                        </div>

                        <div>
                            <label className="flex items-center gap-2 font-semibold text-gray-800 mb-3">
                                <Mic size={19} />
                                Microphone
                            </label>

                            <div className="border border-gray-200 rounded-xl p-3 text-sm text-gray-600">
                                {micEnabled ? "Microphone Enabled" : "Microphone Muted"}
                            </div>
                        </div>

                    </div>

                    {/* Enable Webcam */}
                    {!webCamEnabled && (
                        <Button
                            onClick={() => setWebCamEnabled(true)}
                            variant="outline"
                            className="w-full mt-5 h-12 border-violet-300 text-violet-700 hover:bg-violet-50"
                        >
                            <WebcamIcon className="mr-2" size={20} />
                            Enable Webcam and Microphone
                        </Button>
                    )}

                    {/* Start Interview */}
                    <Link
                        href={`/dashboard/interview/${params.interviewId}/start`}
                        className="block mt-5"
                    >
                        <Button
                            disabled={!webCamEnabled}
                            className="w-full h-14 text-base font-bold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 rounded-xl shadow-md"
                        >
                            <Play className="mr-2" size={20} />
                            Start Interview
                            <ArrowRight className="ml-2" size={20} />
                        </Button>
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Interview;
