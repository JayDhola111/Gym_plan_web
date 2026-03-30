import React, { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  CalendarDays,
  Dumbbell,
  Brain,
  Briefcase,
  Apple,
  BookOpen,
  CheckCircle2,
  Moon,
  Flame,
  Target,
  NotebookPen,
  Clock3,
  ChevronRight,
  Sparkles,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const dailyTimeline = [
  { time: "06:15", task: "Wake up, water, wash face, no phone" },
  { time: "06:20–06:30", task: "Light warm-up and back-safe activation" },
  { time: "06:30–07:40", task: "Gym / walk / cardio depending on the day" },
  { time: "07:45–08:10", task: "Breakfast" },
  { time: "08:15–08:30", task: "Calm breathing and cool down mind" },
  { time: "08:30–08:45", task: "Read aloud practice" },
  { time: "08:45–08:55", task: "Write 3-line summary" },
  { time: "09:00–11:00", task: "Data Science / AI deep study" },
  { time: "11:15–11:35", task: "German speaking/listening" },
  { time: "11:40–12:15", task: "Job task: CV / LinkedIn / applications" },
  { time: "12:30–13:00", task: "Lunch" },
  { time: "13:15–14:00", task: "Knowledge hour" },
  { time: "14:15–15:15", task: "Portfolio project work" },
  { time: "20:00–20:30", task: "Dinner" },
  { time: "21:00–21:15", task: "Anger + memory + thought journal" },
  { time: "21:15–22:15", task: "Quiet evening, low light, no stimulating content" },
  { time: "22:30", task: "Sleep" },
];

const weeklyScript = {
  Monday: {
    reading: "Nachrichtenleicht",
    study: "SQL",
    gym: "Upper A",
    food: "Shake / dal-rice / skyr or quark / tofu dinner",
    personality: "Speak slowly and clearly",
    knowledge: "World affairs",
  },
  Tuesday: {
    reading: "Easy German transcript",
    study: "Python",
    gym: "Lower A",
    food: "Oats+whey / rajma-rice / snack / paneer-tofu wrap",
    personality: "Listen more, interrupt less",
    knowledge: "Economics / business",
  },
  Wednesday: {
    reading: "Nachrichtenleicht article",
    study: "Statistics",
    gym: "Walk + mobility",
    food: "Shake / chole-roti / quark / khichdi",
    personality: "Assertive phrases",
    knowledge: "Psychology / human behavior",
  },
  Thursday: {
    reading: "Junior data job description aloud",
    study: "Machine Learning",
    gym: "Upper B",
    food: "Skyr bowl / tofu curry / roasted chana / paneer-tofu dinner",
    personality: "Posture and eye contact",
    knowledge: "History",
  },
  Friday: {
    reading: "Easy German",
    study: "Dashboarding / Power BI",
    gym: "Lower B",
    food: "Shake / masoor-rice / pudding / tofu stir-fry",
    personality: "Manners and gratitude",
    knowledge: "Technology / AI",
  },
  Saturday: {
    reading: "Self-introduction aloud",
    study: "Project + applications",
    gym: "Conditioning",
    food: "Oats+whey / chickpea bowl / skyr / pulao",
    personality: "Confidence and social expression",
    knowledge: "Communication / philosophy",
  },
  Sunday: {
    reading: "Simple explainer article",
    study: "Weekly review only",
    gym: "Rest / easy walk",
    food: "Shake / mixed dal / fruit / light dinner",
    personality: "Reflection and reset",
    knowledge: "Weekly summary",
  },
};

const gymPlan = {
  "Upper A": [
    "Push-up on bench — 4 x 8–12",
    "Chest-supported dumbbell row — 4 x 10",
    "Half-kneeling cable/band chest press — 3 x 10 each side",
    "Band/cable pulldown — 3 x 12",
    "Seated dumbbell lateral raise — 3 x 15",
    "Incline dumbbell curl — 3 x 12",
    "Band/cable triceps pressdown — 3 x 12",
    "Suitcase carry — 3 rounds",
    "Front plank — 3 x 20–30 sec",
  ],
  "Lower A": [
    "Goblet squat to box — 4 x 8–10",
    "Split squat — 3 x 8 each leg",
    "Dumbbell Romanian deadlift to mid-shin only — 3 x 10",
    "Glute bridge — 4 x 12",
    "Step-up — 3 x 10 each leg",
    "Standing calf raise — 4 x 15",
    "Pallof press — 3 x 12 each side",
    "Side plank — 3 x 20 sec each side",
  ],
  "Walk + mobility": [
    "Walk — 30–40 min",
    "Gentle cat-cow — 1 x 8",
    "Child’s pose only if comfortable",
    "Hip flexor stretch",
    "Piriformis stretch",
    "Dead bug — 2 x 6 each side",
  ],
  "Upper B": [
    "Incline dumbbell press — 4 x 8–10",
    "Chest-supported dumbbell row — 4 x 10",
    "Standing band/cable pulldown — 3 x 12",
    "Seated light dumbbell press — 3 x 10",
    "Chest-supported rear delt fly — 3 x 15",
    "Hammer curl — 3 x 12",
    "Overhead band triceps extension if pain-free — 3 x 12",
    "Farmer carry — 3 rounds",
    "Dead bug — 3 x 6 each side",
  ],
  "Lower B": [
    "Wall-supported partial squat — 3 x 12",
    "Goblet squat — 3 x 10",
    "Bulgarian split squat short range only if comfortable; otherwise normal split squat — 3 x 8 each leg",
    "Hip thrust — 4 x 10",
    "Single-leg Romanian deadlift with hand support — 3 x 8 each leg",
    "Band/sliding hamstring curl — 3 x 12",
    "Pallof hold — 3 x 20 sec each side",
    "Modified bird dog — 2 x 8 each side",
  ],
  Conditioning: [
    "Choose one: brisk walk 40 min / incline walk 25–30 min / elliptical 20–25 min / swimming",
    "Suitcase carry — 3 rounds",
    "Side plank — 3 rounds",
    "Dead bug — 2 rounds",
    "Glute bridge — 2 rounds",
  ],
  "Rest / easy walk": ["Easy walk", "Mobility", "No hard lifting"],
};

const foodPlan = {
  Monday: [
    "07:45 Breakfast — Shake",
    "12:30 Lunch — Dal + rice + salad + curd",
    "16:30 Snack — Skyr or quark",
    "20:00 Dinner — Tofu bhurji + 2 rotis + vegetables",
  ],
  Tuesday: [
    "07:45 Breakfast — Oats + milk + whey + banana",
    "12:30 Lunch — Rajma + rice + salad",
    "16:30 Snack — Skyr / quark / protein pudding",
    "20:00 Dinner — Paneer or tofu wrap + yogurt dip",
  ],
  Wednesday: [
    "07:45 Breakfast — Shake",
    "12:30 Lunch — Chole + 2 rotis + salad",
    "16:30 Snack — Quark bowl",
    "20:00 Dinner — Moong dal khichdi + curd + vegetables",
  ],
  Thursday: [
    "07:45 Breakfast — Skyr bowl + oats + fruit",
    "12:30 Lunch — Tofu curry + rice",
    "16:30 Snack — Roasted chana + whey if needed",
    "20:00 Dinner — Paneer/tofu + vegetables + roti",
  ],
  Friday: [
    "07:45 Breakfast — Shake",
    "12:30 Lunch — Masoor dal + rice + curd",
    "16:30 Snack — Protein pudding or quark",
    "20:00 Dinner — Tofu stir-fry + rice or potatoes",
  ],
  Saturday: [
    "07:45 Breakfast — Oats + milk + whey + banana",
    "12:30 Lunch — Chickpea salad bowl + yogurt dressing",
    "16:30 Snack — Skyr or quark",
    "20:00 Dinner — Paneer/tofu pulao + raita",
  ],
  Sunday: [
    "07:45 Breakfast — Shake",
    "12:30 Lunch — Mixed dal + rotis + salad + curd",
    "16:30 Snack — Fruit + whey if needed",
    "20:00 Dinner — Light khichdi or soup + tofu/paneer sandwich",
  ],
};

const breakfastShake = [
  "300–350 ml milk",
  "1 scoop ON whey",
  "1 banana",
  "4 badam",
  "3 kaju",
  "2 halves akhrot",
  "1 anjir",
  "1 khajur",
  "Optional oats: 30–40 g",
];

const knowledgeHour = [
  "13:15–13:30 — Germany news / world news / economy / technology",
  "13:30–13:45 — Deep topic of the day",
  "13:45–14:00 — Write 5 bullets, explain aloud 2 minutes, save notes",
];

const readingPlan = {
  Monday: "Nachrichtenleicht article",
  Tuesday: "Easy German transcript or short section",
  Wednesday: "Nachrichtenleicht article",
  Thursday: "Junior Data Analyst / Data Scientist job description",
  Friday: "Easy German transcript",
  Saturday: "Self-introduction",
  Sunday: "Simple explainer article",
};

const personalityPlan = {
  Monday: ["Read aloud 10 minutes", "Speak slower than normal", "Record yourself for 2 minutes"],
  Tuesday: ["Let the other person finish", "Ask 2 follow-up questions", "Do not interrupt"],
  Wednesday: ["I understand your point.", "My view is...", "I am not comfortable with that.", "Let us solve this calmly."],
  Thursday: ["Shoulders relaxed", "Stand tall", "Eye contact 3 seconds", "No rushing your words"],
  Friday: ["Greet first", "Use names", "Say thank you properly", "Do not over-explain"],
  Saturday: ["Teach one thing you learned", "Write one thoughtful comment or post", "Practice self-introduction"],
  Sunday: ["Where was I calm?", "Where was I awkward?", "Where did I improve?"],
};

const careerTargets = [
  "25 applications per week",
  "5 networking messages",
  "2 mock interviews",
  "1 portfolio update",
  "1 LinkedIn post",
];

const nonNegotiables = [
  "Sleep on time",
  "Write things down immediately",
  "Do not argue while emotional",
  "Do your morning study block",
  "Train consistently, not heroically",
];

const legacyNotesKeys = ["master-plan-notes"];

function getTrainingChecklistTask(dayName) {
  const trainingType = weeklyScript[dayName]?.gym;

  if (trainingType === "Rest / easy walk") return "Recovery walk done";
  if (trainingType === "Walk + mobility") return "Walk and mobility done";
  if (trainingType === "Conditioning") return "Conditioning session done";
  if (!trainingType) return "Training done";

  return `${trainingType} workout done`;
}

function getStudyChecklistTask(dayName) {
  const studyType = weeklyScript[dayName]?.study;

  if (dayName === "Saturday") return "Project + applications study done";
  if (dayName === "Sunday") return "Weekly review done";
  if (!studyType) return "Deep study done";

  return `${studyType} deep study done`;
}

function getChecklistTemplate(dayName) {
  if (dayName === "Sunday") {
    return [
      "Wake up on time",
      getTrainingChecklistTask(dayName),
      "Breakfast done",
      "Breathing done",
      "Reading done",
      "Weekly summary written",
      getStudyChecklistTask(dayName),
      "Weekly reset done",
      "Journal done",
      "Sleep prep done",
    ];
  }

  return [
    "Wake up on time",
    "Morning warm-up done",
    getTrainingChecklistTask(dayName),
    "Breakfast done",
    "Breathing done",
    "Reading done",
    "Summary written",
    getStudyChecklistTask(dayName),
    "German practice done",
    "Job task done",
    "Knowledge hour done",
    dayName === "Saturday" ? "Project + applications block done" : "Project work done",
    "Journal done",
    "Sleep prep done",
  ];
}

function createChecklistState(dayName) {
  return Object.fromEntries(getChecklistTemplate(dayName).map((task) => [task, false]));
}

function createJournalState() {
  return {
    calm: "",
    anger: "",
    better: "",
    forgot: "",
    reason: "",
    tomorrow: "",
    grateful: "",
  };
}

function createQuickCaptureState() {
  return {
    top3: "",
    appointment: "",
    contact: "",
  };
}

function resolveInitialValue(initialValue) {
  return typeof initialValue === "function" ? initialValue() : initialValue;
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeWithInitialShape(initialValue, savedValue) {
  if (!isPlainObject(initialValue) || !isPlainObject(savedValue)) {
    return savedValue;
  }

  return Object.fromEntries(
    Object.keys(initialValue).map((key) => [
      key,
      Object.prototype.hasOwnProperty.call(savedValue, key) ? savedValue[key] : initialValue[key],
    ])
  );
}

function readLocalValue(key, initialValue, fallbackKeys = []) {
  const resolvedInitialValue = resolveInitialValue(initialValue);

  try {
    for (const storageKey of [key, ...fallbackKeys]) {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null) {
        return mergeWithInitialShape(resolvedInitialValue, JSON.parse(saved));
      }
    }
  } catch {}

  return resolvedInitialValue;
}

function useLocalState(key, initialValue, options = {}) {
  const { fallbackKeys = [] } = options;
  const [state, setState] = useState(() => readLocalValue(key, initialValue, fallbackKeys));
  const keyRef = useRef(key);

  useEffect(() => {
    if (keyRef.current === key) return;
    keyRef.current = key;
    setState(readLocalValue(key, initialValue, fallbackKeys));
  }, [fallbackKeys, initialValue, key]);

  useEffect(() => {
    if (keyRef.current !== key) return;
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);

  return [state, setState];
}

function SectionCard({ title, icon: Icon, children, action, subtitle }) {
  return (
    <Card className="rounded-[30px] border border-[#d7e3f3] bg-[linear-gradient(165deg,rgba(246,250,255,0.94),rgba(238,245,255,0.92))] shadow-[0_6px_18px_rgba(15,23,42,0.08)] backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 text-amber-200 shadow-[0_10px_18px_rgba(15,23,42,0.24)] ring-1 ring-slate-700/25">
                <Icon className="h-4 w-4" />
              </span>
              {title}
            </CardTitle>
            {subtitle ? <p className="text-sm leading-6 text-slate-500/95">{subtitle}</p> : null}
          </div>
          {action}
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function BulletList({ items }) {
  return (
    <div className="space-y-2.5">
      {items.map((item) => (
        <div key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
          <span className="mt-2 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function StatCard({ label, value, hint }) {
  return (
    <div className="rounded-[24px] border border-white/15 bg-white/10 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-sm">
      <div className="text-xs uppercase tracking-[0.18em] text-slate-300">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-sm text-slate-300">{hint}</div>
    </div>
  );
}

function TimelineRow({ time, task }) {
  return (
    <div className="group flex gap-4 rounded-[22px] border border-slate-200/90 bg-slate-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-[0_10px_22px_rgba(15,23,42,0.08)]">
      <div className="min-w-[116px] text-sm font-semibold tracking-tight text-slate-900">{time}</div>
      <div className="flex items-start gap-3 text-sm text-slate-700">
        <ChevronRight className="mt-0.5 h-4 w-4 text-cyan-600 group-hover:text-cyan-700" />
        <span>{task}</span>
      </div>
    </div>
  );
}

export default function PersonalMasterPlanDashboard() {
  const currentDayName = dayNames[new Date().getDay()];
  const [selectedDay, setSelectedDay] = useState(currentDayName);
  const todayPlan = weeklyScript[selectedDay];
  const checklistTemplate = useMemo(() => getChecklistTemplate(selectedDay), [selectedDay]);
  const notesKey = `master-plan-notes-${selectedDay}`;
  const checklistKey = `master-plan-checklist-${selectedDay}`;
  const journalKey = `master-plan-journal-${selectedDay}`;
  const quickCaptureKey = `master-plan-quick-capture-${selectedDay}`;
  const checklistInitialState = useMemo(() => createChecklistState(selectedDay), [selectedDay]);
  const [notes, setNotes] = useLocalState(notesKey, "", { fallbackKeys: legacyNotesKeys });
  const [dayTasks, setDayTasks] = useLocalState(checklistKey, checklistInitialState);
  const [journal, setJournal] = useLocalState(journalKey, createJournalState);
  const [quickCapture, setQuickCapture] = useLocalState(quickCaptureKey, createQuickCaptureState);

  const completion = useMemo(() => {
    const values = Object.values(dayTasks);
    if (values.length === 0) return 0;
    const done = values.filter(Boolean).length;
    return Math.round((done / values.length) * 100);
  }, [dayTasks]);

  const todayGym = gymPlan[todayPlan.gym] || [];
  const todayFood = foodPlan[selectedDay] || [];

  const toggleTask = (task) => {
    setDayTasks((prev) => ({ ...prev, [task]: !prev[task] }));
  };

  const resetSelectedDay = () => {
    setDayTasks(createChecklistState(selectedDay));
    setJournal(createJournalState());
    setQuickCapture(createQuickCaptureState());
    setNotes("");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_12%_0%,_rgba(251,146,60,0.18),_transparent_34%),radial-gradient(circle_at_86%_8%,_rgba(56,189,248,0.2),_transparent_30%),linear-gradient(180deg,#fcfdff_0%,#f2f6fb_100%)] text-slate-900">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-sky-300/18 blur-3xl" />
        <div className="absolute top-[22%] -right-20 h-80 w-80 rounded-full bg-cyan-300/16 blur-3xl" />
        <div className="absolute -bottom-24 left-[24%] h-80 w-80 rounded-full bg-slate-200/18 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 xl:grid-cols-[300px_1fr]">
          <aside className="space-y-4 xl:sticky xl:top-6 xl:self-start">
            <Card className="overflow-hidden rounded-[34px] border-0 bg-gradient-to-br from-[#0b1220] via-[#13243f] to-[#153a45] text-white shadow-[0_30px_90px_rgba(15,23,42,0.33)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,_rgba(251,146,60,0.34),_transparent_35%),radial-gradient(circle_at_88%_84%,_rgba(56,189,248,0.28),_transparent_33%)]" />
              <CardContent className="relative space-y-6 p-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    Personal Operating System
                  </div>
                  <h1 className="text-3xl font-semibold tracking-tight">Master Plan</h1>
                  <p className="text-sm leading-6 text-slate-300">
                    A professional dashboard for your discipline, focus, body, learning, and career growth.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Current day</span>
                    <Badge className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-white backdrop-blur-sm hover:bg-white/10">
                      {currentDayName}
                    </Badge>
                  </div>
                  <Progress
                    value={completion}
                    className="h-2.5 bg-white/15"
                    indicatorClassName="bg-gradient-to-r from-sky-300 via-cyan-300 to-teal-300"
                  />
                  <div className="text-xs text-slate-400">{completion}% of {selectedDay}&apos;s checklist completed</div>
                </div>

                <div className="grid gap-3">
                  <StatCard label="Focus" value={todayPlan.study} hint="Primary learning block" />
                  <StatCard label="Training" value={todayPlan.gym} hint="Body plan for today" />
                </div>

                <Button
                  onClick={resetSelectedDay}
                  className="w-full rounded-2xl bg-white text-[#14505c] shadow-[0_8px_20px_rgba(15,23,42,0.14)] hover:bg-sky-50"
                >
                  Reset {selectedDay} data
                </Button>
              </CardContent>
            </Card>

            <SectionCard title="Select day" icon={CalendarDays} subtitle="Switch the dashboard view for any day of the week.">
              <div className="grid grid-cols-2 gap-2">
                {dayNames.map((day) => (
                  <Button
                    key={day}
                    variant={selectedDay === day ? "default" : "outline"}
                    className={`justify-start rounded-2xl ${
                      selectedDay === day
                        ? "bg-slate-900 text-white hover:bg-slate-800"
                        : "border-slate-200 bg-slate-100/70 hover:bg-slate-100"
                    }`}
                    onClick={() => setSelectedDay(day)}
                  >
                    {day}
                  </Button>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Non-negotiables" icon={ShieldCheck} subtitle="These are your permanent standards.">
              <BulletList items={nonNegotiables} />
            </SectionCard>
          </aside>

          <main className="space-y-6">
            <Card className="overflow-hidden rounded-[34px] border border-white/10 bg-gradient-to-br from-[#111827] via-[#19324d] to-[#1f5b63] text-white shadow-[0_30px_90px_rgba(15,23,42,0.34)]">
              <CardContent className="relative p-6 md:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.14),_transparent_31%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.12),_transparent_28%)]" />
                <div className="relative grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
                  <div className="space-y-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Daily command center
                    </div>
                    <div className="space-y-3">
                      <h2 className="text-4xl font-semibold tracking-tight">{selectedDay}</h2>
                      <p className="max-w-2xl text-sm leading-7 text-slate-300">
                        Stay focused on one day only. Follow the structure, not your mood. Your system already knows what to do.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <Badge className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-white backdrop-blur-sm hover:bg-white/10">
                        Reading: {todayPlan.reading}
                      </Badge>
                      <Badge className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-white backdrop-blur-sm hover:bg-white/10">
                        Study: {todayPlan.study}
                      </Badge>
                      <Badge className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-white backdrop-blur-sm hover:bg-white/10">
                        Gym: {todayPlan.gym}
                      </Badge>
                      <Badge className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-white backdrop-blur-sm hover:bg-white/10">
                        Knowledge: {todayPlan.knowledge}
                      </Badge>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-[24px] border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                        <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Personality focus</div>
                        <div className="mt-2 text-base font-medium text-white">{todayPlan.personality}</div>
                      </div>
                      <div className="rounded-[24px] border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                        <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Food pattern</div>
                        <div className="mt-2 text-base font-medium text-white">{todayPlan.food}</div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
                    <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Morning sequence</div>
                    <div className="mt-3 text-lg font-medium leading-8 text-white">
                      Wake up → Water → Warm-up → Gym → Breakfast → Breathing → Reading → Study
                    </div>
                    <div className="mt-5 space-y-4">
                      <div>
                        <div className="text-sm text-slate-400">Best mindset</div>
                        <div className="mt-1 text-sm leading-6 text-slate-200">
                          Do not carry the whole month in your head. Execute one block at a time.
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm text-slate-300">
                          <span>{selectedDay}&apos;s execution</span>
                          <span>{completion}%</span>
                        </div>
                        <Progress
                          value={completion}
                          className="mt-2 h-2.5 bg-white/10"
                          indicatorClassName="bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="today" className="space-y-6">
              <TabsList className="grid h-auto grid-cols-2 gap-2 rounded-[26px] border border-[#c9d8ef] bg-[linear-gradient(165deg,#eef4ff,#e5efff)] p-2 shadow-[0_8px_20px_rgba(15,23,42,0.08)] md:grid-cols-6">
                <TabsTrigger value="today" className="rounded-2xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-900 data-[state=active]:to-slate-700 data-[state=active]:text-rose-100">Today</TabsTrigger>
                <TabsTrigger value="gym" className="rounded-2xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-900 data-[state=active]:to-slate-700 data-[state=active]:text-rose-100">Gym</TabsTrigger>
                <TabsTrigger value="food" className="rounded-2xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-900 data-[state=active]:to-slate-700 data-[state=active]:text-rose-100">Food</TabsTrigger>
                <TabsTrigger value="mind" className="rounded-2xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-900 data-[state=active]:to-slate-700 data-[state=active]:text-rose-100">Mind</TabsTrigger>
                <TabsTrigger value="career" className="rounded-2xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-900 data-[state=active]:to-slate-700 data-[state=active]:text-rose-100">Career</TabsTrigger>
                <TabsTrigger value="notes" className="rounded-2xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-900 data-[state=active]:to-slate-700 data-[state=active]:text-rose-100">Notes</TabsTrigger>
              </TabsList>

              <TabsContent value="today" className="space-y-6">
                <div className="grid gap-6 2xl:grid-cols-[1.2fr_0.8fr]">
                  <SectionCard title="Daily timetable" icon={CalendarDays} subtitle="Your full operating schedule for the day.">
                    <div className="space-y-3">
                      {dailyTimeline.map((item) => (
                        <TimelineRow key={`${item.time}-${item.task}`} time={item.time} task={item.task} />
                      ))}
                    </div>
                  </SectionCard>

                  <SectionCard
                    title="Execution checklist"
                    icon={CheckCircle2}
                    subtitle="Track completion and keep the day under control."
                    action={<Badge className="rounded-full bg-gradient-to-r from-slate-900 to-slate-700 text-rose-100 hover:from-slate-900 hover:to-slate-700">{completion}%</Badge>}
                  >
                    <div className="space-y-3">
                      {checklistTemplate.map((task) => (
                        <label key={task} className="flex cursor-pointer items-center gap-3 rounded-[22px] border border-slate-200 bg-slate-50/70 p-4 transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-sm">
                          <Checkbox checked={!!dayTasks[task]} onCheckedChange={() => toggleTask(task)} />
                          <span className={`text-sm ${dayTasks[task] ? "text-slate-400 line-through" : "text-slate-700"}`}>{task}</span>
                        </label>
                      ))}
                    </div>
                  </SectionCard>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <SectionCard title="Reading block" icon={BookOpen} subtitle="08:30–08:45">
                    <p className="text-sm leading-6 text-slate-700">{readingPlan[selectedDay]}</p>
                    <div className="mt-4 rounded-[20px] bg-slate-100/70 p-4 text-sm leading-6 text-slate-600">
                      1. Read 5 min
                      <br />2. Note 5 words
                      <br />3. Read again 5 min
                      <br />4. Summarize 3 min
                      <br />5. Record 2 min
                    </div>
                  </SectionCard>

                  <SectionCard title="Personality focus" icon={Target} subtitle="Your social and speaking theme for the day.">
                    <BulletList items={personalityPlan[selectedDay]} />
                  </SectionCard>

                  <SectionCard title="Knowledge hour" icon={Brain} subtitle={`13:15–14:00 • Theme: ${todayPlan.knowledge}`}>
                    <BulletList items={knowledgeHour} />
                  </SectionCard>

                  <SectionCard title="Journal prompts" icon={NotebookPen} subtitle="21:00–21:15">
                    <BulletList
                      items={[
                        "Today I felt calm when...",
                        "Today I got angry when...",
                        "My better response next time is...",
                        "Today I forgot...",
                        "The reason may be...",
                        "Tomorrow’s 3 main tasks are...",
                        "One thing I am grateful for is...",
                      ]}
                    />
                  </SectionCard>
                </div>
              </TabsContent>

              <TabsContent value="gym" className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
                  <SectionCard title="Training rules" icon={Dumbbell} subtitle="Protect your back and progress with control.">
                    <BulletList
                      items={[
                        "No ego lifting",
                        "No sharp pain",
                        "No exercise that increases leg tingling or numbness",
                        "Stop if symptoms are worse the next morning",
                        "Slow reps only",
                        "Neutral spine always",
                      ]}
                    />
                    <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-100/70 p-5">
                      <div className="text-sm font-semibold text-slate-900">Warm-up — 06:20–06:30</div>
                      <div className="mt-3">
                        <BulletList
                          items={[
                            "Brisk walk: 5–8 min",
                            "Heel slides: 2 x 10",
                            "Clamshells: 2 x 12",
                            "Dead bug breathing: 2 x 6 each side",
                            "Wall hip hinge drill: 2 x 8",
                            "Upper day only: band pull-aparts 2 x 15",
                          ]}
                        />
                      </div>
                    </div>
                  </SectionCard>

                  <SectionCard title={`${todayPlan.gym} — Today`} icon={Clock3} subtitle="Current training prescription">
                    <div className="mb-4 inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                      {selectedDay === "Sunday" ? "07:00–07:30" : selectedDay === "Wednesday" ? "06:30–07:15" : selectedDay === "Saturday" ? "06:30–07:20" : "06:30–07:40"}
                    </div>
                    <BulletList items={todayGym} />
                    <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-100/70 p-5 text-sm leading-6 text-slate-600">
                      Avoid for now: heavy back squat, heavy deadlift from floor, heavy bent-over barbell row, sit-ups/crunches, twisting under load.
                    </div>
                  </SectionCard>
                </div>
              </TabsContent>

              <TabsContent value="food" className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                  <SectionCard title="Breakfast shake" icon={Apple} subtitle="07:45–08:10 • Controlled and clean">
                    <BulletList items={breakfastShake} />
                    <div className="mt-5 rounded-[24px] border border-slate-200 bg-slate-100/70 p-5 text-sm leading-6 text-slate-600">
                      Whey rule: 1 scoop at breakfast is fine every day. Take a second scoop only if lunch or dinner is weak, delayed, or low-protein.
                    </div>
                  </SectionCard>

                  <SectionCard title={`${selectedDay} meal plan`} icon={Apple} subtitle="Daily vegetarian structure">
                    <BulletList items={todayFood} />
                    <div className="mt-5 rounded-[24px] border border-slate-200 bg-slate-100/70 p-5 text-sm leading-6 text-slate-600">
                      Food rules: protein 4 times per day, vegetables daily, water daily, sweets low, no random snacking, no very heavy late-night meal.
                    </div>
                  </SectionCard>
                </div>
              </TabsContent>

              <TabsContent value="mind" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-4">
                  <SectionCard title="Calm mind" icon={Moon} subtitle="08:15–08:30 breathing reset">
                    <BulletList items={["Sit upright", "Breathe in through nose for 4", "Breathe out slowly for 5", "Repeat for 5 minutes"]} />
                  </SectionCard>

                  <SectionCard title="Thought parking" icon={Brain} subtitle="Use anytime during the day">
                    <BulletList items={["Say: Not now", "Write one line in your notes", "Return to the task"]} />
                  </SectionCard>

                  <SectionCard title="Memory system" icon={NotebookPen} subtitle="08:55–09:00 / 21:10–21:15">
                    <BulletList items={["One task at a time", "Write it down immediately", "Use one notebook only", "Morning: write 3 main tasks", "Night: write what you forgot and tomorrow’s 3 tasks"]} />
                  </SectionCard>

                  <SectionCard title="Anger protocol" icon={Flame} subtitle="Use immediately when triggered">
                    <BulletList items={["Stop speaking", "Breathe for 1 minute", "Step away if needed", "Name the issue", "Return with calm words"]} />
                  </SectionCard>
                </div>
              </TabsContent>

              <TabsContent value="career" className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                  <SectionCard title="Career blocks" icon={Briefcase} subtitle="Job-building structure for every weekday">
                    <BulletList
                      items={[
                        "09:00–10:00 — Study one topic only",
                        `Today’s topic — ${todayPlan.study}`,
                        "10:00–11:00 — Solve exercises, write code, clean GitHub, make notes",
                        "11:15–11:35 — German speaking/listening",
                        "11:40–12:15 — Job task",
                        "14:15–15:15 — Portfolio project work",
                      ]}
                    />
                  </SectionCard>

                  <SectionCard title="Weekly targets" icon={Target} subtitle="Professional growth metrics">
                    <BulletList items={careerTargets} />
                    <div className="mt-5 rounded-[24px] border border-slate-200 bg-slate-100/70 p-5 text-sm leading-6 text-slate-600">
                      Target roles: Junior Data Analyst, BI / Reporting Analyst, Product / Business Analyst, Junior Data Scientist, AI / Automation Analyst.
                    </div>
                  </SectionCard>
                </div>
              </TabsContent>

              <TabsContent value="notes" className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
                  <SectionCard title="Quick capture" icon={NotebookPen} subtitle="Use this area to structure the day quickly.">
                    <div className="space-y-3">
                      <Input
                        value={quickCapture.top3}
                        onChange={(event) => setQuickCapture((prev) => ({ ...prev, top3: event.target.value }))}
                        placeholder="Today’s top 3 tasks"
                        className="h-11 rounded-2xl border-slate-200 bg-slate-50/70"
                      />
                      <Input
                        value={quickCapture.appointment}
                        onChange={(event) => setQuickCapture((prev) => ({ ...prev, appointment: event.target.value }))}
                        placeholder="One appointment"
                        className="h-11 rounded-2xl border-slate-200 bg-slate-50/70"
                      />
                      <Input
                        value={quickCapture.contact}
                        onChange={(event) => setQuickCapture((prev) => ({ ...prev, contact: event.target.value }))}
                        placeholder="One person to contact"
                        className="h-11 rounded-2xl border-slate-200 bg-slate-50/70"
                      />
                    </div>
                  </SectionCard>

                  <SectionCard title="Notes" icon={NotebookPen} subtitle="Saved separately for each day so your notes stay focused.">
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Write worries, ideas, reminders, and quick notes here..."
                      className="min-h-[300px] rounded-[24px] border-slate-200 bg-slate-50/70"
                    />
                  </SectionCard>
                </div>

                <SectionCard title="Night journal fields" icon={NotebookPen} subtitle="Structured reflection to close the day well.">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Textarea value={journal.calm} onChange={(e) => setJournal((prev) => ({ ...prev, calm: e.target.value }))} placeholder="Today I felt calm when..." className="min-h-[100px] rounded-[24px] border-slate-200 bg-slate-50/70" />
                    <Textarea value={journal.anger} onChange={(e) => setJournal((prev) => ({ ...prev, anger: e.target.value }))} placeholder="Today I got angry when..." className="min-h-[100px] rounded-[24px] border-slate-200 bg-slate-50/70" />
                    <Textarea value={journal.better} onChange={(e) => setJournal((prev) => ({ ...prev, better: e.target.value }))} placeholder="My better response next time is..." className="min-h-[100px] rounded-[24px] border-slate-200 bg-slate-50/70" />
                    <Textarea value={journal.forgot} onChange={(e) => setJournal((prev) => ({ ...prev, forgot: e.target.value }))} placeholder="Today I forgot..." className="min-h-[100px] rounded-[24px] border-slate-200 bg-slate-50/70" />
                    <Textarea value={journal.reason} onChange={(e) => setJournal((prev) => ({ ...prev, reason: e.target.value }))} placeholder="The reason may be..." className="min-h-[100px] rounded-[24px] border-slate-200 bg-slate-50/70" />
                    <Textarea value={journal.tomorrow} onChange={(e) => setJournal((prev) => ({ ...prev, tomorrow: e.target.value }))} placeholder="Tomorrow’s 3 main tasks are..." className="min-h-[100px] rounded-[24px] border-slate-200 bg-slate-50/70" />
                  </div>
                  <Textarea value={journal.grateful} onChange={(e) => setJournal((prev) => ({ ...prev, grateful: e.target.value }))} placeholder="One thing I am grateful for is..." className="mt-4 min-h-[100px] rounded-[24px] border-slate-200 bg-slate-50/70" />
                </SectionCard>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </div>
  );
}
