import React, { useState, useEffect } from "react";
import Tariff from "../small-components/Tariff";

const Tariffs = () => {
  const [tariffs, setTariffs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetch("https://t-core.fit-hub.pro/Test/GetTariffs")
      .then((res) => res.json())
      .then((data) => {
        setTariffs(data);
        const best = data.find((t) => t.is_best);
        if (best) setSelectedId(best.id);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка при получении тарифов:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-white">Загрузка...</p>;

  const bestTariff = tariffs.find((t) => t.is_best);
  const otherTariffs = tariffs.filter((t) => !t.is_best);

  return (
    <section className="flex flex-col gap-3 bg-[#232829] px-70 py-8 text-white pt-[90px]">
      <h2 className="text-2xl font-bold mb-6">Выбери подходящий для себя <span className="text-[#FDB056]">тариф</span></h2>

      <div className="flex gap-5">
        <div className="flex-shrink-0">
          <img src="./men.png" alt="men" className="w-40 md:w-56" />
        </div>
        <div className="flex-1 flex flex-col gap-6">
          {bestTariff && (
            <div className="w-full" onClick={() => setSelectedId(bestTariff.id)}>
              <Tariff tariff={bestTariff} big highlight={selectedId === bestTariff.id} />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherTariffs.map((tariff) => (
              <div key={tariff.id} onClick={() => setSelectedId(tariff.id)}>
                <Tariff tariff={tariff} highlight={selectedId === tariff.id} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tariffs;
