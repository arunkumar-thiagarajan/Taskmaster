import { useState, useEffect, useRef } from "react";
import {
  Plus, Trash2, Clock, Sparkles, CheckCircle2, Circle, Zap, Brain,
  ListTodo, Rocket, Target, ChevronDown, ChevronUp, Edit3, Save,
  Tag, Filter, Code, Briefcase, Heart, GraduationCap, ShoppingCart,
  Home, Dumbbell, Palette, Users, FolderOpen, X, Settings, Trophy,
  Star, Music, Plane, Camera, Coffee, Book, Gamepad2, Wrench,
  Lightbulb, Globe, Smartphone, DollarSign, Car, Bike, Gift,
  Flame, Leaf, Moon, Sun, Umbrella, Bookmark, PenTool, Layers,
  ExternalLink, Calendar, CalendarDays, CalendarRange, Wand2
} from "lucide-react";

// ─── ICON & COLOR OPTIONS FOR CUSTOM CATEGORIES ─────────────
const ICON_OPTIONS = [
  { id: "Briefcase", component: Briefcase },
  { id: "Heart", component: Heart },
  { id: "Code", component: Code },
  { id: "GraduationCap", component: GraduationCap },
  { id: "Dumbbell", component: Dumbbell },
  { id: "ShoppingCart", component: ShoppingCart },
  { id: "Home", component: Home },
  { id: "Palette", component: Palette },
  { id: "Users", component: Users },
  { id: "Star", component: Star },
  { id: "Music", component: Music },
  { id: "Plane", component: Plane },
  { id: "Camera", component: Camera },
  { id: "Coffee", component: Coffee },
  { id: "Book", component: Book },
  { id: "Gamepad2", component: Gamepad2 },
  { id: "Wrench", component: Wrench },
  { id: "Lightbulb", component: Lightbulb },
  { id: "Globe", component: Globe },
  { id: "Smartphone", component: Smartphone },
  { id: "DollarSign", component: DollarSign },
  { id: "Car", component: Car },
  { id: "Bike", component: Bike },
  { id: "Gift", component: Gift },
  { id: "Flame", component: Flame },
  { id: "Leaf", component: Leaf },
  { id: "Moon", component: Moon },
  { id: "Sun", component: Sun },
  { id: "Umbrella", component: Umbrella },
  { id: "Bookmark", component: Bookmark },
  { id: "PenTool", component: PenTool },
  { id: "Layers", component: Layers },
  { id: "Tag", component: Tag },
  { id: "Rocket", component: Rocket },
  { id: "Target", component: Target },
  { id: "Zap", component: Zap },
];

const COLOR_OPTIONS = [
  { id: "blue",    label: "Blue",    bg: "bg-blue-500/15 border-blue-500/25 text-blue-400",       dot: "bg-blue-400",    ring: "ring-blue-400" },
  { id: "pink",    label: "Pink",    bg: "bg-pink-500/15 border-pink-500/25 text-pink-400",       dot: "bg-pink-400",    ring: "ring-pink-400" },
  { id: "emerald", label: "Green",   bg: "bg-emerald-500/15 border-emerald-500/25 text-emerald-400", dot: "bg-emerald-400", ring: "ring-emerald-400" },
  { id: "amber",   label: "Amber",   bg: "bg-amber-500/15 border-amber-500/25 text-amber-400",    dot: "bg-amber-400",   ring: "ring-amber-400" },
  { id: "red",     label: "Red",     bg: "bg-red-500/15 border-red-500/25 text-red-400",          dot: "bg-red-400",     ring: "ring-red-400" },
  { id: "teal",    label: "Teal",    bg: "bg-teal-500/15 border-teal-500/25 text-teal-400",       dot: "bg-teal-400",    ring: "ring-teal-400" },
  { id: "orange",  label: "Orange",  bg: "bg-orange-500/15 border-orange-500/25 text-orange-400",  dot: "bg-orange-400",  ring: "ring-orange-400" },
  { id: "purple",  label: "Purple",  bg: "bg-purple-500/15 border-purple-500/25 text-purple-400",  dot: "bg-purple-400",  ring: "ring-purple-400" },
  { id: "cyan",    label: "Cyan",    bg: "bg-cyan-500/15 border-cyan-500/25 text-cyan-400",       dot: "bg-cyan-400",    ring: "ring-cyan-400" },
  { id: "violet",  label: "Violet",  bg: "bg-violet-500/15 border-violet-500/25 text-violet-400",  dot: "bg-violet-400",  ring: "ring-violet-400" },
  { id: "lime",    label: "Lime",    bg: "bg-lime-500/15 border-lime-500/25 text-lime-400",       dot: "bg-lime-400",    ring: "ring-lime-400" },
  { id: "rose",    label: "Rose",    bg: "bg-rose-500/15 border-rose-500/25 text-rose-400",       dot: "bg-rose-400",    ring: "ring-rose-400" },
  { id: "indigo",  label: "Indigo",  bg: "bg-indigo-500/15 border-indigo-500/25 text-indigo-400",  dot: "bg-indigo-400",  ring: "ring-indigo-400" },
  { id: "sky",     label: "Sky",     bg: "bg-sky-500/15 border-sky-500/25 text-sky-400",          dot: "bg-sky-400",     ring: "ring-sky-400" },
  { id: "fuchsia", label: "Fuchsia", bg: "bg-fuchsia-500/15 border-fuchsia-500/25 text-fuchsia-400", dot: "bg-fuchsia-400", ring: "ring-fuchsia-400" },
  { id: "yellow",  label: "Yellow",  bg: "bg-yellow-500/15 border-yellow-500/25 text-yellow-400",  dot: "bg-yellow-400",  ring: "ring-yellow-400" },
];

function getIconComponent(iconId) {
  const found = ICON_OPTIONS.find((i) => i.id === iconId);
  return found ? found.component : Tag;
}

function getColorObj(colorId) {
  return COLOR_OPTIONS.find((c) => c.id === colorId) || COLOR_OPTIONS[0];
}

// ─── DEFAULT CATEGORIES ──────────────────────────────────────
const DEFAULT_CATEGORIES = [
  { id: "work",      label: "Work",       iconId: "Briefcase",     colorId: "blue",    isDefault: true },
  { id: "personal",  label: "Personal",   iconId: "Heart",         colorId: "pink",    isDefault: true },
  { id: "coding",    label: "Coding",     iconId: "Code",          colorId: "emerald", isDefault: true },
  { id: "learning",  label: "Learning",   iconId: "GraduationCap", colorId: "amber",   isDefault: true },
  { id: "health",    label: "Health",     iconId: "Dumbbell",      colorId: "red",     isDefault: true },
  { id: "shopping",  label: "Shopping",   iconId: "ShoppingCart",   colorId: "teal",    isDefault: true },
  { id: "home",      label: "Home",       iconId: "Home",          colorId: "orange",  isDefault: true },
  { id: "creative",  label: "Creative",   iconId: "Palette",       colorId: "purple",  isDefault: true },
  { id: "social",    label: "Social",     iconId: "Users",         colorId: "cyan",    isDefault: true },
];

// Helper to resolve a category object into display props
function resolveCat(cat) {
  const Icon = getIconComponent(cat.iconId);
  const color = getColorObj(cat.colorId);
  return { ...cat, Icon, bg: color.bg, dot: color.dot, ring: color.ring };
}

// ─── TASK-AWARE CLAUDE SUGGESTIONS ───────────────────────────
const TASK_PATTERNS = [
  { keywords: ["design", "redesign", "ui", "ux", "layout", "wireframe", "mockup", "figma", "hero", "landing page"], category: "design" },
  { keywords: ["test", "unit test", "integration test", "jest", "cypress", "testing", "QA", "bug"], category: "testing" },
  { keywords: ["review", "pr", "pull request", "merge", "code review", "feedback"], category: "review" },
  { keywords: ["deploy", "ci/cd", "pipeline", "staging", "production", "docker", "kubernetes", "devops"], category: "devops" },
  { keywords: ["update", "upgrade", "dependency", "dependencies", "version", "migrate", "migration"], category: "update" },
  { keywords: ["write", "blog", "article", "documentation", "docs", "readme", "content"], category: "writing" },
  { keywords: ["email", "message", "reply", "respond", "contact", "reach out", "call", "meeting"], category: "communication" },
  { keywords: ["learn", "study", "course", "read", "research", "tutorial", "practice"], category: "learning" },
  { keywords: ["clean", "organize", "declutter", "tidy", "sort", "file", "folder"], category: "organize" },
  { keywords: ["exercise", "workout", "run", "gym", "yoga", "meditation", "health", "diet"], category: "fitness" },
  { keywords: ["buy", "shop", "purchase", "order", "groceries", "amazon"], category: "shopping" },
  { keywords: ["cook", "recipe", "meal", "dinner", "lunch", "breakfast", "food"], category: "cooking" },
  { keywords: ["fix", "repair", "debug", "troubleshoot", "resolve", "issue", "error"], category: "fixing" },
  { keywords: ["plan", "schedule", "calendar", "appointment", "book", "reserve"], category: "planning" },
  { keywords: ["build", "create", "develop", "implement", "make", "code", "script", "api", "feature"], category: "building" },
];

const CONTEXTUAL_SUGGESTIONS = {
  design: [
    { icon: "🎨", title: "Start with Inspiration", desc: "Browse Dribbble or Behance for 10 min to gather visual references before designing." },
    { icon: "✏️", title: "Sketch First", desc: "Draw 3 rough paper sketches before touching any design tool. Speed over perfection." },
    { icon: "👁️", title: "Audit the Current Design", desc: "Screenshot what exists now, annotate what works and what doesn't." },
    { icon: "🧱", title: "Use a Design System", desc: "Pull from an existing component library (Material, Shadcn) to save hours." },
    { icon: "📐", title: "Mobile-First Approach", desc: "Design the mobile layout first, then scale up. It forces clarity." },
    { icon: "🗣️", title: "Get Quick Feedback", desc: "Share a rough draft with 1 person before polishing. Early feedback saves rework." },
  ],
  testing: [
    { icon: "🧪", title: "Test the Happy Path First", desc: "Write tests for the main success flow before edge cases." },
    { icon: "📋", title: "List Test Scenarios", desc: "Spend 5 min listing all the scenarios before writing any code." },
    { icon: "🔴", title: "Red-Green-Refactor", desc: "Write a failing test first, make it pass, then clean up. Classic TDD." },
    { icon: "🎯", title: "Focus on Critical Paths", desc: "Prioritize tests for auth, payments, and data mutations first." },
    { icon: "📸", title: "Use Snapshot Tests", desc: "For UI components, snapshot tests catch unexpected visual regressions fast." },
    { icon: "🤖", title: "Generate Test Data", desc: "Use a faker library to auto-generate realistic test fixtures." },
  ],
  review: [
    { icon: "📖", title: "Read the PR Description First", desc: "Understand the 'why' before judging the 'how' — context matters." },
    { icon: "⏱️", title: "Timebox Reviews", desc: "Set a 30-min limit per PR. If it needs more, the PR is too large." },
    { icon: "✅", title: "Use a Checklist", desc: "Check: correctness, tests, readability, security, performance — in that order." },
    { icon: "💬", title: "Be Specific in Feedback", desc: "Instead of 'this is wrong', say 'consider X because Y'." },
    { icon: "🏃", title: "Batch Reviews", desc: "Review all open PRs in one focused session rather than scattered throughout the day." },
    { icon: "🔍", title: "Check the Diff Only", desc: "Don't reread the whole file — focus on changed lines and their immediate context." },
  ],
  devops: [
    { icon: "📦", title: "Start with a Dockerfile", desc: "Containerize the app first — everything else builds on a reproducible environment." },
    { icon: "🔄", title: "Use a Template", desc: "Copy a working CI/CD config from another project and adapt it." },
    { icon: "🧪", title: "Test Locally First", desc: "Use act (for GitHub Actions) or local Docker compose before pushing." },
    { icon: "📝", title: "Document the Pipeline", desc: "Add a diagram showing the flow: build → test → deploy → monitor." },
    { icon: "🔐", title: "Secrets First", desc: "Set up environment variables and secrets management before anything else." },
    { icon: "🚦", title: "Add Health Checks", desc: "Include a /health endpoint and configure the pipeline to verify after deploy." },
  ],
  update: [
    { icon: "📊", title: "Check Changelogs", desc: "Read breaking changes in release notes before blindly upgrading." },
    { icon: "🌿", title: "Branch and Isolate", desc: "Create a dedicated branch. Never update deps on main directly." },
    { icon: "🧪", title: "Run Tests After Each Update", desc: "Update one package at a time and run tests after each to isolate breakages." },
    { icon: "🤖", title: "Use Automation", desc: "Tools like Renovate or Dependabot can automate version bumps and PRs." },
    { icon: "📌", title: "Pin Major Versions", desc: "Lock major versions and only auto-update patch/minor for stability." },
    { icon: "🗑️", title: "Audit for Unused Deps", desc: "Run `npx depcheck` or equivalent to remove packages you no longer need." },
  ],
  writing: [
    { icon: "🧠", title: "Brain Dump First", desc: "Write everything you know about the topic in bullet points. Organize later." },
    { icon: "📝", title: "Outline in 5 Min", desc: "Write 3-5 headings that tell the story. Fill in the content after." },
    { icon: "⏱️", title: "Use the Pomodoro Method", desc: "Write for 25 minutes without editing. Polish in a separate session." },
    { icon: "🎯", title: "Define Your Reader", desc: "Write for one specific person. It makes the tone and depth clearer." },
    { icon: "✂️", title: "Cut 30% After First Draft", desc: "Most first drafts are too long. Trim ruthlessly for clarity." },
    { icon: "🗣️", title: "Read It Aloud", desc: "If a sentence sounds awkward spoken, rewrite it." },
  ],
  communication: [
    { icon: "📧", title: "Lead with the Ask", desc: "Put your request in the first sentence. Context can follow." },
    { icon: "⏱️", title: "5-Sentence Rule", desc: "If your email is longer than 5 sentences, consider a quick call instead." },
    { icon: "📋", title: "Use Bullet Points", desc: "For multi-item messages, bullets are 3x faster to read than paragraphs." },
    { icon: "🎯", title: "One Topic Per Message", desc: "Mixing topics leads to partial responses. Split into separate messages." },
    { icon: "📅", title: "Suggest Specific Times", desc: "Instead of 'let's meet soon', propose 2-3 specific time slots." },
    { icon: "✅", title: "End with a Clear Action", desc: "Close with exactly what you need from them and by when." },
  ],
  learning: [
    { icon: "🧠", title: "Teach to Learn", desc: "Explain the concept to someone (or a rubber duck). Teaching cements understanding." },
    { icon: "✍️", title: "Take Notes by Hand", desc: "Handwriting activates deeper processing than typing." },
    { icon: "🔁", title: "Spaced Repetition", desc: "Review after 1 day, 3 days, 7 days, 30 days — not all at once." },
    { icon: "🎯", title: "Set a Micro Goal", desc: "Don't 'learn React' — instead 'build a counter component in 20 min'." },
    { icon: "📺", title: "Watch at 1.5x, Pause Often", desc: "Speed up passive learning, slow down for active practice." },
    { icon: "🏗️", title: "Project-Based Learning", desc: "Build something real instead of following tutorials endlessly." },
  ],
  organize: [
    { icon: "📁", title: "Use the 4-Box Method", desc: "Sort into: Keep, Trash, Donate, Relocate. Decide fast, don't overthink." },
    { icon: "⏱️", title: "Set a 15-Min Timer", desc: "Focus on one small area for 15 min. The momentum will carry you further." },
    { icon: "🏷️", title: "Label Everything", desc: "If you can't tell what's inside without opening, it needs a label." },
    { icon: "📸", title: "Before/After Photos", desc: "Take a 'before' photo. It motivates you to see the transformation." },
    { icon: "📅", title: "Schedule Maintenance", desc: "Block 15 min weekly to maintain what you organized." },
    { icon: "🗑️", title: "One In, One Out", desc: "For every new item you add, remove one. Prevents re-cluttering." },
  ],
  fitness: [
    { icon: "👟", title: "Just Put on Your Shoes", desc: "The hardest part is starting. Commit to putting shoes on — the rest follows." },
    { icon: "⏱️", title: "Micro Workout", desc: "Even 10 min counts. A short workout beats no workout every time." },
    { icon: "📱", title: "Queue a Playlist", desc: "Have your workout playlist ready before you start. Music = momentum." },
    { icon: "🤝", title: "Find an Accountability Buddy", desc: "Text someone your workout plan. Social commitment doubles follow-through." },
    { icon: "📊", title: "Track One Metric", desc: "Steps, reps, or minutes — pick one thing and log it daily." },
    { icon: "🎯", title: "Lower the Bar", desc: "Aim for 'better than yesterday' not 'perfect workout'." },
  ],
  shopping: [
    { icon: "📝", title: "Make a List First", desc: "Write down exactly what you need. Unplanned trips lead to overspending." },
    { icon: "💰", title: "Set a Budget Cap", desc: "Decide the max you'll spend before browsing. Stick to it." },
    { icon: "🔍", title: "Compare 3 Options", desc: "Check 3 alternatives before buying. The best deal is rarely the first." },
    { icon: "⏳", title: "24-Hour Rule", desc: "For non-essentials, wait 24 hours. If you still want it, buy it." },
    { icon: "📦", title: "Batch Your Shopping", desc: "Group errands by location or store to save time and gas." },
    { icon: "⭐", title: "Check Reviews", desc: "Spend 5 min reading reviews for anything over $30. Saves returns." },
  ],
  cooking: [
    { icon: "📖", title: "Read the Full Recipe First", desc: "Read all steps before starting. Surprises mid-cook ruin timing." },
    { icon: "🔪", title: "Mise en Place", desc: "Prep and measure all ingredients before turning on the stove." },
    { icon: "⏱️", title: "Start with a One-Pot Recipe", desc: "Less cleanup = more motivation to cook again." },
    { icon: "📸", title: "Photo Your Fridge", desc: "Check what you already have before planning meals." },
    { icon: "🧊", title: "Batch Cook & Freeze", desc: "Double the recipe and freeze half. Future you will thank present you." },
    { icon: "📺", title: "Watch a 2-Min Demo", desc: "A quick video of the technique is worth 1000 words of instructions." },
  ],
  fixing: [
    { icon: "🔍", title: "Reproduce It First", desc: "Before fixing, make sure you can reliably trigger the problem." },
    { icon: "📝", title: "Rubber Duck Debug", desc: "Explain the problem out loud step by step. The answer often reveals itself." },
    { icon: "🧹", title: "Isolate the Variable", desc: "Change one thing at a time. Multiple changes at once hide the real fix." },
    { icon: "📚", title: "Check Stack Overflow", desc: "Someone likely hit this exact issue. Search the error message in quotes." },
    { icon: "🔄", title: "Revert and Retry", desc: "If you're lost, revert to a working state and make smaller changes." },
    { icon: "💤", title: "Sleep On It", desc: "Seriously — your subconscious brain is a great debugger. Walk away for a bit." },
  ],
  planning: [
    { icon: "🗓️", title: "Block Time on Your Calendar", desc: "If it's not on your calendar, it doesn't exist. Block the time now." },
    { icon: "🎯", title: "Define the Outcome", desc: "What does 'done' look like? Write one sentence describing success." },
    { icon: "📋", title: "List Dependencies", desc: "What do you need from others before you can start? Ask them today." },
    { icon: "⏱️", title: "Estimate Then Double", desc: "Whatever time you think it'll take, double it. You'll be closer to reality." },
    { icon: "🚦", title: "Identify the First Step", desc: "Don't plan the whole journey. Just identify and do the very first action." },
    { icon: "📞", title: "Confirm with Stakeholders", desc: "A quick 'does this sound right?' message saves massive rework later." },
  ],
  building: [
    { icon: "📐", title: "Start with the API/Interface", desc: "Define how it'll be used before building internals. Design outside-in." },
    { icon: "🏃", title: "Build the Ugly Version First", desc: "Ship a working prototype in 1 hour. Polish is for round 2." },
    { icon: "🧪", title: "Write One Test First", desc: "A single test clarifies what you're building better than any spec doc." },
    { icon: "📖", title: "Check for Existing Solutions", desc: "Spend 10 min searching — someone may have built 80% of this already." },
    { icon: "🧱", title: "Small Commits", desc: "Commit every 15-20 min. Small atomic commits are easier to debug and revert." },
    { icon: "🎯", title: "Define the MVP Scope", desc: "Write 3 bullet points of what 'minimum viable' means. Cut everything else." },
  ],
};

const GENERAL_SUGGESTIONS = [
  { icon: "🧩", title: "Break It Into 3 Steps", desc: "Split this into 3 tiny sub-tasks you can do in under 5 minutes each." },
  { icon: "⏱️", title: "Pomodoro It", desc: "Set a 25-min timer, focus only on this, then take a 5-min break." },
  { icon: "🎯", title: "Define Done", desc: "Write one sentence describing what 'finished' looks like for this." },
  { icon: "🤝", title: "Ask for Help", desc: "Is there someone who could help with part of this? Reach out now." },
  { icon: "📍", title: "Anchor to a Habit", desc: "Attach this to something you already do — like right after your morning coffee." },
  { icon: "🏆", title: "Set a Reward", desc: "Promise yourself something nice once this is done. Motivation matters." },
  { icon: "📝", title: "Write Down the Blocker", desc: "What exactly is stopping you? Name the blocker — that often solves it." },
  { icon: "✂️", title: "Simplify the Scope", desc: "Can you do a smaller version? 'Good enough' beats 'perfect but never done'." },
];

const OVERDUE_BOOSTERS = [
  { icon: "🚨", title: "2-Minute Rule", desc: "Just commit to 2 minutes on this. Starting is the hardest part." },
  { icon: "🔄", title: "Reframe the Task", desc: "Rewrite this as if seeing it fresh. New framing = new energy." },
  { icon: "📞", title: "Body Double", desc: "Do it alongside someone — even on a video call. Accountability works." },
  { icon: "🌅", title: "Move It to Tomorrow AM", desc: "Schedule this as the very first thing tomorrow. Fresh mind, fresh start." },
];

function detectTaskContext(taskText) {
  const lower = taskText.toLowerCase();
  const matches = [];
  for (const pattern of TASK_PATTERNS) {
    for (const kw of pattern.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        matches.push(pattern.category);
        break;
      }
    }
  }
  return [...new Set(matches)];
}

function getSmartSuggestions(taskText, isOverdue, count = 3) {
  const contexts = detectTaskContext(taskText);
  let pool = [];
  for (const ctx of contexts) {
    if (CONTEXTUAL_SUGGESTIONS[ctx]) pool.push(...CONTEXTUAL_SUGGESTIONS[ctx]);
  }
  if (pool.length === 0) pool = [...GENERAL_SUGGESTIONS];
  if (isOverdue) pool.push(...OVERDUE_BOOSTERS);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const seen = new Set();
  const result = [];
  for (const tip of shuffled) {
    if (!seen.has(tip.title) && result.length < count) {
      seen.add(tip.title);
      result.push(tip);
    }
  }
  return result;
}

// ─── AI SUBTASK SIMULATOR ────────────────────────────────────
function simulateAIBreakdown(taskText, onGenerate) {
  const steps = [
    `Analyze requirements for "${taskText}"`,
    `Identify dependencies`,
    `Draft initial outline`,
    `Execute main task phase`,
    `Review and finalize results`
  ];
  
  // Make it feel dynamic based on the category/text
  const lower = taskText.toLowerCase();
  if (lower.includes("design") || lower.includes("ui")) {
    steps[0] = "Gather design inspiration and references";
    steps[1] = "Create wireframes for layout";
    steps[2] = "Design high-fidelity mockups";
    steps[3] = "Review accessibility and contrast";
  } else if (lower.includes("code") || lower.includes("api") || lower.includes("build")) {
    steps[0] = "Define architecture and data models";
    steps[1] = "Setup development environment/branch";
    steps[2] = "Implement core functionality";
    steps[3] = "Write unit tests for the changes";
  } else if (lower.includes("buy") || lower.includes("shop")) {
    steps[0] = "List required items";
    steps[1] = "Check local inventory or compare online prices";
    steps[2] = "Make the purchase";
  }
  
  let currentStep = 0;
  let currentSubtasks = [];
  
  // Simulate AI typing delay
  const interval = setInterval(() => {
    if (currentStep < steps.length) {
      currentSubtasks = [...currentSubtasks, { id: Date.now() + currentStep, text: steps[currentStep], completed: false }];
      onGenerate([...currentSubtasks], false); // false = still generating
      currentStep++;
    } else {
      clearInterval(interval);
      onGenerate([...currentSubtasks], true); // true = done
    }
  }, 600);
}

// ─── ACCOMPLISHMENTS VIEW ──────────────────────────────────────
function AccomplishmentsView({ tasks, categories, isDark }) {
  const completedTasks = tasks.filter(t => t.completed);
  const totalCompleted = completedTasks.length;
  
  // Stats calculations
  const categoryStats = categories.map(cat => ({
    ...cat,
    count: completedTasks.filter(t => t.category === cat.id).length
  })).sort((a, b) => b.count - a.count);
  
  const topCategory = categoryStats[0];
  const completionRate = tasks.length > 0 ? Math.round((totalCompleted / tasks.length) * 100) : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className={`p-6 rounded-3xl border backdrop-blur-xl ${isDark ? "bg-zinc-900/40 border-zinc-800" : "bg-white border-stone-200 shadow-sm"}`}>
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-xl ${isDark ? "bg-amber-500/10 text-amber-400" : "bg-amber-50 text-amber-600"}`}>
              <Trophy size={20} />
            </div>
            <span className={`text-sm font-medium ${isDark ? "text-zinc-400" : "text-stone-500"}`}>Total Completed</span>
          </div>
          <div className={`text-4xl font-black ${isDark ? "text-zinc-100" : "text-stone-800"}`}>{totalCompleted}</div>
          <p className={`text-xs mt-2 ${isDark ? "text-zinc-500" : "text-stone-400"}`}>You're crushing it!</p>
        </div>
        
        <div className={`p-6 rounded-3xl border backdrop-blur-xl ${isDark ? "bg-zinc-900/40 border-zinc-800" : "bg-white border-stone-200 shadow-sm"}`}>
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-xl ${isDark ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-600"}`}>
              <Target size={20} />
            </div>
            <span className={`text-sm font-medium ${isDark ? "text-zinc-400" : "text-stone-500"}`}>Completion Rate</span>
          </div>
          <div className={`text-4xl font-black ${isDark ? "text-zinc-100" : "text-stone-800"}`}>{completionRate}%</div>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-4 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-1000" 
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Top Categories */}
      <div className={`p-6 rounded-3xl border backdrop-blur-xl ${isDark ? "bg-zinc-900/40 border-zinc-800" : "bg-white border-stone-200 shadow-sm"}`}>
        <h3 className={`text-sm font-bold uppercase tracking-wider mb-4 ${isDark ? "text-zinc-500" : "text-stone-500"}`}>Top Categories</h3>
        <div className="space-y-3">
          {categoryStats.filter(s => s.count > 0).slice(0, 3).map(stat => {
            const resolved = resolveCat(stat);
            const Icon = resolved.Icon;
            return (
              <div key={stat.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${resolved.bg}`}>
                    <Icon size={14} />
                  </div>
                  <span className={`text-sm font-medium ${isDark ? "text-zinc-200" : "text-stone-700"}`}>{stat.label}</span>
                </div>
                <span className={`text-sm font-bold ${isDark ? "text-zinc-400" : "text-stone-500"}`}>{stat.count} done</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* History */}
      <div>
        <h3 className={`text-sm font-bold uppercase tracking-wider mb-4 ml-2 ${isDark ? "text-zinc-500" : "text-stone-500"}`}>Recent History</h3>
        <div className="space-y-3">
          {completedTasks.length === 0 ? (
            <div className="text-center py-12">
              <p className={`text-sm ${isDark ? "text-zinc-600" : "text-stone-400"}`}>Complete some tasks to see your history here!</p>
            </div>
          ) : (
            completedTasks.slice(0, 10).map(task => (
              <div key={task.id} className={`p-4 rounded-2xl border transition-all ${isDark ? "bg-zinc-900/20 border-zinc-800/50" : "bg-white border-stone-100"}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    <span className={`text-sm font-medium ${isDark ? "text-zinc-300" : "text-stone-700"}`}>{task.text}</span>
                  </div>
                  <CategoryBadge categoryId={task.category} categories={categories} isDark={isDark} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ─── HELPERS ─────────────────────────────────────────────────
function getTimeAgo(dateStr) {
  const now = new Date();
  const created = new Date(dateStr);
  const diffMs = now - created;
  const mins = Math.floor(diffMs / 60000);
  const hours = Math.floor(diffMs / 3600000);
  const days = Math.floor(diffMs / 86400000);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  if (mins < 1) return { text: "Just now", level: 0 };
  if (mins < 60) return { text: `${mins}m ago`, level: 0 };
  if (hours < 24) return { text: `${hours}h ago`, level: 1 };
  if (days < 7) return { text: `${days}d ago`, level: days > 3 ? 2 : 1 };
  if (weeks < 4) return { text: `${weeks}w ago`, level: 3 };
  return { text: `${months}mo ago`, level: 4 };
}

const pendingColors = ["text-emerald-400","text-yellow-400","text-orange-400","text-red-400","text-red-500"];
const pendingBgColors = [
  "bg-emerald-500/10 border-emerald-500/20","bg-yellow-500/10 border-yellow-500/20",
  "bg-orange-500/10 border-orange-500/20","bg-red-500/10 border-red-500/20","bg-red-600/10 border-red-600/30",
];
const pendingLabels = ["Fresh", "Warming Up", "Getting Stale", "Overdue", "Ancient"];

// ─── CREATE CATEGORY MODAL ──────────────────────────────────
function CreateCategoryModal({ onClose, onCreate, existingIds, isDark = true }) {
  const [name, setName] = useState("");
  const [selectedIcon, setSelectedIcon] = useState("Star");
  const [selectedColor, setSelectedColor] = useState("blue");
  const [error, setError] = useState("");
  const nameRef = useRef(null);

  useEffect(() => { nameRef.current?.focus(); }, []);

  const handleCreate = () => {
    const trimmed = name.trim();
    if (!trimmed) { setError("Give your category a name"); return; }
    if (trimmed.length > 20) { setError("Name must be 20 characters or less"); return; }
    const id = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    if (existingIds.includes(id)) { setError("A category with this name already exists"); return; }
    onCreate({ id, label: trimmed, iconId: selectedIcon, colorId: selectedColor, isDefault: false });
    onClose();
  };

  const previewColor = getColorObj(selectedColor);
  const PreviewIcon = getIconComponent(selectedIcon);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className={`absolute inset-0 backdrop-blur-sm transition-opacity duration-300 ${isDark ? "bg-black/60" : "bg-black/20"}`} />
      <div
        className={`relative rounded-3xl w-full max-w-md shadow-2xl backdrop-blur-2xl transition-all duration-300 ${isDark ? "bg-zinc-900/90 border border-zinc-700/60 shadow-black/40" : "bg-white/90 border border-white shadow-[0_20px_60px_rgb(0,0,0,0.1)]"}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`flex items-center justify-between p-5 border-b ${isDark ? "border-zinc-800" : "border-stone-100"}`}>
          <h3 className={`text-base font-bold ${isDark ? "text-zinc-100" : "text-stone-800"}`}>Create New Category</h3>
          <button onClick={onClose} className={`p-1.5 rounded-lg transition-colors ${isDark ? "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800" : "text-stone-400 hover:text-stone-600 hover:bg-stone-100"}`}>
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Preview */}
          <div className="flex items-center justify-center">
            <span className={`inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl border ${previewColor.bg} ${!isDark && "shadow-sm border-white"}`}>
              <PreviewIcon size={16} />
              {name.trim() || "Category Name"}
            </span>
          </div>

          {/* Name input */}
          <div>
            <label className={`block text-xs font-medium uppercase tracking-wider mb-2 ${isDark ? "text-zinc-500" : "text-stone-500"}`}>Category Name</label>
            <input
              ref={nameRef}
              value={name}
              onChange={(e) => { setName(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              placeholder="e.g. Finance, Travel, Side Project..."
              maxLength={20}
              className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-all ${isDark ? "bg-zinc-800/50 border border-zinc-700/50 text-zinc-100 placeholder-zinc-600 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10" : "bg-stone-50 border border-stone-200 text-stone-800 placeholder-stone-400 focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/20 shadow-inner"}`}
            />
            <div className="flex justify-between mt-1.5">
              {error && <span className="text-xs text-rose-500">{error}</span>}
              <span className={`text-xs ml-auto ${isDark ? "text-zinc-600" : "text-stone-400"}`}>{name.length}/20</span>
            </div>
          </div>

          {/* Icon picker */}
          <div>
            <label className={`block text-xs font-medium uppercase tracking-wider mb-2 ${isDark ? "text-zinc-500" : "text-stone-500"}`}>Icon</label>
            <div className={`grid grid-cols-9 gap-1.5 max-h-32 overflow-y-auto p-1.5 rounded-xl ${isDark ? "bg-zinc-800/40" : "bg-stone-50 border border-stone-100 inner-shadow"}`}>
              {ICON_OPTIONS.map((opt) => {
                const Ic = opt.component;
                const isActive = selectedIcon === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedIcon(opt.id)}
                    className={`p-2 rounded-lg transition-all duration-150 ${
                      isActive
                        ? `${previewColor.bg} ring-1 ${previewColor.ring} scale-110 shadow-sm`
                        : isDark ? "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-700/50" : "text-stone-400 hover:text-stone-700 hover:bg-stone-200/50"
                    }`}
                    title={opt.id}
                  >
                    <Ic size={16} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color picker */}
          <div>
            <label className={`block text-xs font-medium uppercase tracking-wider mb-2 ${isDark ? "text-zinc-500" : "text-stone-500"}`}>Color</label>
            <div className="grid grid-cols-8 gap-2 p-1">
              {COLOR_OPTIONS.map((col) => (
                <button
                  key={col.id}
                  onClick={() => setSelectedColor(col.id)}
                  className={`w-8 h-8 rounded-full ${col.dot} transition-all duration-150 shadow-sm ${
                    selectedColor === col.id ? `ring-2 ring-offset-2 ${isDark ? "ring-offset-zinc-900" : "ring-offset-white"} ` + col.ring + " scale-110" : "opacity-60 hover:opacity-100 hover:scale-105"
                  }`}
                  title={col.label}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`flex gap-3 p-5 border-t ${isDark ? "border-zinc-800" : "border-stone-100"}`}>
          <button onClick={onClose} className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-colors ${isDark ? "border-zinc-700 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600" : "border-stone-200 text-stone-500 hover:text-stone-700 hover:border-stone-300 hover:bg-stone-50"}`}>
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className={`flex-1 py-3 rounded-xl text-white text-sm font-medium transition-all active:scale-95 ${isDark ? "bg-violet-600 hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-600/20" : "bg-indigo-600 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-600/20"}`}
          >
            Create Category
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MANAGE CATEGORIES MODAL ────────────────────────────────
function ManageCategoriesModal({ categories, onClose, onDelete, onAdd, isDark = true }) {
  const [showCreate, setShowCreate] = useState(false);

  if (showCreate) {
    return (
      <CreateCategoryModal
        onClose={() => setShowCreate(false)}
        onCreate={(cat) => { onAdd(cat); setShowCreate(false); }}
        existingIds={categories.map((c) => c.id)}
        isDark={isDark}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className={`absolute inset-0 backdrop-blur-sm transition-opacity duration-300 ${isDark ? "bg-black/60" : "bg-black/20"}`} />
      <div
        className={`relative rounded-3xl w-full max-w-md shadow-2xl max-h-[80vh] flex flex-col backdrop-blur-2xl transition-all duration-300 ${isDark ? "bg-zinc-900/90 border border-zinc-700/60 shadow-black/40" : "bg-white/90 border border-white shadow-[0_20px_60px_rgb(0,0,0,0.1)]"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex items-center justify-between p-5 border-b ${isDark ? "border-zinc-800" : "border-stone-100"}`}>
          <h3 className={`text-base font-bold ${isDark ? "text-zinc-100" : "text-stone-800"}`}>Manage Categories</h3>
          <button onClick={onClose} className={`p-1.5 rounded-lg transition-colors ${isDark ? "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800" : "text-stone-400 hover:text-stone-600 hover:bg-stone-100"}`}>
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {categories.map((cat) => {
            const resolved = resolveCat(cat);
            const Icon = resolved.Icon;
            return (
              <div key={cat.id} className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${isDark ? "bg-zinc-800/40 border-zinc-700/30 hover:bg-zinc-800/60" : "bg-stone-50 border-stone-200 hover:bg-stone-100/80 shadow-sm"}`}>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg shadow-sm ${resolved.bg} ${!isDark && "border border-white"}`}>
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className={`text-sm font-medium ${isDark ? "text-zinc-200" : "text-stone-800"}`}>{cat.label}</p>
                    <p className={`text-xs ${isDark ? "text-zinc-600" : "text-stone-400"}`}>{cat.isDefault ? "Default" : "Custom"}</p>
                  </div>
                </div>
                {!cat.isDefault && (
                  <button
                    onClick={() => onDelete(cat.id)}
                    className={`p-1.5 rounded-lg transition-colors ${isDark ? "text-zinc-600 hover:text-red-400 hover:bg-red-500/10" : "text-stone-400 hover:text-rose-500 hover:bg-rose-50"}`}
                    title="Delete category"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className={`p-4 border-t ${isDark ? "border-zinc-800" : "border-stone-100"}`}>
          <button
            onClick={() => setShowCreate(true)}
            className={`w-full py-3 rounded-xl text-white text-sm font-medium flex items-center justify-center gap-2 transition-all active:scale-95 ${isDark ? "bg-violet-600 hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-600/20" : "bg-indigo-600 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-600/20"}`}
          >
            <Plus size={16} /> Create New Category
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── CATEGORY PICKER ─────────────────────────────────────────
function CategoryPicker({ categories, selected, onSelect, onOpenCreate, compact = false, isDark = true }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {categories.map((cat) => {
        const resolved = resolveCat(cat);
        const Icon = resolved.Icon;
        const isActive = selected === cat.id;
        const size = compact ? 12 : 13;
        const cls = compact
          ? `inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg border transition-all duration-200`
          : `inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-all duration-200`;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`${cls} ${
              isActive 
                ? resolved.bg + (isDark ? " ring-1 ring-white/10" : " shadow-sm border-white") + (!compact ? " scale-105" : "") 
                : isDark 
                  ? "bg-zinc-800/50 border-zinc-700/30 text-zinc-500 hover:text-zinc-300 hover:border-zinc-600/50"
                  : "bg-white/50 border-white/60 text-stone-500 hover:text-stone-800 hover:bg-white/80"
            }`}
          >
            <Icon size={size} />
            {cat.label}
          </button>
        );
      })}
      {onOpenCreate && (
        <button
          onClick={onOpenCreate}
          className={`${compact ? "px-2 py-1 text-xs" : "px-2.5 py-1.5 text-xs"} inline-flex items-center gap-1 font-medium rounded-lg border border-dashed text-zinc-600 transition-all duration-200 ${isDark ? "border-zinc-700/50 hover:text-violet-400 hover:border-violet-500/30" : "border-stone-300 text-stone-500 hover:text-indigo-500 hover:border-indigo-400/50"}`}
        >
          <Plus size={compact ? 12 : 13} />
          New
        </button>
      )}
    </div>
  );
}

// ─── CATEGORY BADGE ──────────────────────────────────────────
function CategoryBadge({ categoryId, categories, isDark = true }) {
  const cat = categories.find((c) => c.id === categoryId) || categories[0];
  const resolved = resolveCat(cat);
  const Icon = resolved.Icon;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md border ${resolved.bg} ${!isDark && "shadow-sm border-white"}`}>
      <Icon size={11} />
      {cat.label}
    </span>
  );
}

// ─── TASK CARD ───────────────────────────────────────────────
function TaskCard({ task, categories, onToggle, onDelete, onUpdate, onUpdateCategory, onOpenCreate, isDark = true }) {
  const [showClaude, setShowClaude] = useState(false);
  const [showSubtasks, setShowSubtasks] = useState(false);
  const [tips, setTips] = useState([]);
  const [subtasks, setSubtasks] = useState(task.subtasks || []);
  const [isGeneratingSubtasks, setIsGeneratingSubtasks] = useState(false);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editCategory, setEditCategory] = useState(task.category);
  const [animateIn, setAnimateIn] = useState(false);
  const [claudeLoading, setClaudeLoading] = useState(false);
  const inputRef = useRef(null);

  const timeInfo = getTimeAgo(task.createdAt);
  const isOverdue = timeInfo.level >= 3;

  useEffect(() => { setAnimateIn(true); }, []);
  useEffect(() => { if (isEditing && inputRef.current) inputRef.current.focus(); }, [isEditing]);

  const handleClaudeClick = () => {
    if (!showClaude) {
      setClaudeLoading(true);
      setTimeout(() => {
        setTips(getSmartSuggestions(task.text, isOverdue, 1));
        setClaudeLoading(false);
      }, 600);
    }
    setShowClaude(!showClaude);
  };

  const refreshTips = () => {
    setClaudeLoading(true);
    setTimeout(() => {
      setTips(getSmartSuggestions(task.text, isOverdue, 1));
      setClaudeLoading(false);
    }, 400);
  };
  
  const handleBreakdownClick = () => {
    if (subtasks.length === 0 && !isGeneratingSubtasks) {
      setShowSubtasks(true);
      setIsGeneratingSubtasks(true);
      simulateAIBreakdown(task.text, (newSubtasks, isDone) => {
        setSubtasks(newSubtasks);
        if (isDone) setIsGeneratingSubtasks(false);
        // We'd ideally save this to the parent tasks state, but for this demo local state works
      });
    } else {
      setShowSubtasks(!showSubtasks);
    }
  };

  const toggleSubtask = (stId) => {
    setSubtasks(prev => prev.map(st => st.id === stId ? { ...st, completed: !st.completed } : st));
  };

  const claudeSearchUrl = `https://claude.ai/new?q=${encodeURIComponent("Help me complete this task efficiently: " + task.text)}`;

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onUpdate(task.id, editText.trim());
      onUpdateCategory(task.id, editCategory);
    }
    setIsEditing(false);
  };

  return (
    <div
      className={`rounded-2xl border transition-all duration-500 backdrop-blur-xl ${
        task.completed
          ? isDark ? "bg-zinc-800/40 border-zinc-700/30 opacity-60" : "bg-white/40 border-white/50 opacity-60 shadow-sm"
          : isDark ? "bg-zinc-800/80 border-zinc-700/50 hover:border-zinc-600/60" : "bg-white/60 border-white hover:border-white shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
      } ${animateIn ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
      style={{ transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <button onClick={() => onToggle(task.id)} className="mt-0.5 flex-shrink-0 transition-transform duration-200 hover:scale-110">
            {task.completed
              ? <CheckCircle2 size={22} className={`pointer-events-none ${isDark ? "text-emerald-400" : "text-emerald-500"}`} />
              : <Circle size={22} className={`pointer-events-none ${isDark ? "text-zinc-500 hover:text-zinc-300" : "text-stone-400 hover:text-stone-600"}`} />}
          </button>

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSaveEdit();
                      if (e.key === "Escape") setIsEditing(false);
                    }}
                    className={`flex-1 rounded-xl px-3 py-1.5 text-sm outline-none transition-all ${isDark ? "bg-zinc-700/50 border border-zinc-600 text-zinc-100 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20" : "bg-white/80 border border-stone-200 text-stone-800 focus:border-indigo-400/50 focus:ring-1 focus:ring-indigo-400/20 shadow-inner"}`}
                  />
                  <button onClick={handleSaveEdit} className={`p-1.5 rounded-xl transition-colors ${isDark ? "bg-violet-600/20 text-violet-400 hover:bg-violet-600/30" : "bg-indigo-100 text-indigo-600 hover:bg-indigo-200"}`}>
                    <Save size={16} />
                  </button>
                </div>
                <CategoryPicker categories={categories} selected={editCategory} onSelect={setEditCategory} onOpenCreate={onOpenCreate} compact isDark={isDark} />
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-1">
                  <CategoryBadge categoryId={task.category} categories={categories} isDark={isDark} />
                </div>
                <p className={`text-sm sm:text-base leading-relaxed ${task.completed ? (isDark ? "line-through text-zinc-500" : "line-through text-stone-400") : (isDark ? "text-zinc-100" : "text-stone-800")}`}>
                  {task.text}
                </p>
              </>
            )}

            {!task.completed && !isEditing && (
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${isDark ? pendingBgColors[timeInfo.level] : pendingBgColors[timeInfo.level].replace(/500\/10/g, "500/5").replace(/500\/20/g, "500/10") + " bg-white/50"}`}>
                  <Clock size={12} className={pendingColors[timeInfo.level]} />
                  <span className={pendingColors[timeInfo.level]}>{timeInfo.text}</span>
                  <span className={`${pendingColors[timeInfo.level]} opacity-60`}>· {pendingLabels[timeInfo.level]}</span>
                </span>
                <button
                  onClick={handleClaudeClick}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border transition-all duration-300 ${
                    showClaude
                      ? isDark ? "bg-violet-600/30 border-violet-500/40 text-violet-300 shadow-lg shadow-violet-500/10" : "bg-indigo-100 border-indigo-200 text-indigo-700 shadow-sm"
                      : isDark ? "bg-violet-600/10 border-violet-500/20 text-violet-400 hover:bg-violet-600/20 hover:border-violet-500/30" : "bg-indigo-50/50 border-indigo-100 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200"
                  }`}
                >
                  <Sparkles size={12} />
                  Claude
                  {showClaude ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
                <button
                  onClick={handleBreakdownClick}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border transition-all duration-300 ${
                    showSubtasks
                      ? isDark ? "bg-fuchsia-600/30 border-fuchsia-500/40 text-fuchsia-300 shadow-lg shadow-fuchsia-500/10" : "bg-fuchsia-100 border-fuchsia-200 text-fuchsia-700 shadow-sm"
                      : isDark ? "bg-fuchsia-600/10 border-fuchsia-500/20 text-fuchsia-400 hover:bg-fuchsia-600/20 hover:border-fuchsia-500/30" : "bg-fuchsia-50 border-fuchsia-100 text-fuchsia-600 hover:bg-fuchsia-100/50 hover:border-fuchsia-200"
                  }`}
                >
                  <Wand2 size={12} />
                  Break it Down
                  {showSubtasks ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            {!task.completed && !isEditing && (
              <button onClick={() => { setEditText(task.text); setEditCategory(task.category); setIsEditing(true); }} className={`p-1.5 rounded-lg transition-colors ${isDark ? "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-700/50" : "text-stone-400 hover:text-indigo-600 hover:bg-white/80"}`}>
                <Edit3 size={15} />
              </button>
            )}
            <button onClick={() => onDelete(task.id)} className={`p-1.5 rounded-lg transition-colors ${isDark ? "text-zinc-500 hover:text-red-400 hover:bg-red-500/10" : "text-stone-400 hover:text-rose-500 hover:bg-rose-50"}`}>
              <Trash2 size={15} />
            </button>
          </div>
        </div>

        {showClaude && !task.completed && (
          <div className="mt-4 ml-8 space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <div className={`h-px flex-1 bg-gradient-to-r to-transparent ${isDark ? "from-violet-500/30" : "from-indigo-300/50"}`} />
              <span className={`text-xs font-medium flex items-center gap-1 ${isDark ? "text-violet-400" : "text-indigo-600"}`}>
                <Brain size={12} /> Claude&apos;s Take on This Task
              </span>
              <div className={`h-px flex-1 bg-gradient-to-l to-transparent ${isDark ? "from-violet-500/30" : "from-indigo-300/50"}`} />
            </div>
            {claudeLoading ? (
              <div className="flex items-center justify-center py-6 gap-2">
                <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? "bg-violet-400" : "bg-indigo-500"}`} style={{ animationDelay: "0ms" }} />
                <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? "bg-violet-400" : "bg-indigo-500"}`} style={{ animationDelay: "150ms" }} />
                <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? "bg-violet-400" : "bg-indigo-500"}`} style={{ animationDelay: "300ms" }} />
                <span className={`text-xs ml-2 ${isDark ? "text-violet-400/60" : "text-indigo-500/60"}`}>Analyzing your task...</span>
              </div>
            ) : (
              <>
                {detectTaskContext(task.text).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {detectTaskContext(task.text).map((ctx) => (
                      <span key={ctx} className={`text-xs px-2 py-0.5 rounded-md border capitalize ${isDark ? "bg-violet-600/10 border-violet-500/15 text-violet-400" : "bg-indigo-50 border-indigo-100 text-indigo-700"}`}>
                        {ctx} task detected
                      </span>
                    ))}
                  </div>
                )}
                {tips.map((tip, i) => (
                  <div key={i} className={`flex items-start gap-3 p-3 rounded-xl border transition-all duration-200 ${isDark ? "bg-violet-600/5 border-violet-500/10 hover:border-violet-500/20" : "bg-white/50 border-indigo-100 hover:border-indigo-200 shadow-sm"}`}>
                    <span className="text-lg flex-shrink-0 mt-0.5">{tip.icon}</span>
                    <div>
                      <p className={`text-sm font-semibold ${isDark ? "text-violet-300" : "text-indigo-800"}`}>{tip.title}</p>
                      <p className={`text-xs mt-0.5 leading-relaxed ${isDark ? "text-zinc-400" : "text-stone-500"}`}>{tip.desc}</p>
                    </div>
                  </div>
                ))}
                <div className="flex gap-2 mt-1">
                  <button onClick={refreshTips} className={`flex-1 flex items-center justify-center gap-1.5 text-xs py-2 rounded-xl transition-colors ${isDark ? "text-violet-400/70 hover:text-violet-300 hover:bg-violet-600/5" : "text-indigo-500 hover:text-indigo-700 hover:bg-white border border-transparent hover:border-indigo-100 shadow-sm"}`}>
                    <Zap size={12} /> New tip
                  </button>
                  <a
                    href={claudeSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-xl border transition-all ${isDark ? "text-violet-300 bg-violet-600/15 border-violet-500/20 hover:bg-violet-600/25 hover:border-violet-500/30" : "text-indigo-700 bg-white border-indigo-200 hover:bg-indigo-50 shadow-sm hover:shadow"}`}
                  >
                    <ExternalLink size={12} /> Ask Claude for more help
                  </a>
                </div>
              </>
            )}
          </div>
        )}

        {showSubtasks && !task.completed && (
          <div className="mt-4 ml-8 space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <div className={`h-px flex-1 bg-gradient-to-r to-transparent ${isDark ? "from-fuchsia-500/30" : "from-fuchsia-300/50"}`} />
              <span className={`text-xs font-medium flex items-center gap-1 ${isDark ? "text-fuchsia-400" : "text-fuchsia-600"}`}>
                <Wand2 size={12} /> AI Task Breakdown
              </span>
              <div className={`h-px flex-1 bg-gradient-to-l to-transparent ${isDark ? "from-fuchsia-500/30" : "from-fuchsia-300/50"}`} />
            </div>
            
            <div className="space-y-1.5">
              {subtasks.map((st, i) => (
                <div key={st.id} className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 ${isDark ? "bg-fuchsia-600/5 border-fuchsia-500/10 hover:border-fuchsia-500/30" : "bg-white border-fuchsia-100/50 hover:border-fuchsia-200 shadow-sm"}`}>
                  <button onClick={() => toggleSubtask(st.id)} className="mt-0.5 flex-shrink-0 transition-transform hover:scale-110">
                    {st.completed
                      ? <CheckCircle2 size={16} className={`pointer-events-none ${isDark ? "text-fuchsia-400" : "text-fuchsia-500"}`} />
                      : <Circle size={16} className={`pointer-events-none ${isDark ? "text-zinc-500 hover:text-zinc-300" : "text-stone-400 hover:text-stone-600"}`} />}
                  </button>
                  <p className={`text-sm ${st.completed ? (isDark ? "line-through text-zinc-500" : "line-through text-stone-400") : (isDark ? "text-zinc-200" : "text-stone-700")}`}>
                    {st.text}
                  </p>
                </div>
              ))}
              
              {isGeneratingSubtasks && (
                <div className={`flex items-center gap-2 p-2.5 rounded-xl border animate-pulse ${isDark ? "bg-fuchsia-600/5 border-fuchsia-500/10" : "bg-fuchsia-50/50 border-fuchsia-100 shadow-sm"}`}>
                  <div className="flex gap-1 ml-1">
                    <div className={`w-1.5 h-1.5 rounded-full animate-bounce ${isDark ? "bg-fuchsia-400" : "bg-fuchsia-500"}`} style={{ animationDelay: "0ms" }} />
                    <div className={`w-1.5 h-1.5 rounded-full animate-bounce ${isDark ? "bg-fuchsia-400" : "bg-fuchsia-500"}`} style={{ animationDelay: "150ms" }} />
                    <div className={`w-1.5 h-1.5 rounded-full animate-bounce ${isDark ? "bg-fuchsia-400" : "bg-fuchsia-500"}`} style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className={`text-xs ml-2 ${isDark ? "text-fuchsia-400/60" : "text-fuchsia-600/60"}`}>Adding step...</span>
                </div>
              )}
            </div>
            
            {!isGeneratingSubtasks && subtasks.length > 0 && subtasks.every(st => st.completed) && (
              <div className={`text-center py-2 text-xs font-medium animate-in fade-in ${isDark ? "text-fuchsia-400" : "text-fuchsia-600"}`}>
                All steps completed! Time to check off the main task. ✨
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── STATS BAR ───────────────────────────────────────────────
function StatsBar({ tasks, isDark }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const pending = total - done;
  const oldest = tasks.filter((t) => !t.completed).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))[0];
  const oldestTime = oldest ? getTimeAgo(oldest.createdAt) : null;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {[
        { label: "Total", value: total, icon: <ListTodo size={16} />, color: isDark ? "text-zinc-300" : "text-stone-700" },
        { label: "Done", value: done, icon: <CheckCircle2 size={16} />, color: isDark ? "text-emerald-400" : "text-emerald-600" },
        { label: "Pending", value: pending, icon: <Target size={16} />, color: isDark ? "text-orange-400" : "text-orange-500" },
        { label: "Oldest", value: oldestTime ? oldestTime.text : "\u2014", icon: <Clock size={16} />, color: oldestTime ? (isDark ? pendingColors[oldestTime.level] : "text-rose-500") : (isDark ? "text-zinc-500" : "text-stone-400") },
      ].map((stat, i) => (
        <div key={i} className={`rounded-xl p-3 sm:p-4 border backdrop-blur-xl transition-all duration-300 ${isDark ? "bg-zinc-800/40 border-zinc-700/40" : "bg-white/60 border-white shadow-sm hover:shadow-md"}`}>
          <div className={`flex items-center gap-2 mb-1 ${isDark ? "text-zinc-500" : "text-stone-500"}`}>
            {stat.icon}
            <span className="text-xs font-medium uppercase tracking-wider">{stat.label}</span>
          </div>
          <p className={`text-xl sm:text-2xl font-bold ${stat.color}`}>{stat.value}</p>
        </div>
      ))}
      {total > 0 && (
        <div className="col-span-2 sm:col-span-4 mt-2">
          <div className="flex items-center gap-3">
            <div className={`flex-1 h-2.5 rounded-full overflow-hidden backdrop-blur-md ${isDark ? "bg-zinc-800" : "bg-stone-200/50 shadow-inner"}`}>
              <div className="h-full bg-gradient-to-r from-violet-500 to-emerald-400 rounded-full transition-all duration-700 ease-out shadow-sm" style={{ width: `${pct}%` }} />
            </div>
            <span className={`text-xs font-bold w-12 text-right ${isDark ? "text-zinc-400" : "text-stone-500"}`}>{pct}%</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── CATEGORY FILTER BAR ─────────────────────────────────────
function CategoryFilterBar({ categories, activeFilter, onFilterChange, tasks, onManage, isDark }) {
  const counts = {};
  for (const t of tasks) counts[t.category] = (counts[t.category] || 0) + 1;

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <FolderOpen size={14} className={isDark ? "text-zinc-500" : "text-stone-400"} />
          <span className={`text-xs font-medium uppercase tracking-wider ${isDark ? "text-zinc-500" : "text-stone-500"}`}>Categories</span>
        </div>
        <button onClick={onManage} className={`flex items-center gap-1 text-xs transition-colors ${isDark ? "text-zinc-600 hover:text-violet-400" : "text-stone-400 hover:text-indigo-600"}`}>
          <Settings size={12} /> Manage
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => onFilterChange("all")}
          className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-all duration-200 ${
            activeFilter === "all"
              ? isDark 
                ? "bg-zinc-700 border-zinc-600 text-zinc-100 ring-1 ring-white/10 shadow-sm"
                : "bg-white border-indigo-100 text-indigo-700 shadow-sm ring-1 ring-indigo-500/10"
              : isDark
                ? "bg-zinc-800/40 border-zinc-700/30 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-700/50 backdrop-blur-md"
                : "bg-white/50 border-white/60 text-stone-500 hover:text-stone-800 hover:bg-white/80 backdrop-blur-md"
          }`}
        >
          All ({tasks.length})
        </button>
        {categories.filter((c) => counts[c.id]).map((cat) => {
          const resolved = resolveCat(cat);
          const Icon = resolved.Icon;
          const isActive = activeFilter === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onFilterChange(cat.id)}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-all duration-200 backdrop-blur-md ${
                isActive 
                  ? resolved.bg + (isDark ? " ring-1 ring-white/10 shadow-sm" : " shadow-sm border-white")
                  : isDark 
                    ? "bg-zinc-800/40 border-zinc-700/30 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-700/50"
                    : "bg-white/50 border-white/60 text-stone-500 hover:text-stone-800 hover:bg-white/80"
              }`}
            >
              <Icon size={12} />
              {cat.label} ({counts[cat.id]})
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── TIME PERIOD TABS ────────────────────────────────────────
const TIME_PERIODS = [
  { id: "daily",   label: "Daily",   icon: Calendar,      desc: "Today's tasks" },
  { id: "monthly", label: "Monthly", icon: CalendarDays,  desc: "This month's goals" },
  { id: "yearly",  label: "Yearly",  icon: CalendarRange, desc: "Long-term objectives" },
];

// ─── SAMPLE DATA ─────────────────────────────────────────────
const SAMPLE_TASKS = [
  { id: 1, text: "Redesign the landing page hero section",       completed: false, category: "coding",   timePeriod: "monthly", createdAt: new Date(Date.now() - 86400000 * 12).toISOString() },
  { id: 2, text: "Write unit tests for the auth module",         completed: false, category: "coding",   timePeriod: "daily",   createdAt: new Date(Date.now() - 86400000 * 3).toISOString() },
  { id: 3, text: "Review and merge open pull requests",          completed: false, category: "work",     timePeriod: "daily",   createdAt: new Date(Date.now() - 3600000 * 5).toISOString() },
  { id: 4, text: "Set up CI/CD pipeline for staging",            completed: true,  category: "coding",   timePeriod: "monthly", createdAt: new Date(Date.now() - 86400000 * 7).toISOString() },
  { id: 5, text: "Update project dependencies to latest versions", completed: false, category: "coding", timePeriod: "monthly", createdAt: new Date(Date.now() - 86400000 * 25).toISOString() },
  { id: 6, text: "Buy groceries for the week",                   completed: false, category: "shopping", timePeriod: "daily",   createdAt: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: 7, text: "Read chapter 5 of System Design book",         completed: false, category: "learning", timePeriod: "monthly", createdAt: new Date(Date.now() - 86400000 * 8).toISOString() },
  { id: 8, text: "Go for a 30-minute run",                       completed: false, category: "health",   timePeriod: "daily",   createdAt: new Date(Date.now() - 86400000 * 1).toISOString() },
  { id: 9, text: "Learn a new programming language",             completed: false, category: "learning", timePeriod: "yearly",  createdAt: new Date(Date.now() - 86400000 * 45).toISOString() },
  { id: 10, text: "Run a half marathon",                         completed: false, category: "health",   timePeriod: "yearly",  createdAt: new Date(Date.now() - 86400000 * 60).toISOString() },
  { id: 11, text: "Ship the v2.0 product release",               completed: false, category: "work",     timePeriod: "yearly",  createdAt: new Date(Date.now() - 86400000 * 30).toISOString() },
];

// ─── MAIN APP ────────────────────────────────────────────────
export default function Taskmaster() {
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [tasks, setTasks] = useState(SAMPLE_TASKS);
  const [newTask, setNewTask] = useState("");
  const [newCategory, setNewCategory] = useState("work");
  const [newTimePeriod, setNewTimePeriod] = useState("daily");
  const [activeTimePeriod, setActiveTimePeriod] = useState("daily");
  const [activeView, setActiveView] = useState("tasks"); // "tasks" | "accomplishments"
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showManageModal, setShowManageModal] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const inputRef = useRef(null);
  const nextId = useRef(200);

  const [, setTick] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 60000);
    return () => clearInterval(interval);
  }, []);

  const addCategory = (cat) => {
    setCategories((prev) => [...prev, cat]);
  };

  const deleteCategory = (catId) => {
    setTasks((prev) => prev.map((t) => t.category === catId ? { ...t, category: "work" } : t));
    setCategories((prev) => prev.filter((c) => c.id !== catId));
    if (categoryFilter === catId) setCategoryFilter("all");
    if (newCategory === catId) setNewCategory("work");
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((prev) => [
      { id: nextId.current++, text: newTask.trim(), completed: false, category: newCategory, timePeriod: newTimePeriod, createdAt: new Date().toISOString() },
      ...prev,
    ]);
    setNewTask("");
    // We don't reset category here so they can keep adding to the same auto-detected category
    setShowCategoryPicker(false);
    inputRef.current?.focus();
  };

  const handleTaskInputChange = (e) => {
    const text = e.target.value;
    setNewTask(text);
    
    // Auto-categorization logic
    if (text.length > 3) {
      const contexts = detectTaskContext(text);
      if (contexts.length > 0) {
        // Map detected context to one of our actual category IDs if possible
        const predicted = contexts[0];
        // The contexts often match our default category IDs perfectly (work, coding, etc)
        // If it doesn't match perfectly, we can find a close match, but let's try direct first
        const match = categories.find(c => c.id === predicted || c.label.toLowerCase() === predicted);
        if (match && match.id !== newCategory) {
          setNewCategory(match.id);
          // Small animation effect on the button could be handled via state, 
          // but for now the sudden change in icon/color is a good indicator
        }
      }
    }
  };

  const toggleTask = (id) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));
  const updateTask = (id, text) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  const updateCategory = (id, category) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, category } : t)));

  const filtered = tasks.filter((t) => {
    const statusOk = statusFilter === "all" || (statusFilter === "active" ? !t.completed : t.completed);
    const catOk = categoryFilter === "all" || t.category === categoryFilter;
    const periodOk = t.timePeriod === activeTimePeriod;
    return statusOk && catOk && periodOk;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const selectedCatObj = categories.find((c) => c.id === newCategory) || categories[0];
  const resolvedSelected = resolveCat(selectedCatObj);
  const SelectedCatIcon = resolvedSelected.Icon;

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDark ? "bg-zinc-950 text-zinc-100" : "bg-stone-50 text-stone-800"}`}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl transition-colors duration-500 ${isDark ? "bg-violet-600/8" : "bg-indigo-300/20"}`} />
        <div className={`absolute top-1/2 -left-40 w-80 h-80 rounded-full blur-3xl transition-colors duration-500 ${isDark ? "bg-emerald-600/5" : "bg-teal-300/20"}`} />
        <div className={`absolute -bottom-40 right-1/3 w-72 h-72 rounded-full blur-3xl transition-colors duration-500 ${isDark ? "bg-orange-600/5" : "bg-rose-300/20"}`} />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 relative">
          <button
            onClick={() => setIsDark(!isDark)}
            className={`absolute right-0 top-0 p-2 rounded-full transition-all duration-300 backdrop-blur-xl border ${isDark ? "bg-zinc-800/50 border-zinc-700/50 text-zinc-400 hover:text-amber-400" : "bg-white/60 border-black/5 text-stone-500 hover:text-indigo-500 shadow-sm"}`}
            aria-label="Toggle Dark Mode"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium mb-4 transition-colors ${isDark ? "bg-violet-600/10 border-violet-500/20 text-violet-400" : "bg-indigo-50 border-indigo-200/50 text-indigo-600 shadow-sm"}`}>
            <Rocket size={14} /> Powered by Claude
          </div>
          
          {/* Tab Switcher */}
          <div className="flex justify-center mb-6">
            <div className={`flex p-1 rounded-full border backdrop-blur-xl ${isDark ? "bg-zinc-900/60 border-zinc-800" : "bg-stone-100 border-stone-200 shadow-inner"}`}>
              <button
                onClick={() => setActiveView("tasks")}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeView === "tasks" ? (isDark ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20" : "bg-white text-indigo-700 shadow-md") : (isDark ? "text-zinc-500 hover:text-zinc-300" : "text-stone-500 hover:text-stone-800")}`}
              >
                <ListTodo size={16} /> Taskmaster
              </button>
              <button
                onClick={() => setActiveView("accomplishments")}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeView === "accomplishments" ? (isDark ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20" : "bg-white text-emerald-700 shadow-md") : (isDark ? "text-zinc-500 hover:text-zinc-300" : "text-stone-500 hover:text-stone-800")}`}
              >
                <Trophy size={16} /> Accomplishments
              </button>
            </div>
          </div>

          <h1 className={`text-5xl sm:text-6xl font-claude font-medium tracking-tight bg-clip-text text-transparent bg-gradient-to-r transition-all duration-500 ${isDark ? "from-zinc-100 via-violet-200 to-zinc-100" : "from-stone-800 via-indigo-600 to-stone-800"}`}>
            {activeView === "tasks" ? "Taskmaster" : "Great Job"}
          </h1>
          <p className={`mt-3 text-sm transition-colors ${isDark ? "text-zinc-500" : "text-stone-500"}`}>
            {activeView === "tasks" ? "Smart task management with a zen touch" : "Take a moment to celebrate what you've achieved"}
          </p>
        </div>

        {activeView === "tasks" ? (
          <>
            {/* Time Period Tabs */}
        <div className={`flex gap-1 p-1.5 border rounded-2xl mb-6 backdrop-blur-xl transition-all duration-300 ${isDark ? "bg-zinc-800/40 border-zinc-700/40" : "bg-white/60 border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]"}`}>
          {TIME_PERIODS.map((period) => {
            const PIcon = period.icon;
            const isActive = activeTimePeriod === period.id;
            const periodTasks = tasks.filter((t) => t.timePeriod === period.id);
            const pendingCount = periodTasks.filter((t) => !t.completed).length;
            return (
              <button
                key={period.id}
                onClick={() => { setActiveTimePeriod(period.id); setNewTimePeriod(period.id); }}
                className={`flex-1 flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? isDark 
                      ? "bg-gradient-to-b from-violet-600/20 to-violet-600/5 border border-violet-500/30 text-violet-300 shadow-lg shadow-violet-500/5"
                      : "bg-gradient-to-b from-indigo-50 to-white border border-indigo-100 text-indigo-700 shadow-md shadow-indigo-500/5"
                    : isDark
                      ? "text-zinc-500 hover:text-zinc-300 border border-transparent hover:bg-zinc-700/30"
                      : "text-stone-500 hover:text-stone-800 border border-transparent hover:bg-stone-100/50"
                }`}
              >
                <PIcon size={18} className={isActive ? (isDark ? "text-violet-400" : "text-indigo-600") : ""} />
                <span className="text-xs font-semibold">{period.label}</span>
                <span className={`text-xs ${isActive ? (isDark ? "text-violet-400/70" : "text-indigo-500/80") : (isDark ? "text-zinc-600" : "text-stone-400")}`}>
                  {pendingCount} pending
                </span>
              </button>
            );
          })}
        </div>

        {/* Add task */}
        <div className="mb-6 space-y-2">
          <div className="flex gap-2 relative">
            <button
              onClick={() => setShowCategoryPicker(!showCategoryPicker)}
              className={`flex items-center gap-1.5 px-3 py-3 rounded-xl border text-xs font-medium transition-all ${resolvedSelected.bg} ${!isDark && "shadow-sm backdrop-blur-md"}`}
              title="Pick category"
            >
              <SelectedCatIcon size={15} />
              <span className="hidden sm:inline">{selectedCatObj.label}</span>
              <ChevronDown size={12} />
            </button>
            <input
              ref={inputRef}
              value={newTask}
              onChange={handleTaskInputChange}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              onFocus={() => setShowCategoryPicker(false)}
              placeholder="What needs a calm mind today?"
              className={`flex-1 rounded-xl px-4 py-3 text-sm outline-none transition-all backdrop-blur-xl border ${isDark ? "bg-zinc-800/60 border-zinc-700/50 text-zinc-100 placeholder-zinc-500 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10" : "bg-white/70 border-white/80 text-stone-800 placeholder-stone-400 focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/20 shadow-[0_4px_20px_rgb(0,0,0,0.03)]"}`}
            />
            <button
              onClick={addTask}
              className={`px-4 py-3 rounded-xl font-medium text-sm flex items-center gap-2 transition-all duration-200 active:scale-95 ${isDark ? "bg-violet-600 hover:bg-violet-500 text-white hover:shadow-lg hover:shadow-violet-600/20" : "bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg hover:shadow-indigo-600/20"}`}
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
          {showCategoryPicker && (
            <div className={`p-3 border rounded-2xl absolute z-10 w-full mt-2 backdrop-blur-xl shadow-xl transition-all ${isDark ? "bg-zinc-800/90 border-zinc-700/60 shadow-black/40" : "bg-white/90 border-white shadow-[0_12px_40px_rgb(0,0,0,0.08)]"}`}>
              <CategoryPicker
                categories={categories}
                selected={newCategory}
                onSelect={(id) => { setNewCategory(id); setShowCategoryPicker(false); }}
                onOpenCreate={() => { setShowCategoryPicker(false); setShowCreateModal(true); }}
                isDark={isDark}
              />
            </div>
          )}
        </div>

        {/* Status filter */}
        <div className={`flex gap-1 p-1 border rounded-xl mb-4 backdrop-blur-xl transition-all ${isDark ? "bg-zinc-800/40 border-zinc-700/30" : "bg-white/50 border-white shadow-sm"}`}>
          {["all", "active", "done"].map((f) => {
            const periodTasks = tasks.filter((t) => t.timePeriod === activeTimePeriod);
            const count = f === "all" ? periodTasks.length : f === "active" ? periodTasks.filter((t) => !t.completed).length : periodTasks.filter((t) => t.completed).length;
            return (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`flex-1 py-2 text-xs font-medium rounded-lg capitalize transition-all duration-200 ${
                  statusFilter === f 
                    ? isDark ? "bg-zinc-700 text-zinc-100 shadow-sm" : "bg-white text-stone-800 shadow-sm border border-black/5" 
                    : isDark ? "text-zinc-500 hover:text-zinc-300" : "text-stone-500 hover:text-stone-700"
                }`}
              >
                {f} ({count})
              </button>
            );
          })}
        </div>

        {/* Category filter */}
        <CategoryFilterBar
          categories={categories}
          activeFilter={categoryFilter}
          onFilterChange={setCategoryFilter}
          tasks={tasks.filter((t) => t.timePeriod === activeTimePeriod)}
          onManage={() => setShowManageModal(true)}
          isDark={isDark}
        />

        <StatsBar tasks={tasks.filter((t) => t.timePeriod === activeTimePeriod)} isDark={isDark} />

        {/* Task list */}
        <div className="space-y-3">
          {sorted.length === 0 ? (
            <div className="text-center py-16">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl border mb-4 backdrop-blur-xl ${isDark ? "bg-zinc-800/40 border-zinc-700/30" : "bg-white/50 border-white shadow-sm"}`}>
                <CheckCircle2 size={28} className={isDark ? "text-emerald-500/50" : "text-emerald-500"} />
              </div>
              <p className={`text-sm ${isDark ? "text-zinc-500" : "text-stone-500"}`}>
                {statusFilter === "done" ? "No completed tasks yet" : statusFilter === "active" ? "All tasks done!" : "Add your first task above"}
              </p>
            </div>
          ) : (
            sorted.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                categories={categories}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onUpdate={updateTask}
                onUpdateCategory={updateCategory}
                onOpenCreate={() => setShowCreateModal(true)}
                isDark={isDark}
              />
            ))
          )}
        </div>

        {tasks.some((t) => t.completed && t.timePeriod === activeTimePeriod) && (
          <div className="mt-8 mb-4 text-center">
            <button onClick={() => setTasks((prev) => prev.filter((t) => !(t.completed && t.timePeriod === activeTimePeriod)))} className={`text-xs transition-colors underline underline-offset-4 ${isDark ? "text-zinc-600 hover:text-red-400" : "text-stone-400 hover:text-red-500"}`}>
              Clear completed tasks
            </button>
          </div>
        )}

        <div className={`mt-12 text-center text-xs ${isDark ? "text-zinc-700" : "text-stone-400"}`}>
          Click the <span className={isDark ? "text-violet-500" : "text-indigo-500"}>✦ Claude</span> button on any task for smart, task-specific suggestions
        </div>
          </>
        ) : (
          <AccomplishmentsView tasks={tasks} categories={categories} isDark={isDark} />
        )}
      </div>

      {/* Modals */}
      {showCreateModal && (
        <CreateCategoryModal
          onClose={() => setShowCreateModal(false)}
          onCreate={(cat) => { addCategory(cat); setShowCreateModal(false); }}
          existingIds={categories.map((c) => c.id)}
          isDark={isDark}
        />
      )}
      {showManageModal && (
        <ManageCategoriesModal
          categories={categories}
          onClose={() => setShowManageModal(false)}
          onDelete={deleteCategory}
          onAdd={addCategory}
          isDark={isDark}
        />
      )}
    </div>
  );
}