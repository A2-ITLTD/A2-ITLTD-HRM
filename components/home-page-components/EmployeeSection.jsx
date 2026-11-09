"use client";
import { useState, useEffect } from "react";
import {
  Award,
  Code,
  Users,
  Filter,
  Search,
  ChevronDown,
  Sparkles,
  Star,
  Target,
} from "lucide-react";

export default function EmployeeSection() {
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCard, setExpandedCard] = useState(null);
  const [loading, setLoading] = useState(true);

  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/employees`,
        );
        const json = await res.json();
        if (json.success) {
          const data = json.data.map((e) => ({ id: e._id, ...e }));
          setTeamMembers(data);
          setFilteredMembers(data);
        } else {
          setTeamMembers([]);
          setFilteredMembers([]);
        }
      } catch (err) {
        console.error("Failed to fetch employees", err);
        setTeamMembers([]);
        setFilteredMembers([]);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  useEffect(() => {
    let result = teamMembers;

    if (activeFilter !== "all") {
      result = result.filter((m) => m.role === activeFilter);
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          String(m.name || "").toLowerCase().includes(q) ||
          (m.position || "").toLowerCase().includes(q) ||
          (m.skills || []).some((s) => String(s).toLowerCase().includes(q)),
      );
    }

    setFilteredMembers(result);
  }, [activeFilter, searchQuery, teamMembers]);

  const toggleExpand = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const getRoleIcon = (role) => {
    return role === "developer" ? (
      <Code className="w-4 h-4" />
    ) : (
      <Target className="w-4 h-4" />
    );
  };

  if (loading) {
    return (
      <section className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">Loading team...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              The people behind the work
            </span>
          </div>

          <h2 className="mb-4 text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl md:text-5xl">
            A team that makes things happen.
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Meet the designers, developers, and digital specialists working
            together to help our clients move forward.
          </p>
        </div>

        {/* Filter & Search */}
        <div className="mb-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 md:flex-row">
          <div className="flex items-center gap-4">
            <Filter className="h-5 w-5 text-slate-500" />
            <div className="flex flex-wrap gap-2">
              {["all", "developer", "marketing"].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeFilter === f
                       ? "bg-blue-700 text-white shadow-sm"
                       : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {f === "developer" && <Code className="w-4 h-4" />}
                  {f === "marketing" && <Target className="w-4 h-4" />}
                  {f === "all" && <Users className="w-4 h-4" />}
                  {f === "all"
                    ? "All Team"
                    : f === "developer"
                      ? "Developers"
                      : "Marketing"}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, position or skills..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 transition focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10"
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredMembers.map((m) => (
            <div key={m.id} className="group relative">
              <div
                className={`relative overflow-hidden rounded-2xl border border-gray-200 transition-all duration-500 flex flex-col ${
                  expandedCard === m.id
                    ? "h-auto border-blue-200 shadow-xl shadow-slate-900/5"
                    : "h-full min-h-[440px] shadow-sm hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5"
                }`}
              >
                {/* Member Number */}
                <div className="absolute top-1 left-1 z-20 w-10 h-10 rounded-full bg-white border border-[#00f0ff]/30 flex items-center justify-center shadow-lg">
                  <span className="text-lg font-bold text-[#0066ff]">
                    {m.number}
                  </span>
                </div>

                {/* Image Container */}
                <div
                  className={`relative overflow-hidden transition-all duration-500 ${
                    expandedCard === m.id ? "h-0 opacity-0" : "h-56 opacity-100"
                  }`}
                >
                  <img
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: "center 25%" }}
                  />
                </div>

                {/* Content */}
                <div className=" relative p-6 flex-1 flex flex-col">
                  <div className="text-center mb-4">
                    <div
                    className={`absolute left-1/2 top-3 -translate-x-1/2 rounded-full px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 ${
                      m.role === "developer"
                        ? "border border-blue-100 bg-blue-50 text-blue-700"
                        : "border border-violet-100 bg-violet-50 text-violet-700"
                      }`}
                    >
                      {getRoleIcon(m.role)}
                      {m.role === "developer" ? "Developer" : "Marketing"}
                    </div>
                    <h3 className="text-xl font-bold text-black mb-1 group-hover:text-[#0066ff] transition-colors mt-4">
                      {m.name}
                    </h3>
                    <p className="font-medium text-blue-700">{m.position}</p>
                  </div>

                  {/* Description */}
                  <div
                    className={`mb-6 ${expandedCard === m.id ? "hidden" : "block"}`}
                  >
                    <p className="text-sm text-gray-600 text-center line-clamp-2 leading-relaxed min-h-[40px]">
                      {m.description}
                    </p>
                  </div>
                  <div
                    className={`mb-6 ${expandedCard === m.id ? "block" : "hidden"}`}
                  >
                    <p className="text-sm text-gray-600 text-center leading-relaxed">
                      {m.description}
                    </p>
                  </div>

                  {/* Expand Button */}
                  <button
                    onClick={() => toggleExpand(m.id)}
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl transition-all duration-300 mt-auto ${
                      expandedCard === m.id
                        ? "bg-gradient-to-r from-[#00f0ff] to-[#0066ff] text-white"
                        : "bg-gradient-to-r from-[#0066ff] to-[#0066ff] text-white border border-gray-200 hover:border-[#00f0ff] hover:text-[#ffffff]"
                    }`}
                  >
                    <span className="text-sm font-medium hover:text-white">
                      {expandedCard === m.id ? "Show Less" : "View Details"}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 hover:text-white${
                        expandedCard === m.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Expanded Skills & Achievements */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      expandedCard === m.id
                        ? "max-h-[1000px] opacity-100 mt-6"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div
                      className={`pr-2 ${expandedCard === m.id ? "max-h-[280px] overflow-y-auto" : ""}`}
                    >
                      {/* Skills */}
                      <div className="mb-6">
                        <div className="flex items-center justify-center gap-2 mb-3">
                          <div className="p-1.5 rounded-lg bg-gradient-to-r from-[#00f0ff]/10 to-[#0066ff]/10">
                            <Code className="w-4 h-4 text-[#00f0ff]" />
                          </div>
                          <span className="text-black font-medium">Skills</span>
                        </div>
                        <div className="flex flex-wrap gap-2 justify-center">
                          {(m.skills || []).map((s, i) => (
                            <span
                              key={i}
                              className="px-3 py-1.5 text-xs rounded-lg bg-gradient-to-r from-[#00f0ff]/5 to-[#0066ff]/5 border border-[#00f0ff]/20 text-gray-700 hover:border-[#00f0ff] hover:text-[#0066ff] transition-colors cursor-default"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Achievements */}
                      {(m.achievements || []).length > 0 && (
                        <div>
                          <div className="flex items-center justify-center gap-2 mb-3">
                            <div className="p-1.5 rounded-lg bg-gradient-to-r from-[#00f0ff]/10 to-[#0066ff]/10">
                              <Award className="w-4 h-4 text-[#00f0ff]" />
                            </div>
                            <span className="text-black font-medium">
                              Achievements
                            </span>
                          </div>
                          <div className="space-y-2">
                            {(m.achievements || []).map((a, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-2 px-3 py-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200"
                              >
                                <Star className="w-3 h-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                                <span className="text-xs text-gray-600">
                                  {a}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
