import {HERO_CONTENT} from "../constants/index.js";
import ryliProfilePic from "../assets/ryliHeadshot.jpg"
import {motion} from "framer-motion"

const container = (delay) => ({
    hidden: { x: -100, opacity: 0},
    visible: {
        x: 0,
        opacity: 1,
        transition: {duration: 0.5, delay: delay}
    }
})
const Hero = () => {
    return (
        <div className="border-b border-neutral-900 pb-4 lg:mb-35">
        <div className="flex flex-wrap">
            <div className="w-full lg:w-1/2">
                <div className="flex flex-col items-center lg:items-start">
                    <motion.h1 variants={container(0)}
                               initial="hidden"
                               animate="visible"
                               className="pb-16 text-6xl font-thin tracking-tight lg:mt-16 lg:text-8xl">Ryli Davis</motion.h1>
               <motion.span variants={container(0.5)}
                            initial="hidden"
                            animate="visible" className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text text-3xl tracking-tight text-transparent">
                   Full-Stack Software Engineer
               </motion.span>
                    <motion.p variants={container(1)}
                              initial="hidden"
                              animate="visible" className="my-2 max-w-xl py-6">{HERO_CONTENT}</motion.p>
                    <motion.div variants={container(1.3)} initial="hidden" animate="visible" className="flex gap-4">
                        <a href="#job-hunt-agent" className="rounded-full bg-purple-500 px-5 py-2 text-sm font-medium text-white hover:bg-purple-400">See my AI agent project</a>
                        <a href="#contact" className="rounded-full border border-neutral-700 px-5 py-2 text-sm font-medium hover:border-neutral-400">Get in touch</a>
                    </motion.div>
                </div>
            </div>
            <div className="w-full lg:w-1/2 lg:p-8">
                <div className="flex justify-center">
                    <motion.img initial={{x: 100, opacity: 0}}
                                animate={{x: 0, opacity: 1}}
                                transition={{duration: 1, delay: 1.2}} src={ryliProfilePic} alt="Ryli Davis" className="w-full max-w-sm rounded-2xl shadow-2xl shadow-purple-950/40"/>
                </div>
            </div>
        </div>
        </div>
    )
}
export default Hero
