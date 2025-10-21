import type { ProjectType } from '@/types'
import { FaGithub } from "react-icons/fa";
import { RxExternalLink } from "react-icons/rx";

export default function CardProject({ data }: { data: ProjectType[] }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8 lg:p-0">
            {data.map(project => (
                <article key={project.title} className="bg-white/15 rounded-xl">
                    <div>
                        <img src="" alt="" />
                    </div>
                    <div className="p-8 space-y-5">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>

                        {project.github && (
                            <div className="flex flex-col md:flex-row gap-3">
                                <a
                                    href="#"
                                    target="_blank"
                                    className="w-full flex justify-center items-center gap-2 bg-black px-3 py-1.5 rounded-2xl cursor-pointer hover:scale-105 hover:transition-transform hover:shadow-[0_0_10px_#00E5C0,0_0_15px_#00E5C0] text-center"
                                >
                                    <FaGithub />
                                    GitHub
                                </a>
                                <a
                                    href="#"
                                    target="_blank"
                                    className="w-full flex justify-center items-center gap-2 rounded-2xl px-3 py-1.5 shadow-[0_0_2px_#00E5C0,0_0_4px_#00E5C0] cursor-pointer hover:scale-105 hover:transition-transform hover:shadow-[0_0_10px_#00E5C0,0_0_15px_#00E5C0] text-center"
                                >
                                    <RxExternalLink />
                                    Visitar
                                </a>
                            </div>
                        )}
                    </div>
                </article>
            ))}
        </div>
    )
}
