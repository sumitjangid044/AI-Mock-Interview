
"use client";

import { useState } from "react";
import CategorySection from "./_components/CategorySection";
import QuestionsView from "./_components/QuestionsView";

export default function QuestionsPage() {
    const [category, setCategory] = useState(null);
    const [experience, setExperience] = useState("All levels");

    return (
        <div className="flex w-full h-[calc(100vh-73px)] overflow-hidden bg-[#f8f7fc]">

            {/* LEFT CATEGORY SIDEBAR */}
            <aside className="w-[300px] min-w-[300px] h-full border-r border-gray-200 bg-white overflow-y-auto scrollbar-hide">
                <CategorySection
                    category={category}
                    setCategory={setCategory}
                    experience={experience}
                    setExperience={setExperience}
                />
            </aside>

            {/* RIGHT QUESTIONS SECTION */}
            <main className="flex-1 min-w-0 h-full overflow-y-auto scrollbar-hide px-6 pt-3 pb-6 md:px-8 md:pt-4 md:pb-8">

                {category ? (
                    <QuestionsView
                        category={category}
                        experience={experience}
                    />
                ) : (
                    <div className="min-h-full bg-white border border-gray-200 rounded-2xl flex items-center justify-center text-center p-8">

                        <div className="max-w-lg">
                            <div className="w-20 h-20 rounded-2xl bg-purple-100 flex items-center justify-center text-4xl mx-auto mb-5">
                                📚
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900 mb-3">
                                Explore Questions
                            </h2>

                            <p className="text-gray-500 leading-7">
                                Search any course, class, subject, degree or
                                profession. Get AI-generated interview and
                                practice questions with detailed answers.
                            </p>

                            <p className="mt-5 text-purple-600 font-semibold">
                                ✨ Search anything to get started
                            </p>
                        </div>

                    </div>
                )}

            </main>
        </div>
    );
}
