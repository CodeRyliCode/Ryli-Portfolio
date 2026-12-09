import {CONTACT} from "../constants/index.js";
import {motion} from "framer-motion"

const Contact = () => {
    return (
        <div id="contact" className="border-b border-neutral-900 pb-20">
            <motion.h1 whileInView={{opacity: 1, y: 0}}
                       initial={{opacity: 0, y: -100}}
                       transition={{duration: 0.5}}
                       className="my-10 text-center text-4xl">Get in Touch</motion.h1>
        <div className="text-center tracking-tighter">
            <motion.p whileInView={{opacity: 1, x: 0}}
                      initial={{opacity: 0, x: -100}}
                      transition={{duration: 1}}
                      className="my-4">{CONTACT.address}</motion.p>
            <a href={`mailto:${CONTACT.email}`} className="border-b">{CONTACT.email}</a>
            <div className="mt-6 flex justify-center gap-6 text-sm">
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="border-b border-neutral-700 hover:text-white">LinkedIn</a>
                <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="border-b border-neutral-700 hover:text-white">GitHub</a>
            </div>
        </div>
        </div>
    )
}
export default Contact
