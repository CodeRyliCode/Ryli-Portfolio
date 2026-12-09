import {CASE_STUDIES} from "../constants/index.js";
import {motion} from "framer-motion";
import JobHuntDiagram from "./JobHuntDiagram.jsx";

const Tag = ({children}) => (
    <span className="mb-2 mr-2 inline-block rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-500">{children}</span>
);

const List = ({title, items, accent}) => (
    <div className="mb-6">
        <h5 className={`mb-2 text-sm font-semibold uppercase tracking-wider ${accent || "text-neutral-500"}`}>{title}</h5>
        <ul className="space-y-2">
            {items.map((item, i) => (
                <li key={i} className="flex gap-2 text-neutral-400">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-purple-500"/>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    </div>
);

const Projects = () => (
    <div id="projects" className="border-b border-neutral-900 pb-4">
        <motion.h1 whileInView={{opacity: 1, y: 0}}
                   initial={{opacity: 0, y: -100}}
                   transition={{duration: 0.5}}
                   className="my-20 text-center text-4xl">Projects</motion.h1>

        {CASE_STUDIES.map((p, idx) => (
            <motion.article key={p.id} id={p.id}
                            whileInView={{opacity: 1, y: 0}}
                            initial={{opacity: 0, y: 40}}
                            transition={{duration: 0.6}}
                            className={`mx-auto mb-16 max-w-5xl rounded-2xl border p-6 lg:p-10 ${idx === 0 ? "border-purple-500/40 bg-neutral-950/60" : "border-neutral-900"}`}>
                {idx === 0 && <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-pink-300">Featured</p>}
                <h2 className="mb-2 text-2xl font-semibold text-neutral-100 lg:text-3xl">{p.title}</h2>
                <p className="mb-6 text-lg text-neutral-400">{p.tagline}</p>

                {p.diagram && <JobHuntDiagram/>}

                <div className="grid gap-x-10 lg:grid-cols-2">
                    <div>
                        <List title="The problem" items={[p.problem]}/>
                        <List title="What I built" items={p.built}/>
                    </div>
                    <div>
                        {p.guardrails && <List title="Guardrails" items={p.guardrails} accent="text-pink-300"/>}
                        <List title="Results" items={p.results} accent="text-purple-400"/>
                    </div>
                </div>
                <div className="mt-2">{p.technologies.map(t => <Tag key={t}>{t}</Tag>)}</div>
                {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer"
                       className="mt-4 inline-block border-b border-purple-400 text-purple-300 hover:text-purple-200">
                        Visit {p.title} →
                    </a>
                )}
            </motion.article>
        ))}

    </div>
);
export default Projects;
