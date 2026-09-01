import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { categoriesData } from "./SkillsAll";

const SkillsAllSm = () => {
  const [activeCategoryId, setActiveCategoryId] = useState("frontend");
  const activeCategory =
    categoriesData.find((cat) => cat.id === activeCategoryId) || categoriesData[0];

  return (
    <div className="w-full flex flex-col gap-6 select-none">
      {/* Horizontal Scrollable Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar -mx-4 px-4">
        {categoriesData.map((category) => {
          const isActive = category.id === activeCategoryId;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategoryId(category.id)}
              aria-pressed={isActive}
              className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all duration-300 ${
                isActive
                  ? "bg-emerald-400 text-slate-950 shadow-md"
                  : "bg-white/[0.04] border border-white/10 text-gray-400 hover:text-white"
              }`}
            >
              <span>{category.number}</span>
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mobile Active Workspace Container */}
      <div className="bg-[#101513]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl flex flex-col gap-5">
        {/* Category Header */}
        <div className="flex flex-col gap-1 border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-emerald-400">
              {activeCategory.number} /
            </span>
            <span className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wider">
              {activeCategory.label}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white">
            {activeCategory.title}
          </h3>
          <p className="text-xs text-gray-400">
            {activeCategory.description}
          </p>
        </div>

        {/* Skill Tokens Responsive Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 gap-2.5"
          >
            {activeCategory.skills.map((skill) => {
              const IconComponent = skill.icon;

              return (
                <div
                  key={skill.name}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${
                    skill.primary
                      ? "bg-white/[0.06] border-emerald-500/30 text-white"
                      : "bg-white/[0.02] border-white/5 text-gray-300"
                  }`}
                >
                  <IconComponent
                    className={`text-base shrink-0 ${
                      skill.primary ? "text-emerald-400" : "text-gray-400"
                    }`}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-medium truncate">
                      {skill.name}
                    </span>
                    {skill.support && (
                      <span className="text-[8px] font-mono text-gray-400 uppercase tracking-wider">
                        {skill.support}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SkillsAllSm;

