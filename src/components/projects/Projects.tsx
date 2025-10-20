import { personalProjects, professionalProjects } from "@/data/projects";
import { useState } from "react";
import CardProject from "./CardProject";

export default function Projects() {
    const [active, setActive] = useState('personal')

    const buttons = [
        { name: "personal", label: "Personales" },
        { name: "professional", label: "Profesionales" }        
    ];

    return (
        <>
            <div className="flex flex-wrap justify-center items-center gap-4 my-8">
                {buttons.map((btn) => (
                    <button
                        key={btn.name}
                        onClick={() => setActive(btn.name)}
                        className={`px-5 py-2.5 rounded-full font-medium tracking-wide transition-all duration-300 cursor-pointer 
                        ${active === btn.name
                                ? "bg-secondary text-gray-950 shadow-[0_0_10px_#00E5C0,0_0_8px_#00E5C0]"
                                : "bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 hover:shadow-[0_0_5px_#00E5C0,0_0_10px_#00E5C0]"
                            }`}
                    >
                        {btn.label}
                    </button>
                ))}
            </div>

            {active === 'personal' 
                ? <CardProject data={personalProjects} /> 
                : <CardProject data={professionalProjects} />
            }
            
           
        </>
    )
}
