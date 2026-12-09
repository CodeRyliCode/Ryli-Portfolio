import ryliLogo from "../assets/ryliLogo.png"
import {FaLinkedin, FaGithub} from "react-icons/fa";
import {HiOutlineMail} from "react-icons/hi";
import {CONTACT} from "../constants/index.js";

const NavBar = () => (
    <nav className="mb-20 flex items-center justify-between py-6">
        <div className="flex flex-shrink-0 items-center">
            <img className="mx-2 w-10" src={ryliLogo} alt="Ryli Davis logo"/>
        </div>
        <div className="m-8 flex items-center justify-center gap-5 text-2xl">
            <a href="#projects" className="text-base text-neutral-300 hover:text-white">Projects</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white"><FaLinkedin/></a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white"><FaGithub/></a>
            <a href={`mailto:${CONTACT.email}`} aria-label="Email" className="hover:text-white"><HiOutlineMail/></a>
        </div>
    </nav>
)
export default NavBar
