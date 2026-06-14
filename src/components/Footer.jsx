import rooftop from "../assets/rooftop.png";

export default function Footer() {
  return (
    <footer>
      <div className="relative h-[700px]">
        <img
          src={rooftop}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative h-full flex items-center justify-center px-6">
          <div className="bg-white p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-4">
              ПОЛУЧИТЕ ЭКСКЛЮЗИВНОЕ ПРЕДЛОЖЕНИЕ
            </h3>

            <p className="mb-6">
              Мы поможем подобрать оборудование для вашего клуба.
            </p>

            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Имя"
                className="border p-3"
              />

              <input
                type="email"
                placeholder="Email"
                className="border p-3"
              />

              <input
                type="tel"
                placeholder="+998 (99) 999-99-99"
                className="border p-3"
              />

              <button className="bg-cyan-500 text-white p-3 font-bold">
                ОТПРАВИТЬ
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-cyan-500 text-white">
        <div className="max-w-6xl mx-auto p-8 grid md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold mb-3">КАТАЛОГ</h4>

            <p>Кардио тренажеры</p>
            <p>Composite Strength</p>
            <p>True Stretch</p>
            <p>Сайклинг</p>
            <p>Силовые тренажеры</p>
          </div>

          <div>
            <h4 className="font-bold mb-3">ИНФОРМАЦИЯ</h4>

            <p>О бренде</p>
            <p>Преимущества</p>
            <p>Продукция</p>
            <p>Контакты</p>
          </div>

          <div>
            <h4 className="font-bold mb-3">КОНТАКТЫ</h4>

            <p>Политика конфиденциальности</p>
            <p>Контакты</p>
          </div>

          <div>
            <h4 className="font-bold mb-3">НОВОСТИ</h4>

            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 p-2 text-black"
              />

              <button className="bg-white text-cyan-500 px-4">
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}