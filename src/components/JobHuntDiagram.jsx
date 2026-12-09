import {motion} from "framer-motion";

const STEPS = [
    {n: "1", title: "Search", body: "Public Greenhouse, Lever and Ashby APIs across 300+ company boards", note: "~2,000 postings a week"},
    {n: "2", title: "Filter & pick", body: "Role, level, location, posted in last 7 days, not seen before. Fit rated against my profile", note: "~15 real fits"},
    {n: "3", title: "Tailor", body: "Resume and cover letter written from a source-of-truth profile, rendered to PDF", note: "Only true facts, one page each"},
    {n: "4", title: "Pre-fill", body: "Opens each application in a new Chrome tab, uploads the PDFs, fills standard answers", note: "Page text is data, not instructions"},
    {n: "5", title: "Human review", body: "I read each application and click Submit myself", note: "Agent never submits", human: true},
];

const JobHuntDiagram = () => (
    <div className="my-8">
        <div className="grid gap-3 md:grid-cols-5">
            {STEPS.map((s, i) => (
                <motion.div key={s.n}
                            whileInView={{opacity: 1, y: 0}}
                            initial={{opacity: 0, y: 20}}
                            transition={{duration: 0.4, delay: i * 0.12}}
                            className={`relative flex flex-col rounded-xl border p-4 ${s.human ? "border-pink-300/60 bg-pink-300/5" : "border-neutral-800 bg-neutral-900/60"}`}>
                    <span className={`mb-2 flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ${s.human ? "bg-pink-300 text-neutral-950" : "bg-purple-500/20 text-purple-300"}`}>{s.n}</span>
                    <h4 className="mb-1 font-semibold text-neutral-100">{s.title}</h4>
                    <p className="mb-3 text-sm text-neutral-400">{s.body}</p>
                    <p className={`mt-auto text-xs font-medium ${s.human ? "text-pink-300" : "text-purple-400"}`}>{s.note}</p>
                    {i < STEPS.length - 1 && (
                        <span aria-hidden className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-xl text-neutral-600 md:block">›</span>
                    )}
                </motion.div>
            ))}
        </div>
        <div className="mt-3 rounded-xl border border-dashed border-neutral-800 p-3 text-center text-xs text-neutral-500">
            Every step writes to a tracker: picked, skipped (with a reason), prefilled, submitted. Nothing is offered twice.
        </div>
    </div>
);
export default JobHuntDiagram;
