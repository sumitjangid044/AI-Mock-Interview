"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const API_URL = "/api/coding";

const icons = {
  "Computer Science": "⌘",
  Electronics: "▦",
  Electrical: "ϟ",
  Mechanical: "⚙",
  DSA: "▱",
};

function normalizeTopic(item) {
  if (typeof item === "string") return item;

  if (item && typeof item === "object") {
    const value = item.name ?? item.title ?? "";
    return typeof value === "string" ? value : String(value);
  }

  return "";
}

function toSafeText(value) {
  if (value === null || value === undefined) return "";

  if (typeof value === "string") return value;

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(toSafeText).filter(Boolean).join("\n");
  }

  if (typeof value === "object") {
    const nestedValue =
      value.code ??
      value.content ??
      value.text ??
      value.source ??
      value.value;

    if (nestedValue !== undefined && nestedValue !== value) {
      return toSafeText(nestedValue);
    }

    try {
      return JSON.stringify(value, null, 2);
    } catch {
      return String(value);
    }
  }

  return String(value);
}

function normalizeAnswerResult(value, mode = "answer") {
  const raw =
    value && typeof value === "object" && !Array.isArray(value)
      ? value
      : {};

  const result = {
    approach: toSafeText(raw.approach),
    analysis: toSafeText(raw.analysis),
    code: toSafeText(raw.code ?? raw.solution ?? raw.output),
    complexity: toSafeText(raw.complexity),
    explanation: toSafeText(raw.explanation),
    hints: Array.isArray(raw.hints)
      ? raw.hints.map(toSafeText).filter(Boolean)
      : raw.hints
        ? [toSafeText(raw.hints)].filter(Boolean)
        : [],
  };

  if (mode === "assistant" && !result.analysis) {
    result.analysis = result.approach;
  }

  if (mode === "assistant" && !result.approach) {
    result.approach = result.analysis;
  }

  return result;
}

// Reusable Sample Input / Output preview
function SamplePreview({ title, value }) {
  const [expanded, setExpanded] = useState(false);
  const sampleText = toSafeText(value);

  if (!sampleText.trim()) return null;

  return (
    <div className="min-w-0 rounded-lg bg-gray-50 p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-gray-600">
          {title}
        </p>

        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          className="shrink-0 text-xs font-semibold text-purple-600 hover:text-purple-800"
        >
          {expanded ? "Show Less ↑" : "View Full ↓"}
        </button>
      </div>

      <pre
        className={`coding-hide-scrollbar w-full min-w-0 overflow-x-hidden whitespace-pre-wrap break-words [overflow-wrap:anywhere] rounded-md text-xs leading-5 text-gray-700 ${
          expanded
            ? "max-h-56 overflow-y-auto"
            : "max-h-14 overflow-hidden"
        }`}
      >
        {sampleText}
      </pre>
    </div>
  );
}

export default function CodingPage() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState("");

  const [questions, setQuestions] = useState([]);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const [activeTab, setActiveTab] = useState("questions");
  const [difficulty, setDifficulty] = useState("All Levels");

  const [categorySearch, setCategorySearch] = useState("");
  const [topicSearch, setTopicSearch] = useState("");
  const [questionSearch, setQuestionSearch] = useState("");

  const [showAllCategories, setShowAllCategories] = useState(false);

  const [answer, setAnswer] = useState(null);
  const [assistantResult, setAssistantResult] = useState(null);

  const [runtimes, setRuntimes] = useState([]);
  const [language, setLanguage] = useState("");

  const [code, setCode] = useState("");
  const [stdin, setStdin] = useState("");
  const [output, setOutput] = useState("");
  const [stderr, setStderr] = useState("");

  const [loading, setLoading] = useState(false);
  const [compilerLoading, setCompilerLoading] = useState(false);

  const [error, setError] = useState("");

  const requestAPI = useCallback(async (payload = null, method = "POST") => {
    const response = await fetch(API_URL, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      ...(payload ? { body: JSON.stringify(payload) } : {}),
      cache: "no-store",
    });

    const responseText = await response.text();

    let data;

    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      throw new Error(
        `Coding API returned an invalid response (HTTP ${response.status}).`
      );
    }

    if (!response.ok || data.success === false) {
      throw new Error(
        data.error || `Request failed with HTTP ${response.status}`
      );
    }

    return data;
  }, []);

  const loadInitialData = useCallback(async () => {
    try {
      setError("");

      const [categoryData, runtimeData] = await Promise.all([
        requestAPI(null, "GET"),
        requestAPI({ action: "runtimes" }),
      ]);

      const categoryList = Array.isArray(categoryData.categories)
        ? categoryData.categories
        : [];

      setCategories(categoryList);

      const runtimeList = Array.isArray(runtimeData.runtimes)
        ? runtimeData.runtimes
        : [];

      setRuntimes(runtimeList);

      if (runtimeList.length > 0) {
        const preferredRuntime = runtimeList.find(
          (item) =>
            typeof item?.language === "string" &&
            item.language.toLowerCase() === "javascript"
        );

        setLanguage(
          preferredRuntime?.language || runtimeList[0].language || ""
        );
      }
    } catch (err) {
      setError(err.message || "Unable to load Coding Practice.");
    }
  }, [requestAPI]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const loadTopics = async (category) => {
    try {
      setLoading(true);
      setError("");

      setSelectedCategory(category);
      setSelectedTopic("");
      setTopics([]);
      setQuestions([]);
      setSelectedQuestion(null);
      setAnswer(null);
      setAssistantResult(null);

      const data = await requestAPI({
        action: "topics",
        category,
      });

      const topicList = Array.isArray(data.topics)
        ? data.topics.map(normalizeTopic).filter(Boolean)
        : [];

      setTopics(topicList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const generateQuestions = async () => {
    if (!selectedCategory || !selectedTopic) {
      setError("Please select a category and specialization first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      setQuestions([]);
      setSelectedQuestion(null);
      setAnswer(null);
      setAssistantResult(null);

      const data = await requestAPI({
        action: "questions",
        category: selectedCategory,
        topic: selectedTopic,
        difficulty,
        count: 10,
      });

      const questionList = Array.isArray(data.questions)
        ? data.questions
            .filter((item) => item && typeof item === "object")
            .map((item) => ({
              ...item,
              title: toSafeText(item.title || "Coding Problem"),
              description: toSafeText(item.description),
              difficulty: toSafeText(item.difficulty || "Medium"),
              tags: Array.isArray(item.tags)
                ? item.tags.map(toSafeText).filter(Boolean)
                : [],
              sampleInput: toSafeText(item.sampleInput),
              sampleOutput: toSafeText(item.sampleOutput),
              timeLimit: toSafeText(item.timeLimit || "10 min"),
            }))
        : [];

      setQuestions(questionList);
      setActiveTab("questions");

      if (questionList.length === 0) {
        setError("No questions were generated. Please try again.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getAnswer = async (question) => {
    try {
      setLoading(true);
      setError("");

      setSelectedQuestion(question);
      setActiveTab("answer");
      setAnswer(null);

      const data = await requestAPI({
        action: "answer",
        category: selectedCategory,
        topic: selectedTopic,
        question,
        language: language || "JavaScript",
      });

      const normalizedResult = normalizeAnswerResult(
        data.result,
        "answer"
      );

      setAnswer(normalizedResult);

      if (normalizedResult.code) {
        setCode(normalizedResult.code);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const askAssistant = async (question) => {
    try {
      setLoading(true);
      setError("");

      setSelectedQuestion(question);
      setActiveTab("assistant");
      setAssistantResult(null);

      const data = await requestAPI({
        action: "assistant",
        category: selectedCategory,
        topic: selectedTopic,
        question,
        language: language || "JavaScript",
        code: toSafeText(code),
      });

      const normalizedResult = normalizeAnswerResult(
        data.result,
        "assistant"
      );

      setAssistantResult(normalizedResult);

      if (normalizedResult.code) {
        setCode(normalizedResult.code);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const runCode = async () => {
    const codeText = toSafeText(code);
    const languageText = toSafeText(language);

    if (!languageText.trim() || !codeText.trim()) {
      setError("Please select a language and enter your code.");
      return;
    }

    try {
      setCompilerLoading(true);
      setError("");
      setOutput("");
      setStderr("");

      const data = await requestAPI({
        action: "run",
        language: languageText,
        code: codeText,
        input: toSafeText(stdin),
      });

      setOutput(toSafeText(data.output));

      setStderr(
        [data.compileOutput, data.stderr]
          .map(toSafeText)
          .filter(Boolean)
          .join("\n")
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setCompilerLoading(false);
    }
  };

  const filteredCategories = useMemo(() => {
    return categories.filter((item) =>
      String(item.name || "")
        .toLowerCase()
        .includes(categorySearch.toLowerCase())
    );
  }, [categories, categorySearch]);

  const filteredTopics = useMemo(() => {
    return topics.filter((item) =>
      normalizeTopic(item)
        .toLowerCase()
        .includes(topicSearch.toLowerCase())
    );
  }, [topics, topicSearch]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((item) =>
      String(item.title || item.description || "")
        .toLowerCase()
        .includes(questionSearch.toLowerCase())
    );
  }, [questions, questionSearch]);

  const clearCompiler = () => {
    setCode("");
    setStdin("");
    setOutput("");
    setStderr("");
  };

  return (
    <>
      <style jsx global>{`
        .coding-hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .coding-hide-scrollbar::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
      `}</style>

      <main className="min-h-[calc(100dvh-96px)] bg-[#f8f7fc] p-3 md:p-5 xl:h-[calc(100dvh-96px)] xl:min-h-0 xl:overflow-hidden">
        <div className="flex min-h-0 flex-col gap-3 xl:h-full">
          {error && (
            <div className="flex shrink-0 items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              <span>{error}</span>

              <button
                onClick={() => setError("")}
                className="font-bold"
              >
                ✕
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 items-start gap-4 xl:min-h-0 xl:flex-1 xl:items-stretch xl:grid-cols-[250px_minmax(0,1fr)_minmax(0,1fr)]">

            {/* LEFT SIDEBAR */}
            <aside className="rounded-2xl border border-gray-200 bg-white p-4 xl:flex xl:h-full xl:min-h-0 xl:flex-col xl:overflow-hidden">

              {/* CATEGORIES */}
              <div
                className={`flex min-h-0 flex-col xl:shrink-0 ${
                  showAllCategories
                    ? "xl:max-h-[56%]"
                    : "xl:max-h-[42%]"
                }`}
              >
                <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-gray-900">
                    Categories
                  </h2>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-purple-600">
                      {categories.length} Fields
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setShowAllCategories((current) => !current)
                      }
                      className="whitespace-nowrap text-xs font-semibold text-purple-600 hover:text-purple-800"
                    >
                      {showAllCategories ? "View Less" : "View All"}
                    </button>
                  </div>
                </div>

                <input
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  placeholder="Search categories..."
                  className="mb-3 w-full shrink-0 rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-purple-500"
                />

                <div
                  className={`coding-hide-scrollbar space-y-2 overflow-y-auto pr-1 ${
                    showAllCategories
                      ? "max-h-[360px] xl:max-h-[38vh]"
                      : "max-h-[210px] xl:max-h-[22vh]"
                  }`}
                >
                  {filteredCategories.map((category, index) => (
                    <button
                      key={`${category.name}-${index}`}
                      onClick={() => loadTopics(category.name)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left text-sm transition ${
                        selectedCategory === category.name
                          ? "border-purple-400 bg-purple-50 text-purple-700"
                          : "border-transparent hover:border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xl text-purple-600">
                          {icons[category.name] || "⌘"}
                        </span>

                        <span className="font-semibold">
                          {category.name}
                        </span>
                      </span>

                      <span className="text-gray-400">›</span>
                    </button>
                  ))}

                  {filteredCategories.length === 0 && (
                    <p className="py-5 text-center text-xs text-gray-400">
                      No categories found.
                    </p>
                  )}
                </div>
              </div>

              <div className="my-4 shrink-0 border-t border-gray-100" />

              {/* SPECIALIZATIONS */}
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="mb-3 flex shrink-0 items-center justify-between">
                  <h2 className="font-bold text-gray-900">
                    Specializations
                  </h2>

                  <span className="text-xs text-purple-600">
                    {topics.length} Topics
                  </span>
                </div>

                <p className="mb-3 shrink-0 text-xs text-gray-500">
                  {selectedCategory || "Select a category"}
                </p>

                <input
                  value={topicSearch}
                  onChange={(e) => setTopicSearch(e.target.value)}
                  placeholder="Search specializations..."
                  disabled={!selectedCategory}
                  className="mb-3 w-full shrink-0 rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-purple-500 disabled:bg-gray-50"
                />

                <div className="coding-hide-scrollbar min-h-[180px] flex-1 space-y-1 overflow-y-auto pr-1 xl:min-h-0">
                  {filteredTopics.map((topic, index) => (
                    <button
                      key={`${topic}-${index}`}
                      onClick={() => {
                        setSelectedTopic(topic);
                        setQuestions([]);
                        setSelectedQuestion(null);
                        setAnswer(null);
                        setAssistantResult(null);
                        setError("");
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                        selectedTopic === topic
                          ? "bg-purple-100 font-semibold text-purple-700"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="text-purple-600">▱</span>
                      <span>{topic}</span>
                    </button>
                  ))}

                  {selectedCategory && filteredTopics.length === 0 && (
                    <p className="py-5 text-center text-xs text-gray-400">
                      {loading
                        ? "Loading topics..."
                        : "No specializations found"}
                    </p>
                  )}

                  {!selectedCategory && (
                    <p className="py-6 text-center text-xs text-gray-400">
                      Select a category to view specializations.
                    </p>
                  )}
                </div>
              </div>
            </aside>

            {/* MIDDLE QUESTIONS PANEL */}
            <section className="coding-hide-scrollbar min-w-0 rounded-2xl border border-gray-200 bg-white p-4 md:p-5 xl:h-full xl:min-h-0 xl:overflow-y-auto">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Coding Questions
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    {selectedCategory || "Select a category"}
                    {selectedTopic ? ` · ${selectedTopic}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-purple-500"
                  >
                    <option>All Levels</option>
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>

                  <button
                    onClick={generateQuestions}
                    disabled={!selectedCategory || !selectedTopic || loading}
                    className="rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? "Loading..." : "✦ Generate"}
                  </button>
                </div>
              </div>

              <div className="mb-4 grid grid-cols-3 border-b border-gray-200">
                {[
                  { id: "questions", label: "⌘ Questions" },
                  { id: "answer", label: "▤ View Answer" },
                  { id: "assistant", label: "✦ AI Assistant" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`border-b-2 px-2 py-3 text-xs font-semibold transition md:text-sm ${
                      activeTab === tab.id
                        ? "border-purple-600 text-purple-700"
                        : "border-transparent text-gray-500 hover:text-purple-600"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <input
                value={questionSearch}
                onChange={(e) => setQuestionSearch(e.target.value)}
                placeholder="Search coding problems..."
                className="mb-3 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-purple-500"
              />

              {activeTab === "questions" && (
                <div className="space-y-3">
                  {filteredQuestions.map((question, index) => (
                    <article
                      key={index}
                      className="rounded-xl border border-gray-200 p-4 transition hover:border-purple-300"
                    >
                      <div className="flex gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-sm font-bold text-purple-700">
                          {index + 1}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-gray-900">
                            {question.title || "Coding Problem"}
                          </h3>

                          <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-gray-600">
                            {toSafeText(question.description)}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-green-50 px-2 py-1 text-xs text-green-700">
                              {toSafeText(question.difficulty || "Medium")}
                            </span>

                            {(Array.isArray(question.tags)
                              ? question.tags
                              : []
                            ).map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="rounded-full bg-blue-50 px-2 py-1 text-xs text-blue-700"
                              >
                                {toSafeText(tag)}
                              </span>
                            ))}

                            <span className="text-xs text-gray-500">
                              ◷ {toSafeText(question.timeLimit || "10 min")}
                            </span>
                          </div>

                          {/* SAMPLE INPUT AND OUTPUT WITH VIEW FULL */}
                          {(question.sampleInput || question.sampleOutput) && (
                            <div className="mt-3 grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
                              <SamplePreview
                                title="Sample Input"
                                value={question.sampleInput}
                              />

                              <SamplePreview
                                title="Sample Output"
                                value={question.sampleOutput}
                              />
                            </div>
                          )}

                          <div className="mt-4 flex flex-wrap gap-2">
                            <button
                              onClick={() => getAnswer(question)}
                              disabled={loading}
                              className="rounded-lg border border-purple-300 px-3 py-2 text-xs font-semibold text-purple-700 hover:bg-purple-50 disabled:opacity-50"
                            >
                              ▤ View Answer
                            </button>

                            <button
                              onClick={() => askAssistant(question)}
                              disabled={loading}
                              className="rounded-lg bg-purple-100 px-3 py-2 text-xs font-semibold text-purple-700 hover:bg-purple-200 disabled:opacity-50"
                            >
                              ✦ AI Assistant Code
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}

                  {filteredQuestions.length === 0 && (
                    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 px-5 text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-2xl text-purple-600">
                        ⌘
                      </div>

                      <h3 className="font-bold text-gray-900">
                        Generate Coding Questions
                      </h3>

                      <p className="mt-2 max-w-sm text-sm text-gray-500">
                        Select a category and specialization to generate practical coding problems.
                      </p>

                      <button
                        onClick={generateQuestions}
                        disabled={!selectedCategory || !selectedTopic || loading}
                        className="mt-5 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
                      >
                        ✦ {loading ? "Generating..." : "Generate Questions"}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* VIEW ANSWER */}
              {activeTab === "answer" && (
                <div className="space-y-4">
                  {!selectedQuestion && (
                    <p className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
                      Select View Answer on a question to see its solution.
                    </p>
                  )}

                  {selectedQuestion && (
                    <>
                      <h3 className="font-bold text-gray-900">
                        {toSafeText(selectedQuestion.title)}
                      </h3>

                      {loading && (
                        <p className="text-sm text-purple-600">
                          Generating answer...
                        </p>
                      )}

                      {answer && (
                        <>
                          <div className="rounded-xl bg-gray-50 p-4">
                            <h4 className="mb-2 text-sm font-bold">
                              Approach
                            </h4>

                            <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                              {toSafeText(answer.approach)}
                            </p>
                          </div>

                          <div className="rounded-xl bg-[#171923] p-4 text-white">
                            <div className="mb-3 flex items-center justify-between">
                              <h4 className="text-sm font-semibold">
                                Solution Code
                              </h4>

                              <button
                                onClick={() =>
                                  navigator.clipboard.writeText(
                                    toSafeText(answer.code)
                                  )
                                }
                                className="text-xs text-purple-300"
                              >
                                Copy
                              </button>
                            </div>

                            <pre className="overflow-x-auto whitespace-pre-wrap text-xs leading-6">
                              {toSafeText(answer.code)}
                            </pre>
                          </div>

                          <div className="rounded-xl bg-gray-50 p-4">
                            <h4 className="mb-2 text-sm font-bold">
                              Explanation
                            </h4>

                            <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                              {toSafeText(answer.explanation)}
                            </p>
                          </div>

                          <div className="rounded-xl border border-purple-100 bg-purple-50 p-4">
                            <h4 className="mb-2 text-sm font-bold text-purple-800">
                              Complexity
                            </h4>

                            <p className="text-sm text-purple-700">
                              {toSafeText(answer.complexity)}
                            </p>
                          </div>

                          <button
                            onClick={() => setCode(toSafeText(answer.code))}
                            className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white"
                          >
                            Use Solution in Compiler
                          </button>
                        </>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* AI ASSISTANT */}
              {activeTab === "assistant" && (
                <div className="space-y-4">
                  {!selectedQuestion && (
                    <p className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
                      Select AI Assistant Code on a question to get coding help.
                    </p>
                  )}

                  {selectedQuestion && (
                    <>
                      <h3 className="font-bold text-gray-900">
                        {toSafeText(selectedQuestion.title)}
                      </h3>

                      <p className="text-xs text-gray-500">
                        AI will review your code and provide corrections and improvements.
                      </p>

                      {loading && (
                        <p className="text-sm text-purple-600">
                          AI is reviewing your code...
                        </p>
                      )}

                      {assistantResult && (
                        <>
                          <div className="rounded-xl bg-gray-50 p-4">
                            <h4 className="mb-2 text-sm font-bold">
                              Code Review
                            </h4>

                            <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                              {toSafeText(assistantResult.analysis)}
                            </p>
                          </div>

                          <div className="rounded-xl bg-[#171923] p-4 text-white">
                            <div className="mb-3 flex items-center justify-between">
                              <h4 className="text-sm font-semibold">
                                Corrected Code
                              </h4>

                              <button
                                onClick={() =>
                                  navigator.clipboard.writeText(
                                    toSafeText(assistantResult.code)
                                  )
                                }
                                className="text-xs text-purple-300"
                              >
                                Copy
                              </button>
                            </div>

                            <pre className="overflow-x-auto whitespace-pre-wrap text-xs leading-6">
                              {toSafeText(assistantResult.code)}
                            </pre>
                          </div>

                          <div className="rounded-xl bg-gray-50 p-4">
                            <h4 className="mb-2 text-sm font-bold">
                              Approach
                            </h4>

                            <p className="whitespace-pre-wrap text-sm text-gray-600">
                              {toSafeText(assistantResult.approach)}
                            </p>
                          </div>

                          {assistantResult.hints?.length > 0 && (
                            <div className="rounded-xl bg-purple-50 p-4">
                              <h4 className="mb-2 text-sm font-bold text-purple-800">
                                Hints
                              </h4>

                              {assistantResult.hints.map((hint, index) => (
                                <p
                                  key={index}
                                  className="mb-1 text-sm text-purple-700"
                                >
                                  {index + 1}. {toSafeText(hint)}
                                </p>
                              ))}
                            </div>
                          )}

                          <p className="text-sm text-gray-600">
                            {toSafeText(assistantResult.complexity)}
                          </p>

                          <button
                            onClick={() =>
                              setCode(toSafeText(assistantResult.code))
                            }
                            className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white"
                          >
                            Use Corrected Code in Compiler
                          </button>
                        </>
                      )}
                    </>
                  )}
                </div>
              )}
            </section>

            {/* RIGHT COMPILER */}
            <section className="coding-hide-scrollbar min-w-0 rounded-2xl border border-gray-200 bg-white p-4 md:p-5 xl:h-full xl:min-h-0 xl:overflow-y-auto">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600">
                    &gt;_
                  </div>

                  <div>
                    <h2 className="font-bold text-gray-900">
                      Online Code Compiler
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                      Write, run and test your code instantly.
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  ● Ready
                </span>
              </div>

              <div className="mb-3 flex gap-2">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="min-w-0 flex-1 rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-purple-500"
                >
                  {runtimes.map((runtime, index) => (
                    <option
                      key={`${runtime.language}-${runtime.version}-${index}`}
                      value={runtime.language}
                    >
                      {runtime.language} ({runtime.version})
                    </option>
                  ))}
                </select>

                <button
                  onClick={runCode}
                  disabled={compilerLoading || !toSafeText(code).trim()}
                  className="rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
                >
                  {compilerLoading ? "Running..." : "▷ Run Code"}
                </button>

                <button
                  onClick={clearCompiler}
                  title="Clear code"
                  className="rounded-xl border border-gray-200 px-3 text-gray-600 hover:bg-gray-50"
                >
                  ✕
                </button>
              </div>

              <div className="overflow-hidden rounded-xl border border-gray-700 bg-[#171923]">
                <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3">
                  <span className="text-xs font-semibold text-gray-200">
                    Code Editor
                  </span>

                  <button
                    onClick={() =>
                      navigator.clipboard.writeText(toSafeText(code))
                    }
                    className="text-xs text-gray-300 hover:text-white"
                  >
                    Copy
                  </button>
                </div>

                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  spellCheck={false}
                  placeholder="Write your code here..."
                  className="min-h-[300px] w-full resize-y bg-[#171923] p-4 font-mono text-sm leading-6 text-green-300 outline-none placeholder:text-gray-500"
                />
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  &gt;_ Custom Input (stdin)
                </label>

                <textarea
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  placeholder="Enter input if required..."
                  className="min-h-[90px] w-full resize-y rounded-xl border border-gray-200 p-3 font-mono text-xs outline-none focus:border-purple-500"
                />
              </div>

              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-700">
                    &gt;_ Output
                  </label>

                  <button
                    onClick={() =>
                      navigator.clipboard.writeText(
                        [output, stderr].filter(Boolean).join("\n")
                      )
                    }
                    className="text-xs font-semibold text-purple-600"
                  >
                    Copy Output
                  </button>
                </div>

                <div className="min-h-[100px] overflow-x-auto whitespace-pre-wrap rounded-xl bg-[#171923] p-4 font-mono text-xs leading-6 text-green-300">
                  {output || stderr ? (
                    <>
                      {output}
                      {stderr && (
                        <span className="text-red-400">
                          {"\n" + stderr}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-gray-500">
                      Output will appear here after running your code...
                    </span>
                  )}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}