type StackContainerType = {
    data: {
        name: string;
        icon: string;
    }[];
};

export default function StackContainer({ data }: StackContainerType) {
    return (
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center items-center gap-5 md:gap-10 bg-white/5 backdrop-blur-md p-10 rounded-2xl border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            {data.map((item) => (
                <div
                    key={item.name}
                    className="group flex flex-col justify-center items-center gap-3 md:gap-4 p-5 md:p-6 rounded-2xl w-24 h-24 md:w-32 md:h-32
                    bg-gradient-to-br from-white/20 to-white/15 border border-white/20
                    hover:from-white/80 hover:to-white/60 hover:text-black hover:shadow-[0_0_20px_#00E5C0]
                    transition-all duration-300 cursor-pointer"
                >
                    <img
                        src={item.icon}
                        alt={item.name}
                        className="w-10 h-10 md:w-16 md:h-16 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                    <p className="text-sm md:text-base text-gray-200 font-medium group-hover:text-gray-900 transition-colors duration-300 text-center">
                        {item.name}
                    </p>
                </div>
            ))}
        </div>
    );
}
