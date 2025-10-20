import { useState } from "react";
import StackContainer from "./StackContainer";
import { techStack } from "@/data/technologies";

export default function Stack() {
    const [active, setActive] = useState("server-side");

    const buttons = [
        { name: "server-side", label: "Server-side" },
        { name: "client-side", label: "Client-side" },
        { name: "lenguajes", label: "Lenguajes" },
        { name: "bases-datos", label: "Bases de datos" },
        { name: "tools-ides", label: "Tools & IDEs" },
    ];

    return (
        <section className="space-y-10 p-8 lg:p-0 mt-5">
            <div className="flex flex-wrap justify-center items-center gap-4">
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

            <div className="transition-opacity duration-500">
                {active === "server-side" && <StackContainer data={techStack.Backend} />}
                {active === "client-side" && <StackContainer data={techStack.Frontend} />}
                {active === "lenguajes" && <StackContainer data={techStack.Languages} />}
                {active === "bases-datos" && <StackContainer data={techStack.Databases} />}
                {active === "tools-ides" && <StackContainer data={techStack.Tools} />}
            </div>
        </section>
    );
}
