import { useState } from "react";
import { Heading } from "../../components/UI/Heading/Heading";
import { useConsumptionByPerion } from "./hooks/useConsumptionByPeriod";
import styles from "./StatisticPage.module.scss";
import { StatisticCard } from "./StatisticCard/StatisticCard";
import { useEarningByPeriod } from "./hooks/useEarningByPeriod";

export function StatisticPage() {
  const { consData } = useConsumptionByPerion();
const { earnData } = useEarningByPeriod();

  const consumptionData = [
    {
      title: "За сегодня",
      data: consData?.today.total,
      categories: consData?.today.byCategory,
    },
    {
      title: "За неделю",
      data: consData?.week.total,
      categories: consData?.week.byCategory,
    },
    {
      title: "За месяц",
      data: consData?.month.total,
      categories: consData?.month.byCategory,
    },
    {
      title: "За все время",
      data: consData?.total.total,
      categories: consData?.total.byCategory,
    },
  ];

  const earningData = [
    {
      title: "За сегодня",
      data: earnData?.today
    },
    {
      title: "За неделю",
      data: earnData?.week
    },
    {
      title: "За месяц",
      data: earnData?.month
    },
    {
      title: "За все время",
      data: earnData?.total
    },
  ];

  const [expendedIndex, setExpendenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setExpendenIndex((prev) => (prev === index ? null : index));
  };
  return (
    <div>
      <Heading title="Статистика" />

      <div className={styles.statisticContainer}>
        <div className={styles.statisticWrapper}>
          <h2 className={styles.mainTitle}>Расходы</h2>
          <div className={styles.cardsContainer}>
            {consumptionData?.map((card, index) => (
              <StatisticCard
                key={card.title}
                title={card.title}
                data={card.data}
                categories={card.categories}
                expanded={index === expendedIndex}
                onClick={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>

        <div className={styles.statisticWrapper}>
          <h2 className={styles.mainTitle}>Доходы</h2>
          <div className={styles.cardsContainer}>
            {earningData?.map((card, index) => (
              <StatisticCard
                key={card.title}
                title={card.title}
                data={card.data}
                categories={null}
                expanded={null}
                onClick={() => null}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatisticPage;
