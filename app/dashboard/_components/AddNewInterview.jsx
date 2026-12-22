
"use client";

import React, { useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
    LoaderCircle,
    Plus,
    ArrowRight,
    Sparkles,
    Mic,
    BriefcaseBusiness,
    Code2,
    ChartNoAxesColumnIncreasing,
    Info,
    ClipboardList
} from "lucide-react";

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

function AddNewInterview() {

    const [openDialog, setOpenDialog] = useState(false);
    const [jobPosition, setJobPosition] = useState("");
    const [jobDesc, setJobDesc] = useState("");
    const [jobExperience, setJobExperience] = useState("");
    const [loading, setLoading] = useState(false);

    const { user } = useUser();
    const router = useRouter();

    const onSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);

        try {
            const res = await fetch("/api/generate-interview", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    jobPosition,
                    jobDesc,
                    jobExperience,
                    createdBy: user?.primaryEmailAddress?.emailAddress,
                }),
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                alert(data.error || "Unable to create interview");
                return;
            }

            setOpenDialog(false);

            alert("Interview Created Successfully!");

            router.push("/dashboard/interview/" + data.mockId);

        } catch (error) {
            console.error("Interview Creation Error:", error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">

            {/* Create Interview Button */}

            <Button
                type="button"
                onClick={() => setOpenDialog(true)}
                className="
                    w-full h-11
                    rounded-xl
                    bg-gradient-to-r from-indigo-600 to-purple-600
                    hover:from-indigo-700 hover:to-purple-700
                    text-white font-semibold
                    shadow-md shadow-indigo-200
                    transition-all
                "
            >
                <Plus size={18} className="mr-2" />
                Create Interview
                <ArrowRight size={17} className="ml-2" />
            </Button>


            {/* Interview Dialog */}

            <Dialog open={openDialog} onOpenChange={setOpenDialog}>

                <DialogContent
                    className="
                        w-[95%] sm:max-w-[620px]
                        max-h-[90vh]
                        overflow-y-auto
                        p-0
                        gap-0
                        rounded-2xl
                        border border-indigo-100
                        bg-white
                        shadow-2xl
                    "
                >

                    {/* Header */}

                    <div className="
                        relative overflow-hidden
                        px-6 sm:px-9
                        py-7 sm:py-8
                        bg-gradient-to-r
                        from-[#f0eaff]
                        via-[#f3eaff]
                        to-[#e9eaff]
                        border-b border-purple-100
                    ">

                        {/* Decorative Background */}

                        <div className="
                            absolute -right-10 -top-16
                            w-48 h-48
                            rounded-full
                            bg-purple-300/20
                        " />

                        <div className="
                            absolute right-12 bottom-[-65px]
                            w-36 h-36
                            rounded-full
                            bg-indigo-300/20
                        " />

                        <div className="relative z-10 flex items-center gap-5">

                            {/* Mic Icon */}

                            <div className="
                                w-16 h-16 sm:w-20 sm:h-20
                                shrink-0
                                rounded-2xl
                                bg-gradient-to-br
                                from-indigo-500
                                to-purple-600
                                flex items-center justify-center
                                shadow-lg shadow-purple-300/50
                            ">
                                <Mic
                                    size={38}
                                    className="text-white"
                                />
                            </div>

                            {/* Heading */}

                            <div className="min-w-0">

                                <div className="
                                    inline-flex items-center gap-1.5
                                    px-3 py-1
                                    rounded-full
                                    bg-purple-200/70
                                    text-purple-700
                                    text-xs font-bold
                                    mb-2
                                ">
                                    <Sparkles size={13} />
                                    AI Powered
                                </div>

                                <DialogHeader className="text-left space-y-1">

                                    <DialogTitle className="
                                        text-xl sm:text-2xl
                                        font-extrabold
                                        text-[#172044]
                                    ">
                                        Create AI Interview
                                    </DialogTitle>

                                    <DialogDescription className="
                                        text-xs sm:text-sm
                                        text-gray-600
                                        leading-relaxed
                                        max-w-md
                                    ">
                                        Generate a personalized mock interview
                                        with AI based on your job role,
                                        skills, and experience.
                                    </DialogDescription>

                                </DialogHeader>

                            </div>

                            {/* Decorative Clipboard */}

                            <div className="
                                hidden sm:flex
                                ml-auto
                                w-16 h-16
                                items-center justify-center
                                text-indigo-500
                                rotate-6
                            ">
                                <ClipboardList size={58} />
                            </div>

                        </div>

                    </div>


                    {/* Form */}

                    <form onSubmit={onSubmit} className="px-6 sm:px-9 py-6 sm:py-7">

                        <div className="space-y-5">


                            {/* Job Role */}

                            <div>

                                <label className="
                                    flex items-center gap-2
                                    text-sm font-bold
                                    text-[#172044]
                                    mb-2
                                ">

                                    <BriefcaseBusiness
                                        size={19}
                                        className="text-indigo-500"
                                    />

                                    Job Role / Job Position

                                    <span className="text-red-500">*</span>

                                </label>

                                <Input
                                    placeholder="e.g. React Developer, Software Engineer, Full Stack Developer"
                                    required
                                    value={jobPosition}
                                    onChange={(e) => setJobPosition(e.target.value)}
                                    className="
                                        h-11
                                        rounded-lg
                                        border-gray-200
                                        focus-visible:ring-2
                                        focus-visible:ring-purple-300
                                        focus-visible:border-purple-400
                                        text-sm
                                    "
                                />

                            </div>


                            {/* Job Description */}

                            <div>

                                <label className="
                                    flex items-center gap-2
                                    text-sm font-bold
                                    text-[#172044]
                                    mb-2
                                ">

                                    <Code2
                                        size={19}
                                        className="text-indigo-500"
                                    />

                                    Job Description / Tech Stack

                                    <span className="text-red-500">*</span>

                                </label>

                                <Textarea
                                    placeholder="Describe the role, responsibilities, and technologies (e.g. React, Next.js, Node.js, MongoDB, Tailwind CSS)..."
                                    required
                                    maxLength={500}
                                    value={jobDesc}
                                    onChange={(e) => setJobDesc(e.target.value)}
                                    className="
                                        min-h-[105px]
                                        resize-y
                                        rounded-lg
                                        border-gray-200
                                        focus-visible:ring-2
                                        focus-visible:ring-purple-300
                                        focus-visible:border-purple-400
                                        text-sm
                                        leading-relaxed
                                    "
                                />

                                <div className="flex items-center justify-between mt-2">

                                    <div className="
                                        flex items-center gap-1.5
                                        text-xs text-gray-500
                                    ">
                                        <Info size={13} />
                                        Include key skills, tools, and technologies.
                                    </div>

                                    <span className="
                                        text-xs text-gray-500
                                        tabular-nums
                                    ">
                                        {jobDesc.length} / 500
                                    </span>

                                </div>

                            </div>


                            {/* Experience */}

                            <div>

                                <label className="
                                    flex items-center gap-2
                                    text-sm font-bold
                                    text-[#172044]
                                    mb-2
                                ">

                                    <ChartNoAxesColumnIncreasing
                                        size={19}
                                        className="text-indigo-500"
                                    />

                                    Years of Experience

                                    <span className="text-red-500">*</span>

                                </label>

                                <select
                                    required
                                    value={jobExperience}
                                    onChange={(e) => setJobExperience(e.target.value)}
                                    className="
                                        w-full h-11
                                        px-3
                                        rounded-lg
                                        border border-gray-200
                                        bg-white
                                        text-sm text-gray-700
                                        outline-none
                                        focus:border-purple-400
                                        focus:ring-2
                                        focus:ring-purple-200
                                        cursor-pointer
                                    "
                                >

                                    <option value="" disabled>
                                        Select experience
                                    </option>

                                    <option value="0">Fresher (0 Years)</option>
                                    <option value="1">1 Year</option>
                                    <option value="2">2 Years</option>
                                    <option value="3">3 Years</option>
                                    <option value="4">4 Years</option>
                                    <option value="5">5 Years</option>
                                    <option value="6">6 Years</option>
                                    <option value="7">7 Years</option>
                                    <option value="8">8 Years</option>
                                    <option value="9">9 Years</option>
                                    <option value="10">10+ Years</option>

                                </select>

                                <div className="
                                    flex items-center gap-1.5
                                    text-xs text-gray-500
                                    mt-2
                                ">
                                    <Info size={13} />
                                    Choose your total professional experience in this role or domain.
                                </div>

                            </div>

                        </div>


                        {/* Footer */}

                        <div className="
                            mt-7 pt-5
                            border-t border-gray-100
                            flex flex-col sm:flex-row
                            items-center justify-between
                            gap-4
                        ">

                            <div className="
                                flex items-center gap-2
                                text-xs sm:text-sm
                                text-gray-500
                            ">

                                <Sparkles
                                    size={17}
                                    className="text-purple-500 shrink-0"
                                />

                                Get tailored interview questions and real-time practice.

                            </div>


                            <div className="
                                flex items-center justify-end
                                gap-3 w-full sm:w-auto
                            ">

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setOpenDialog(false)}
                                    disabled={loading}
                                    className="
                                        h-10 px-5
                                        rounded-lg
                                        border-gray-200
                                        text-gray-700
                                        hover:bg-gray-50
                                    "
                                >
                                    Cancel
                                </Button>


                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="
                                        h-10 px-5
                                        rounded-lg
                                        bg-gradient-to-r
                                        from-indigo-600
                                        to-purple-600
                                        hover:from-indigo-700
                                        hover:to-purple-700
                                        text-white
                                        font-semibold
                                        shadow-md
                                        shadow-purple-200
                                        transition-all
                                    "
                                >

                                    {loading ? (
                                        <>
                                            <LoaderCircle
                                                size={17}
                                                className="animate-spin mr-2"
                                            />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles
                                                size={16}
                                                className="mr-2"
                                            />
                                            Generate Interview
                                        </>
                                    )}

                                </Button>

                            </div>

                        </div>

                    </form>

                </DialogContent>

            </Dialog>

        </div>
    );
}

export default AddNewInterview;
