
"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Mic,
    MicOff,
    Video,
    VideoOff,
    Maximize,
    Circle,
    Signal
} from "lucide-react";

import moment from "moment";
import { useUser } from "@clerk/nextjs";
import useSpeechToText from "react-hook-speech-to-text";
import Webcam from "react-webcam";
import { toast } from "sonner";

function RecordAnswerSection({
    mockInterviewQuestion,
    activeIndex,
    interviewData
}) {

    const { user } = useUser();

    const [userAnswer, setUserAnswer] = useState("");
    const [loadingFeedback, setLoadingFeedback] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const [micEnabled, setMicEnabled] = useState(true);
    const [cameraEnabled, setCameraEnabled] = useState(true);

    const {
        isRecording,
        results,
        startSpeechToText,
        stopSpeechToText,
        setResults
    } = useSpeechToText({
        continuous: true,
        useLegacyResults: false
    });

    useEffect(() => {
        if (!results.length) return;

        const latest = results[results.length - 1];

        if (latest?.transcript) {
            setUserAnswer(prev => prev + " " + latest.transcript);
        }
    }, [results]);

    const safeJsonParse = (text) => {
        try {
            const cleanText = text.replace(/```json|```/g, "").trim();
            return JSON.parse(cleanText);
        } catch {
            return null;
        }
    };

    useEffect(() => {
        if (!isRecording && userAnswer.trim().length > 10) {
            generateFeedback(
                mockInterviewQuestion[activeIndex]?.question,
                userAnswer
            );
        }
    }, [isRecording]);

    const generateFeedback = async (question, answer) => {
        try {
            setLoadingFeedback(true);

            const res = await fetch("/api/feedback", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question,
                    answer
                })
            });

            const data = await res.json();

            if (!data.success) {
                throw new Error("Feedback generation failed");
            }

            const JsonFeedbackResp = safeJsonParse(
                JSON.stringify(data.data)
            );

            if (!JsonFeedbackResp) {
                toast.error("Feedback parse failed");
                return;
            }

            setFeedback(JsonFeedbackResp);
            toast.success("Feedback generated");

            const saveRes = await fetch("/api/user-answer", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    mockIdRef: interviewData?.mockId,
                    question,
                    correctAns:
                        mockInterviewQuestion[activeIndex]?.answer,
                    userAns: answer,
                    feedback: JsonFeedbackResp.feedback,
                    rating: JsonFeedbackResp.rating,
                    userEmail:
                        user?.primaryEmailAddress?.emailAddress,
                    createdAt: moment().format("DD-MM-YYYY")
                })
            });

            if (!saveRes.ok) {
                throw new Error("Answer saving failed");
            }

            toast.success("User answer saved successfully");

        } catch (err) {
            console.error(err);
            toast.error("Feedback failed");
        } finally {
            setLoadingFeedback(false);
        }
    };

    const SaveUserAnswer = () => {

        if (isRecording) {

            stopSpeechToText();

            if (userAnswer.trim().length < 10) {
                toast.warning(
                    "Your answer is too short. Can you record it again?"
                );
                return;
            }

            toast.success("User answer recorded successfully");

        } else {

            setUserAnswer("");
            setResults([]);
            startSpeechToText();

        }
    };

    const toggleFullscreen = () => {
        const element = document.getElementById("interview-webcam");

        if (!element) return;

        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            element.requestFullscreen?.();
        }
    };

    return (
        <div className="bg-white border border-violet-200 rounded-[24px] p-5 md:p-6 shadow-[0_8px_35px_rgba(109,40,217,0.07)] mt-5">

            {/* Webcam Preview */}
            <div
                id="interview-webcam"
                className="relative w-full h-[280px] sm:h-[350px] lg:h-[360px] bg-gray-900 rounded-2xl overflow-hidden"
            >

                {cameraEnabled ? (
                    <Webcam
                        mirrored
                        audio={micEnabled}
                        className="w-full h-full object-cover"
                        videoConstraints={{
                            facingMode: "user"
                        }}
                        onUserMediaError={(error) => {
                            console.error(error);
                            setCameraEnabled(false);
                            toast.error("Camera access failed");
                        }}
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white">
                        <VideoOff size={65} className="text-gray-400" />
                        <p className="mt-4 font-semibold">
                            Camera is Off
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                            Enable camera to see your preview
                        </p>
                    </div>
                )}

                {/* Camera Status */}
                <div className="absolute top-4 left-4 bg-black/75 text-white rounded-full px-4 py-2 flex items-center gap-2 text-sm font-semibold">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                        cameraEnabled ? "bg-green-500" : "bg-red-500"
                    }`}></span>
                    {cameraEnabled ? "Camera On" : "Camera Off"}
                </div>

                {/* Fullscreen */}
                <button
                    onClick={toggleFullscreen}
                    className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white p-3 rounded-xl transition"
                    title="Fullscreen"
                >
                    <Maximize size={20} />
                </button>

                {/* Camera Controls */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3">

                    <button
                        onClick={() => setCameraEnabled(!cameraEnabled)}
                        className={`p-4 rounded-full text-white transition ${
                            cameraEnabled
                                ? "bg-black/80 hover:bg-black"
                                : "bg-red-600"
                        }`}
                        title="Toggle Camera"
                    >
                        {cameraEnabled ? (
                            <Video size={23} />
                        ) : (
                            <VideoOff size={23} />
                        )}
                    </button>

                    <button
                        onClick={() => setMicEnabled(!micEnabled)}
                        className={`p-4 rounded-full text-white transition ${
                            micEnabled
                                ? "bg-black/80 hover:bg-black"
                                : "bg-red-600"
                        }`}
                        title="Toggle Microphone"
                    >
                        {micEnabled ? (
                            <Mic size={23} />
                        ) : (
                            <MicOff size={23} />
                        )}
                    </button>

                    <div className="p-4 rounded-full bg-black/80 text-green-400">
                        <Signal size={23} />
                    </div>

                </div>

            </div>

            {/* Recording Section */}
            <div className="flex flex-wrap items-center justify-center gap-5 mt-8">

                {/* Left Waveform */}
                <div className="hidden sm:flex items-center gap-1">
                    {[12, 20, 30, 42, 28, 18, 35, 24].map(
                        (height, index) => (
                            <div
                                key={index}
                                className={`w-1.5 rounded-full ${
                                    isRecording
                                        ? "bg-red-400 animate-pulse"
                                        : "bg-violet-300"
                                }`}
                                style={{ height: `${height}px` }}
                            />
                        )
                    )}
                </div>

                {/* Record Button */}
                <Button
                    onClick={SaveUserAnswer}
                    disabled={loadingFeedback || !cameraEnabled}
                    className={`h-16 px-10 rounded-full text-white text-lg font-bold shadow-xl transition-all duration-300 ${
                        isRecording
                            ? "bg-red-600 hover:bg-red-700 shadow-red-200"
                            : "bg-gradient-to-r from-violet-600 to-purple-800 hover:from-violet-700 hover:to-purple-900 shadow-violet-200"
                    }`}
                >
                    {isRecording ? (
                        <>
                            <span className="w-3 h-3 rounded-full bg-white animate-pulse mr-3"></span>
                            Stop Recording
                        </>
                    ) : (
                        <>
                            <Circle
                                size={22}
                                fill="red"
                                className="text-white mr-3"
                            />
                            Record Answer
                        </>
                    )}
                </Button>

                {/* Right Waveform */}
                <div className="hidden sm:flex items-center gap-1">
                    {[24, 35, 18, 28, 42, 30, 20, 12].map(
                        (height, index) => (
                            <div
                                key={index}
                                className={`w-1.5 rounded-full ${
                                    isRecording
                                        ? "bg-red-400 animate-pulse"
                                        : "bg-violet-300"
                                }`}
                                style={{ height: `${height}px` }}
                            />
                        )
                    )}
                </div>

            </div>

            {/* Recording Feedback Status */}
            {loadingFeedback && (
                <p className="text-center text-violet-600 text-sm font-medium mt-5">
                    Generating your AI feedback...
                </p>
            )}

        </div>
    );
}

export default RecordAnswerSection;
