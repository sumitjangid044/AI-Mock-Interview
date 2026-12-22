
"use client";

import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import {
    Search,
    ChevronDown,
    Check,
    BookOpen,
    Sparkles,
    SlidersHorizontal,
    Loader2,
    WandSparkles,
    X
} from "lucide-react";

export default function QuestionsView({ category, experience }) {
    const [topics, setTopics] = useState([]);
    const [topic, setTopic] = useState("All Topics");
    const [topicSearch, setTopicSearch] = useState("");
    const [topicOpen, setTopicOpen] = useState(false);

    const topicDropdownRef = useRef(null);

    const [difficulty, setDifficulty] = useState("All Difficulty");
    const [questionSearch, setQuestionSearch] = useState("");

    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [loadingAnswer, setLoadingAnswer] = useState("");

    const [loadingTopics, setLoadingTopics] = useState(false);
    const [loadingQuestions, setLoadingQuestions] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);

    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(false);
    const [error, setError] = useState("");

    // Close dropdown when clicking outside or pressing Escape.
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                topicDropdownRef.current &&
                !topicDropdownRef.current.contains(event.target)
            ) {
                setTopicOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setTopicOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Filter topics locally.
    const filteredTopics = useMemo(() => {
        const search = topicSearch.trim().toLowerCase();

        if (!search) return topics;

        return topics.filter(item =>
            item.toLowerCase().includes(search)
        );
    }, [topics, topicSearch]);

    // Load AI-generated topics whenever the role changes.
    useEffect(() => {
        if (!category?.trim()) {
            setTopics([]);
            setTopic("All Topics");
            return;
        }

        let active = true;

        const fetchInitialTopics = async () => {
            setLoadingTopics(true);
            setTopics([]);
            setTopic("All Topics");
            setTopicSearch("");
            setTopicOpen(false);
            setQuestions([]);
            setAnswers({});
            setOffset(0);
            setHasMore(false);
            setError("");

            try {
                const response = await fetch("/api/get-topics", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        role: category,
                        searchTerm: ""
                    })
                });

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.error || "Unable to load topics"
                    );
                }

                if (active) {
                    setTopics(
                        Array.isArray(data.topics)
                            ? data.topics
                            : []
                    );
                }
            } catch (err) {
                if (active) {
                    setError(
                        err.message || "Unable to load topics"
                    );
                }
            } finally {
                if (active) {
                    setLoadingTopics(false);
                }
            }
        };

        fetchInitialTopics();

        return () => {
            active = false;
        };
    }, [category]);

    // Generate additional topics using topic search.
    const generateRelatedTopics = async () => {
        const search = topicSearch.trim();

        if (!search) {
            setError("Enter a topic to generate related topics.");
            return;
        }

        setError("");
        setLoadingTopics(true);

        try {
            const response = await fetch("/api/get-topics", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    role: category || "",
                    searchTerm: search
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.error || "Unable to generate topics"
                );
            }

            const generatedTopics = Array.isArray(data.topics)
                ? data.topics
                : [];

            setTopics(previous => {
                const combined = [...previous, ...generatedTopics];

                return [
                    ...new Map(
                        combined
                            .filter(item =>
                                typeof item === "string" && item.trim()
                            )
                            .map(item => [
                                item.trim().toLowerCase(),
                                item.trim()
                            ])
                    ).values()
                ];
            });

            if (generatedTopics.length === 0) {
                setError(
                    "No related topics were generated. Try another search."
                );
            }
        } catch (err) {
            setError(
                err.message || "Unable to generate topics"
            );
        } finally {
            setLoadingTopics(false);
        }
    };

    // Fetch questions.
    const fetchQuestions = useCallback(async ({
        requestedOffset = 0,
        loadMore = false,
        selectedTopic = topic,
        selectedDifficulty = difficulty,
        searchTerm = questionSearch
    } = {}) => {
        const cleanSearch = searchTerm.trim();

        if (!category?.trim() && !cleanSearch && !selectedTopic) {
            setError("Select a role or enter a search query.");
            return;
        }

        setError("");

        if (loadMore) {
            setLoadingMore(true);
        } else {
            setLoadingQuestions(true);
            setQuestions([]);
            setAnswers({});
            setOffset(0);
            setHasMore(false);
        }

        try {
            const response = await fetch("/api/get-questions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    category: category || "",
                    experience: experience || "",
                    topic: selectedTopic || "All Topics",
                    difficulty: selectedDifficulty || "All Difficulty",
                    searchTerm: cleanSearch,
                    offset: requestedOffset
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.error || "Failed to generate questions"
                );
            }

            const newQuestions = Array.isArray(data.questions)
                ? data.questions
                : [];

            setQuestions(previous => {
                if (!loadMore) return newQuestions;

                const existing = new Set(
                    previous.map(item =>
                        item.question?.trim().toLowerCase()
                    )
                );

                const uniqueNewQuestions = newQuestions.filter(item => {
                    const key = item.question?.trim().toLowerCase();

                    if (!key || existing.has(key)) return false;

                    existing.add(key);
                    return true;
                });

                return [...previous, ...uniqueNewQuestions];
            });

            setOffset(requestedOffset);
            setHasMore(Boolean(data.hasMore));

        } catch (err) {
            setError(
                err.message || "Failed to generate questions"
            );
        } finally {
            setLoadingQuestions(false);
            setLoadingMore(false);
        }
    }, [
        category,
        experience,
        topic,
        difficulty,
        questionSearch
    ]);

    // Search questions.
    const handleSearch = () => {
        fetchQuestions({
            requestedOffset: 0,
            loadMore: false,
            searchTerm: questionSearch
        });
    };

    // Select topic.
    const selectTopic = (value) => {
        setTopic(value);
        setTopicOpen(false);
        setTopicSearch("");

        fetchQuestions({
            requestedOffset: 0,
            loadMore: false,
            selectedTopic: value
        });
    };

    // Change difficulty.
    const handleDifficultyChange = (value) => {
        setDifficulty(value);

        fetchQuestions({
            requestedOffset: 0,
            loadMore: false,
            selectedDifficulty: value
        });
    };

    // Generate or hide an AI answer.
    const generateAnswer = async (question) => {
        const questionText = question.question;

        if (answers[questionText]) {
            setAnswers(previous => {
                const updated = { ...previous };
                delete updated[questionText];
                return updated;
            });

            return;
        }

        setLoadingAnswer(questionText);
        setError("");

        try {
            const response = await fetch("/api/generate-answer", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: questionText,
                    category: category || "",
                    experience: experience || "",
                    topic,
                    difficulty
                })
            });

            const data = await response.json();

            if (!response.ok || !data.answer) {
                throw new Error(
                    data.error || "Unable to generate answer"
                );
            }

            setAnswers(previous => ({
                ...previous,
                [questionText]: data.answer
            }));

        } catch (err) {
            setError(
                err.message || "Unable to generate answer"
            );
        } finally {
            setLoadingAnswer("");
        }
    };

    // Load more questions.
    const loadMoreQuestions = () => {
        fetchQuestions({
            requestedOffset: offset + 5,
            loadMore: true
        });
    };

    return (
        <div className="w-full min-w-0">

            {/* SEARCH QUESTIONS */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">

                <div className="flex flex-col sm:flex-row gap-3">

                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-violet-500" />

                        <input
                            type="text"
                            value={questionSearch}
                            onChange={event =>
                                setQuestionSearch(event.target.value)
                            }
                            onKeyDown={event => {
                                if (event.key === "Enter") {
                                    handleSearch();
                                }
                            }}
                            placeholder="Search any topic, technology, subject, course or question..."
                            className="w-full h-12 pl-12 pr-4 border border-gray-200 rounded-xl outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={handleSearch}
                        disabled={loadingQuestions}
                        className="px-7 h-12 rounded-xl text-white font-semibold bg-gradient-to-r from-violet-600 to-purple-600 hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                        {loadingQuestions ? (
                            <Loader2
                                size={18}
                                className="animate-spin"
                            />
                        ) : (
                            <Search size={18} />
                        )}

                        Search
                    </button>
                </div>

                {/* FILTERS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">

                    {/* ROLE */}
                    <div>
                        <label className="text-sm font-medium text-gray-600 mb-2 block">
                            Role / Field
                        </label>

                        <div className="h-11 px-4 border rounded-xl bg-gray-50 flex items-center gap-2">
                            <BookOpen
                                size={17}
                                className="text-violet-600 shrink-0"
                            />

                            <span className="font-medium text-sm truncate">
                                {category || "Any field"}
                            </span>
                        </div>
                    </div>

                    {/* TOPIC DROPDOWN */}
                    <div
                        className="relative"
                        ref={topicDropdownRef}
                    >
                        <label className="text-sm font-medium text-gray-600 mb-2 block">
                            Topic
                        </label>

                        <button
                            type="button"
                            onClick={() =>
                                setTopicOpen(previous => !previous)
                            }
                            className="w-full h-11 px-4 border border-gray-200 rounded-xl flex items-center justify-between hover:border-violet-500 bg-white"
                        >
                            <span className="flex items-center gap-2 min-w-0">
                                <BookOpen
                                    size={17}
                                    className="text-violet-600 shrink-0"
                                />

                                <span className="text-sm truncate">
                                    {topic}
                                </span>
                            </span>

                            {loadingTopics ? (
                                <Loader2
                                    size={17}
                                    className="animate-spin shrink-0"
                                />
                            ) : topicOpen ? (
                                <X size={17} />
                            ) : (
                                <ChevronDown size={17} />
                            )}
                        </button>

                        {topicOpen && (
                            <div className="absolute top-full mt-2 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-2">

                                <div className="relative mb-2">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

                                    <input
                                        type="text"
                                        value={topicSearch}
                                        onChange={event =>
                                            setTopicSearch(event.target.value)
                                        }
                                        onKeyDown={event => {
                                            if (event.key === "Enter") {
                                                event.preventDefault();
                                                generateRelatedTopics();
                                            }
                                        }}
                                        placeholder="Search or generate any topic..."
                                        className="w-full h-10 pl-9 pr-3 border rounded-lg text-sm outline-none focus:border-violet-500"
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={generateRelatedTopics}
                                    disabled={
                                        loadingTopics ||
                                        !topicSearch.trim()
                                    }
                                    className="w-full mb-2 px-3 py-2.5 rounded-lg bg-violet-50 text-violet-700 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-violet-100 disabled:opacity-50"
                                >
                                    {loadingTopics ? (
                                        <Loader2
                                            size={16}
                                            className="animate-spin"
                                        />
                                    ) : (
                                        <WandSparkles size={16} />
                                    )}

                                    Generate Related Topics
                                </button>

                                <div className="max-h-64 overflow-y-auto">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            selectTopic("All Topics")
                                        }
                                        className="w-full px-3 py-2.5 flex justify-between items-center text-sm rounded-lg hover:bg-violet-50"
                                    >
                                        All Topics

                                        {topic === "All Topics" && (
                                            <Check
                                                size={16}
                                                className="text-violet-600"
                                            />
                                        )}
                                    </button>

                                    {filteredTopics.map((item, index) => (
                                        <button
                                            type="button"
                                            key={`${item}-${index}`}
                                            onClick={() =>
                                                selectTopic(item)
                                            }
                                            className="w-full px-3 py-2.5 flex justify-between items-center text-left text-sm rounded-lg hover:bg-violet-50"
                                        >
                                            <span>{item}</span>

                                            {topic === item && (
                                                <Check
                                                    size={16}
                                                    className="text-violet-600 shrink-0"
                                                />
                                            )}
                                        </button>
                                    ))}

                                    {topicSearch.trim() && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                selectTopic(topicSearch.trim())
                                            }
                                            className="w-full p-3 mt-1 text-left text-sm rounded-lg bg-violet-50 text-violet-700"
                                        >
                                            <span className="font-semibold">
                                                Use "{topicSearch.trim()}"
                                            </span>

                                            <span className="block text-xs mt-1">
                                                Generate questions for this custom topic
                                            </span>
                                        </button>
                                    )}

                                    {!loadingTopics &&
                                        filteredTopics.length === 0 &&
                                        !topicSearch.trim() && (
                                            <p className="p-3 text-sm text-gray-400">
                                                No topics available
                                            </p>
                                        )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* DIFFICULTY */}
                    <div>
                        <label className="text-sm font-medium text-gray-600 mb-2 block">
                            Difficulty
                        </label>

                        <div className="relative">
                            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-600 pointer-events-none" />

                            <select
                                value={difficulty}
                                onChange={event =>
                                    handleDifficultyChange(event.target.value)
                                }
                                className="w-full h-11 pl-10 pr-4 border border-gray-200 rounded-xl bg-white outline-none focus:border-violet-500 appearance-none cursor-pointer text-sm"
                            >
                                <option value="All Difficulty">
                                    All Difficulty
                                </option>

                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>

                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-500" />
                        </div>
                    </div>
                </div>
            </div>

            {/* QUESTIONS HEADING */}
            <div className="mt-6 mb-4 flex items-center justify-between flex-wrap gap-3">

                <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        Generated Questions
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        {category || "Any field"} · {topic} · {difficulty}

                        {questionSearch.trim() &&
                            ` · Search: ${questionSearch.trim()}`}
                    </p>
                </div>

                <span className="text-sm font-medium text-violet-600">
                    {questions.length} Questions
                </span>
            </div>

            {/* ERROR */}
            {error && (
                <div className="mb-4 p-4 rounded-xl border border-red-200 bg-red-50 text-red-600 text-sm flex items-start justify-between gap-3">

                    <span>{error}</span>

                    <button
                        type="button"
                        onClick={() => setError("")}
                        className="shrink-0"
                        aria-label="Dismiss error"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* INITIAL STATE */}
            {!questions.length && !loadingQuestions && (
                <div className="bg-white border border-gray-200 rounded-2xl min-h-[300px] flex flex-col items-center justify-center text-center p-8">

                    <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mb-4">
                        <Sparkles className="w-8 h-8 text-violet-600" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900">
                        Explore {category || "Any Subject"} Questions
                    </h3>

                    <p className="text-gray-500 text-sm mt-2 max-w-md">
                        Select a topic and difficulty, or search any subject,
                        technology, profession or course to generate relevant
                        AI-powered questions.
                    </p>

                    <button
                        type="button"
                        onClick={handleSearch}
                        className="mt-5 px-5 py-2.5 bg-violet-600 text-white rounded-lg text-sm font-semibold hover:bg-violet-700"
                    >
                        Generate Questions
                    </button>
                </div>
            )}

            {/* LOADING */}
            {loadingQuestions && !questions.length && (
                <div className="bg-white rounded-xl border p-10 text-center">

                    <Loader2 className="w-8 h-8 text-violet-600 animate-spin mx-auto" />

                    <p className="mt-3 text-gray-600">
                        Generating relevant questions...
                    </p>
                </div>
            )}

            {/* QUESTIONS */}
            <div className="space-y-4">

                {questions.map((item, index) => {
                    const questionText = item.question;
                    const isAnswerLoading =
                        loadingAnswer === questionText;

                    return (
                        <div
                            key={`${questionText}-${index}`}
                            className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow"
                        >
                            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">

                                <div className="flex-1 min-w-0">

                                    <p className="font-semibold text-gray-900 leading-relaxed">
                                        Q{index + 1}. {questionText}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-3">

                                        {category && (
                                            <span className="text-xs px-3 py-1 rounded-full bg-violet-100 text-violet-700">
                                                {category}
                                            </span>
                                        )}

                                        <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                                            {topic === "All Topics"
                                                ? "General"
                                                : topic}
                                        </span>

                                        <span className="text-xs px-3 py-1 rounded-full bg-orange-100 text-orange-700">
                                            {item.difficulty || difficulty}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => generateAnswer(item)}
                                    disabled={Boolean(loadingAnswer)}
                                    className="shrink-0 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-medium hover:shadow-lg disabled:opacity-60 flex items-center gap-2"
                                >
                                    {isAnswerLoading ? (
                                        <>
                                            <Loader2
                                                size={15}
                                                className="animate-spin"
                                            />
                                            Generating...
                                        </>
                                    ) : answers[questionText] ? (
                                        "Hide Answer"
                                    ) : (
                                        "Show Answer"
                                    )}
                                </button>
                            </div>

                            {answers[questionText] && (
                                <div className="mt-5 p-4 bg-violet-50 border border-violet-100 rounded-xl">

                                    <div className="flex items-center gap-2 font-semibold text-violet-800 mb-2">
                                        <Check size={17} />
                                        Answer
                                    </div>

                                    <p className="text-sm text-gray-700 whitespace-pre-line leading-7">
                                        {answers[questionText]}
                                    </p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* LOAD MORE */}
            {hasMore && questions.length > 0 && (
                <div className="text-center mt-6">

                    <button
                        type="button"
                        onClick={loadMoreQuestions}
                        disabled={loadingMore || loadingQuestions}
                        className="px-6 py-3 rounded-xl border border-violet-200 text-violet-700 font-semibold hover:bg-violet-50 disabled:opacity-60"
                    >
                        {loadingMore ? (
                            <span className="flex items-center gap-2">
                                <Loader2
                                    size={17}
                                    className="animate-spin"
                                />
                                Loading...
                            </span>
                        ) : (
                            "Load More Questions"
                        )}
                    </button>
                </div>
            )}
        </div>
    );
}
