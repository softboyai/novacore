import { useState } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import {
  AudioLines,
  Bot,
  ChartNoAxesCombined,
  FileText,
  Image,
  MessageSquareText,
  Search,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";

const aiWays = [
  {
    id: "text",
    label: "Text and chat",
    Icon: MessageSquareText,
    summary: "Draft clear responses and support conversations.",
    examples: [["Health", "Draft patient information for a clinician to review."], ["SMEs", "Answer common customer questions from approved product details."], ["Agriculture", "Give farmers practical guidance in the language they use."]],
  },
  {
    id: "documents",
    label: "Documents and data entry",
    Icon: FileText,
    summary: "Read, check and organize documents.",
    examples: [["Finance", "Read loan applications and flag missing information."], ["NGOs", "Turn field forms into a draft donor report."], ["Trade", "Compare shipping records and customs documents for gaps."]],
  },
  {
    id: "images",
    label: "Images and video",
    Icon: Image,
    summary: "Find patterns in photos, scans and video.",
    examples: [["Agriculture", "Review phone photos for possible crop disease."], ["Health", "Flag scan areas for a clinician to inspect."], ["Hospitality", "Describe property photos for a listing draft."]],
  },
  {
    id: "voice",
    label: "Voice and speech",
    Icon: AudioLines,
    summary: "Turn spoken information into useful text.",
    examples: [["Health", "Turn spoken clinical notes into text for review."], ["Finance", "Summarize a call for a service agent."], ["Media", "Transcribe audio and draft subtitles for an editor."]],
  },
  {
    id: "prediction",
    label: "Prediction",
    Icon: ChartNoAxesCombined,
    summary: "Estimate what may happen next.",
    examples: [["Clinics", "Forecast medicine stock and service demand."], ["Hotels", "Estimate demand to help plan staffing."], ["Retail", "Forecast sales and inventory needs."]],
  },
  {
    id: "search",
    label: "Search and Q&A",
    Icon: Search,
    summary: "Answer from a chosen set of trusted sources.",
    examples: [["Universities", "Answer student questions using course material."], ["Legal", "Search a firm's documents and show sources."], ["Public services", "Answer questions from official policy pages."]],
  },
  {
    id: "optimization",
    label: "Optimization",
    Icon: SlidersHorizontal,
    summary: "Find workable routes, schedules and plans.",
    examples: [["Cooperatives", "Plan collection routes for local produce."], ["Hospitals", "Build staff schedules around agreed constraints."], ["Manufacturing", "Plan production against available capacity."]],
  },
  {
    id: "anomaly",
    label: "Anomaly detection",
    Icon: ShieldAlert,
    summary: "Flag unusual activity for a person to check.",
    examples: [["SACCOs", "Surface unusual transactions for an officer."], ["NGOs", "Find duplicate or inconsistent beneficiary records."], ["Utilities", "Flag unusual meter readings for review."]],
  },
  {
    id: "agents",
    label: "Agents with approval",
    Icon: Bot,
    summary: "Complete bounded tasks with a person approving key actions.",
    examples: [["Logistics", "Prepare a delivery plan for an operator to approve."], ["SMEs", "Draft order updates before a staff member sends them."], ["Operations", "Collect task details and ask for approval before submitting."]],
  },
] as const;

export default function WaysAiTabs() {
  const [selected, setSelected] = useState<string>(aiWays[0].id);
  const active = aiWays.find((item) => item.id === selected) ?? aiWays[0];

  return (
    <TabsPrimitive.Root className="ai-tabs" value={selected} onValueChange={setSelected}>
      <div className="ai-tabs__aside">
        <TabsPrimitive.List className="ai-tabs__list" aria-label="Ways AI can be used">
          {aiWays.map(({ id, label, Icon }) => (
            <TabsPrimitive.Trigger className="ai-tabs__trigger" key={id} value={id}>
              <Icon size={15} strokeWidth={1.7} />{label}
            </TabsPrimitive.Trigger>
          ))}
        </TabsPrimitive.List>
        <div className="ai-tabs__panel">
          <label className="sr-only" htmlFor="ai-way-select">Choose an AI use type</label>
          <select className="ai-tabs__mobile-select" id="ai-way-select" value={selected} onChange={(event) => setSelected(event.target.value)}>
            {aiWays.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
          </select>
          <TabsPrimitive.Content className="ai-tabs__content" value={active.id} forceMount>
            <div className="ai-tabs__panel-head">
              <div><h3>{active.label}</h3><p>{active.summary}</p></div>
            </div>
            <div className="example-grid">
              {active.examples.map(([industry, text]) => (
                <article className="example-card" key={industry}>
                  <p>{text}</p>
                  <span>{industry}</span>
                </article>
              ))}
            </div>
          </TabsPrimitive.Content>
        </div>
      </div>
    </TabsPrimitive.Root>
  );
}
