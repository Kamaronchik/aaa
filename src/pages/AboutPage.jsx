import innovation from "../assets/picture.png";
import starit from "../assets/stairs.png";

export default function AboutPage() {
    return (
        <main>
            <div className="bg-cyan-500 text-center py-14 px-4">
                <p className="text-yellow-300 text-sm mb-3">О НАШЕМ БРЕНДЕ</p>

                <h1 className="text-white text-3xl md:text-5xl font-bold">
                    TRUE — СОВРЕМЕННОЕ
                    <br />
                    ФИТНЕС-ОБОРУДОВАНИЕ
                </h1>
            </div>

            <div className="relative w-full h-[260px] md:h-[520px]">
                <img
                    src={innovation}
                    alt="Fitness innovation"
                    className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 flex items-center justify-center px-4">
                    <div className="bg-white/95 p-6 md:p-10 max-w-xl text-center shadow-lg">
                        Это современное оборудование с высокими технологиями и
                        надежностью, используемое в лучших фитнес-залах мира.
                    </div>
                </div>
            </div>

            <div className="bg-cyan-500 text-white text-center py-8 text-xl md:text-3xl font-bold">
                НАШИ ИННОВАЦИИ
            </div>

            <div className="w-full mx-auto px-6 py-12 bg-[#01AEE7]">
                <div className="flex flex-wrap justify-center gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                        <div
                            key={item}
                            className="w-full sm:w-[45%] md:w-[22%] bg-white shadow-md overflow-hidden"
                        >
                            <img
                                src={starit}
                                className="w-full h-40 object-cover"
                                alt=""
                            />
                            <p className="p-3 text-sm">
                                Тренажер Лестница TRUE Palisade
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}