import coach from "../assets/coach.png";
import machine from "../assets/machine.png";
import character from "../assets/character.png";
import servise from "../assets/servise.png";

export default function Section() {
  return (
    <main>
      <div className="relative h-[500px]">
        <img src={coach} alt="" className="w-full h-full object-cover" />

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-center text-white text-5xl font-bold">
            TRUE FITNESS
            <br />
            ТРЕНАЖЕРЫ ИЗ США
          </h1>
        </div>
      </div>

      <div className="bg-cyan-500 py-6 text-center text-white font-bold">
        TRUE — ВЕДУЩИЙ МИРОВОЙ ПРОИЗВОДИТЕЛЬ
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <h2 className="text-4xl font-bold">
            TRUE <span className="text-cyan-500">FITNESS</span>
          </h2>

          <p className="my-6 text-lg">
            СОВРЕМЕННОЕ И НАДЕЖНОЕ ОБОРУДОВАНИЕ
            <br />
            ДЛЯ ФИТНЕС-КЛУБОВ
          </p>

          <a href="#" className="text-cyan-500 font-bold">
            КАРДИО ТРЕНАЖЕРЫ →
          </a>
        </div>

        <div className="flex-1 flex justify-center">
          <img src={machine} alt="" className="w-full max-w-md" />
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        <div className="relative h-80">
          <img
            src={character}
            alt=""
            className="w-full h-full object-cover"
          />

          <div className="absolute bottom-0 p-8 text-white">
            <h3 className="text-xl font-bold mb-2">
              ЛУЧШИЕ ХАРАКТЕРИСТИКИ
            </h3>

            <p>Современные технические показатели.</p>
          </div>
        </div>

        <div className="bg-cyan-500 p-8 flex items-end text-white">
          <div>
            <h3 className="text-xl font-bold mb-2">
              НИЗКАЯ СТОИМОСТЬ ВЛАДЕНИЯ
            </h3>

            <p>Низкие затраты на обслуживание.</p>
          </div>
        </div>

        <div className="p-8 flex items-end border">
          <div>
            <h3 className="text-xl font-bold mb-2">
              ВЫСОКОЕ КАЧЕСТВО И НАДЕЖНОСТЬ
            </h3>

            <p>До 5 лет гарантии на оборудование.</p>
          </div>
        </div>

        <div className="relative h-80">
          <img
            src={servise}
            alt=""
            className="w-full h-full object-cover"
          />

          <div className="absolute bottom-0 p-8 text-white">
            <h3 className="text-xl font-bold mb-2">
              КАЧЕСТВЕННЫЙ СЕРВИС
            </h3>

            <p>Быстрое обслуживание и наличие запчастей.</p>
          </div>
        </div>
      </div>
    </main>
  );
}