"use client";

import { useMemo, useState } from "react";
import {
    Search,
    X,
    ChevronDown,
    ChevronRight,
    BookOpen,
    GraduationCap,
    HeartPulse,
    BriefcaseBusiness,
    Code2,
    Landmark,
    Calculator,
    FlaskConical,
    School,
    Shield,
} from "lucide-react";

const categoryGroups = [
    {
        name: "Software & IT",
        icon: Code2,
        color: "text-purple-600",
        keywords: ["IT", "Technology", "Programming", "Computer"],
        items: [
            "Frontend Developer", "Backend Developer",
            "Full Stack Developer", "React Developer",
            "Next.js Developer", "Node.js Developer",
            "Java Developer", "Python Developer",
            "DevOps Engineer", "Cloud Engineer",
            "Data Analyst", "Data Scientist",
            "AI Engineer", "Machine Learning Engineer",
            "Cyber Security", "Software Engineer",
            "Database Administrator", "QA Engineer",
            "Mobile App Developer", "UI UX Designer"
        ]
    },
    {
        name: "Healthcare & Medical",
        icon: HeartPulse,
        color: "text-rose-600",
        keywords: ["Medical", "Health", "Doctor", "Medicine"],
        items: [
            "MBBS", "BDS", "BAMS", "BHMS",
            "Nursing", "GNM Nursing", "B.Sc Nursing",
            "M.Sc Nursing", "Pharmacy", "B.Pharm",
            "M.Pharm", "Pharmacology",
            "Physiotherapy", "BPT",
            "Medical Lab Technology", "Radiology",
            "Healthcare Administration", "Public Health",
            "Veterinary Science", "Surgeon",
            "Dentist", "Pediatrician", "Cardiology",
            "Psychiatry", "Medical Officer"
        ]
    },
    {
        name: "Civil Services & Government",
        icon: Landmark,
        color: "text-blue-600",
        keywords: [
            "UPSC", "IAS", "IPS", "IFS",
            "Civil Services", "Government Exams",
            "Government Jobs", "CSE", "State PSC",
            "BPSC", "UPPSC", "MPPSC", "SSC"
        ],
        items: [
            "UPSC Civil Services",
            "IAS Officer",
            "IPS Officer",
            "IFS Officer",
            "IRS Officer",
            "UPSC Prelims",
            "UPSC Mains",
            "UPSC Interview",
            "State PCS",
            "State PSC",
            "BPSC",
            "UPPSC",
            "MPPSC",
            "SSC CGL",
            "SSC CHSL",
            "SSC GD",
            "SSC MTS",
            "Railway Exams",
            "Government Teacher",
            "Government Jobs",
            "Public Administration"
        ]
    },
    {
        name: "Defence & Armed Forces",
        icon: Shield,
        color: "text-emerald-600",
        keywords: [
            "Defence", "Defense", "Army", "Navy",
            "Air Force", "Military", "Armed Forces"
        ],
        items: [
            "NDA",
            "CDS",
            "AFCAT",
            "Indian Army",
            "Indian Navy",
            "Indian Air Force",
            "Agniveer",
            "Army Officer",
            "Navy Officer",
            "Air Force Officer",
            "Military Nursing",
            "Territorial Army",
            "Coast Guard",
            "CAPF",
            "BSF",
            "CRPF",
            "CISF",
            "ITBP",
            "SSB"
        ]
    },
    {
        name: "Banking & Financial Services",
        icon: Landmark,
        color: "text-blue-600",
        keywords: ["Bank", "Banking", "Finance"],
        items: [
            "Banking", "Bank PO", "Bank Clerk",
            "SBI PO", "SBI Clerk", "IBPS PO",
            "IBPS Clerk", "RBI Grade B",
            "Financial Analyst", "Investment Banking",
            "Insurance", "Stock Market", "Risk Management"
        ]
    },
    {
        name: "School Education",
        icon: School,
        color: "text-blue-600",
        keywords: ["School", "CBSE", "ICSE", "Class"],
        items: [
            "Class 1", "Class 2", "Class 3", "Class 4",
            "Class 5", "Class 6", "Class 7", "Class 8",
            "Class 9", "Class 10", "Class 11", "Class 12",
            "Primary Education", "Secondary Education",
            "Higher Secondary Education", "CBSE",
            "ICSE", "State Board"
        ]
    },
    {
        name: "School Subjects",
        icon: BookOpen,
        color: "text-purple-600",
        keywords: ["Subjects", "School Subjects"],
        items: [
            "Mathematics", "Science", "Physics", "Chemistry",
            "Biology", "English", "Hindi", "History",
            "Geography", "Political Science", "Economics",
            "Computer Science", "Environmental Studies",
            "Social Science", "Sanskrit"
        ]
    },
    {
        name: "Science & Graduation",
        icon: FlaskConical,
        color: "text-green-600",
        keywords: ["Graduation", "Engineering", "Degree"],
        items: [
            "B.Sc", "B.Sc Mathematics", "B.Sc Physics",
            "B.Sc Chemistry", "B.Sc Biology",
            "M.Sc", "M.Sc Mathematics", "M.Sc Physics",
            "M.Sc Chemistry", "BCA", "MCA",
            "B.Tech", "M.Tech", "B.E", "M.E",
            "Computer Science Engineering",
            "Information Technology",
            "Mechanical Engineering",
            "Civil Engineering",
            "Electrical Engineering",
            "Electronics Engineering",
            "Aerospace Engineering",
            "Artificial Intelligence",
            "Data Science"
        ]
    },
    {
        name: "Management & MBA",
        icon: GraduationCap,
        color: "text-violet-600",
        keywords: ["MBA", "Management", "Business"],
        items: [
            "MBA", "MBA Finance", "MBA Marketing",
            "MBA Human Resources", "MBA Operations",
            "MBA Business Analytics",
            "MBA International Business",
            "BBA", "BBA Finance", "BBA Marketing",
            "PGDM", "Business Administration",
            "Human Resource Management",
            "Project Management"
        ]
    },
    {
        name: "Finance & Accounting",
        icon: Calculator,
        color: "text-emerald-600",
        keywords: ["Accounts", "Accounting", "Commerce"],
        items: [
            "B.Com", "M.Com", "Accountancy",
            "Accounting", "Financial Accounting",
            "Cost Accounting", "Taxation", "Auditing",
            "CA", "CMA", "CS", "Finance",
            "Financial Management", "Economics",
            "Tally", "GST"
        ]
    },
    {
        name: "Education & Teaching",
        icon: BookOpen,
        color: "text-orange-600",
        keywords: ["Teaching", "Teacher", "Education"],
        items: [
            "Teacher", "Primary Teacher", "TGT",
            "PGT", "B.Ed", "M.Ed",
            "CTET", "NET", "JRF",
            "Educational Psychology",
            "Special Education"
        ]
    },
    {
        name: "Arts, Law & Humanities",
        icon: GraduationCap,
        color: "text-pink-600",
        keywords: ["Arts", "Law", "Humanities"],
        items: [
            "BA", "MA", "Psychology",
            "Sociology", "Philosophy",
            "Political Science", "History",
            "English Literature", "Journalism",
            "LLB", "LLM", "Law",
            "Criminology", "Public Administration"
        ]
    },
    {
        name: "Business & Professional",
        icon: BriefcaseBusiness,
        color: "text-amber-600",
        keywords: ["Career", "Professional", "Corporate"],
        items: [
            "Business Analyst", "Digital Marketing",
            "Sales Executive", "Marketing Manager",
            "HR Executive", "Product Manager",
            "Operations Manager", "Entrepreneurship",
            "Supply Chain Management",
            "Aviation", "Agriculture",
            "Architecture", "Hotel Management"
        ]
    }
];

const INITIAL_VISIBLE_GROUPS = 4;

const popularRoles = [
    "Software & IT",
    "Healthcare & Medical",
    "Civil Services & Government",
    "Defence & Armed Forces",
    "Banking & Financial Services",
    "School Education",
    "Management & MBA",
    "Engineering"
];

export default function CategorySection({
    category,
    setCategory,
    experience,
    setExperience
}) {
    const [search, setSearch] = useState("");
    const [expanded, setExpanded] = useState({});
    const [showAllCategories, setShowAllCategories] = useState(false);

    const filteredGroups = useMemo(() => {
        const value = search.trim().toLowerCase();

        if (!value) return categoryGroups;

        return categoryGroups
            .map(group => {
                const groupMatched =
                    group.name.toLowerCase().includes(value) ||
                    group.keywords.some(keyword =>
                        keyword.toLowerCase().includes(value)
                    );

                const matchedItems = group.items.filter(item =>
                    item.toLowerCase().includes(value)
                );

                return {
                    ...group,
                    items: groupMatched
                        ? group.items
                        : matchedItems
                };
            })
            .filter(group => group.items.length > 0);
    }, [search]);

    const allItems = categoryGroups.flatMap(group => group.items);

    const visibleGroups = useMemo(() => {
        if (search.trim() || showAllCategories) return filteredGroups;
        return filteredGroups.slice(0, INITIAL_VISIBLE_GROUPS);
    }, [filteredGroups, search, showAllCategories]);

    const hasSearchMatch = useMemo(() => {
        const value = search.trim().toLowerCase();

        if (!value) return false;

        return categoryGroups.some(group =>
            group.name.toLowerCase().includes(value) ||
            group.keywords.some(keyword =>
                keyword.toLowerCase().includes(value)
            ) ||
            group.items.some(item =>
                item.toLowerCase().includes(value)
            )
        );
    }, [search]);

    const exactMatch = allItems.some(
        item => item.toLowerCase() === search.trim().toLowerCase()
    );

    const selectCategory = (item) => {
        setCategory(item);
        setExperience("All levels");
    };

    return (
        <>
            <style jsx global>{`
                .category-hidden-scrollbar {
                    scrollbar-width: none;
                    -ms-overflow-style: none;
                }

                .category-hidden-scrollbar::-webkit-scrollbar {
                    display: none;
                    width: 0;
                    height: 0;
                }
            `}</style>

            <div className="p-5 min-w-0">

                {/* HEADER */}
                <div className="mb-5">
                    <div className="flex items-center gap-3 mb-1">
                        <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                            <BookOpen size={20} />
                        </div>

                        <h2 className="text-xl font-bold text-gray-900">
                            Categories
                        </h2>
                    </div>

                    <p className="text-xs text-gray-500 ml-12">
                        Explore different career fields
                    </p>
                </div>

                {/* SEARCH */}
                <div className="relative mb-3">
                    <Search
                        size={18}
                        className="absolute left-3 top-3 text-purple-500"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && search.trim()) {
                                selectCategory(search.trim());
                            }
                        }}
                        placeholder="Search any course, exam or field..."
                        className="w-full h-11 pl-10 pr-10 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                    />

                    {search && (
                        <button
                            onClick={() => setSearch("")}
                            className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
                        >
                            <X size={17} />
                        </button>
                    )}
                </div>

                <p className="text-[11px] text-gray-400 mb-5">
                    Search any profession, technology, exam, class, degree or subject.
                </p>

                {/* POPULAR CATEGORIES */}
                {!search && (
                    <div className="mb-6">
                        <h3 className="text-xs font-bold tracking-wide text-gray-500 mb-3">
                            ✨ POPULAR CATEGORIES
                        </h3>

                        <div className="flex flex-wrap gap-2">
                            {popularRoles.map(item => (
                                <button
                                    key={item}
                                    onClick={() => selectCategory(item)}
                                    className={`px-3 py-2 rounded-lg border text-xs transition-all ${
                                        category === item
                                            ? "bg-purple-600 text-white border-purple-600"
                                            : "bg-white border-gray-200 hover:border-purple-400 hover:text-purple-600"
                                    }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* CATEGORY COUNT */}
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xs font-bold text-gray-500">
                        {search ? "SEARCH RESULTS" : "ALL CATEGORIES"}
                    </h3>

                    <div className="flex items-center gap-3">
                        <span className="text-xs text-purple-600 font-semibold whitespace-nowrap">
                            {search
                                ? filteredGroups.reduce(
                                    (total, group) => total + group.items.length, 0
                                )
                                : allItems.length
                            } Fields
                        </span>

                        <button
                            type="button"
                            onClick={() => setShowAllCategories(value => !value)}
                            className="text-xs font-semibold text-purple-600 hover:text-purple-800 whitespace-nowrap"
                        >
                            {showAllCategories ? "View Less ↑" : "View All ↓"}
                        </button>
                    </div>
                </div>

                {/* CATEGORY GROUPS - INDEPENDENT HIDDEN SCROLL AREA */}
                <div
                    className={`category-hidden-scrollbar space-y-2 overflow-y-auto pr-1 ${
                        showAllCategories || search
                            ? "max-h-[440px]"
                            : "max-h-[300px]"
                    }`}
                >
                    {visibleGroups.map(group => {
                        const Icon = group.icon;
                        const isOpen = search
                            ? true
                            : !!expanded[group.name];

                        return (
                            <div
                                key={group.name}
                                className="border border-gray-100 rounded-xl overflow-hidden"
                            >
                                <button
                                    onClick={() => setExpanded(prev => ({
                                        ...prev,
                                        [group.name]: !prev[group.name]
                                    }))}
                                    className="w-full flex items-center justify-between p-3 bg-white hover:bg-purple-50 transition"
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon
                                            size={19}
                                            className={group.color}
                                        />

                                        <div className="text-left">
                                            <p className="text-sm font-semibold text-gray-800">
                                                {group.name}
                                            </p>

                                            <p className="text-[10px] text-gray-400">
                                                {group.items.length} Specializations
                                            </p>
                                        </div>
                                    </div>

                                    {isOpen
                                        ? <ChevronDown size={17} />
                                        : <ChevronRight size={17} />
                                    }
                                </button>

                                {isOpen && (
                                    <div className="px-2 pb-2 bg-white">
                                        {group.items.map(item => (
                                            <button
                                                key={item}
                                                onClick={() => selectCategory(item)}
                                                className={`w-full text-left text-xs px-3 py-2 rounded-lg transition ${
                                                    category === item
                                                        ? "bg-purple-600 text-white font-semibold"
                                                        : "text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                                                }`}
                                            >
                                                {item}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* CUSTOM SEARCH */}
                {search.trim() && !exactMatch && !hasSearchMatch && (
                    <button
                        onClick={() => selectCategory(search.trim())}
                        className="w-full mt-4 p-3 text-left rounded-xl border border-dashed border-purple-300 bg-purple-50 hover:bg-purple-100 transition"
                    >
                        <div className="flex items-center gap-2 text-purple-700 text-sm font-semibold">
                            <BriefcaseBusiness size={17} />
                            Use "{search.trim()}"
                        </div>

                        <p className="text-[10px] text-gray-500 ml-6 mt-1">
                            Generate AI questions for this custom category
                        </p>
                    </button>
                )}

                {search && filteredGroups.length === 0 && (
                    <p className="text-xs text-gray-400 text-center mt-4">
                        No matching category. You can still use your custom search.
                    </p>
                )}

                {/* SELECTED CATEGORY */}
                {category && (
                    <div className="mt-5 p-3 rounded-xl bg-purple-50 border border-purple-100">
                        <p className="text-[10px] text-purple-500 font-semibold mb-1">
                            SELECTED CATEGORY
                        </p>

                        <p className="text-sm font-bold text-purple-800">
                            {category}
                        </p>

                        <button
                            onClick={() => {
                                setCategory(null);
                                setExperience(null);
                            }}
                            className="text-xs text-purple-600 mt-2 hover:underline"
                        >
                            Clear selection
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}