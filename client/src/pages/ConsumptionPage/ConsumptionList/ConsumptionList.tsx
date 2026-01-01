import { Trash } from "lucide-react";
import { useConsumption } from "../hooks/useConsumptions";
import { useDeleteConsumption } from "../hooks/useDeleteConsumption";
import { ConsumptionCard } from "./ConsumptionCard/ConsumptionCard";
import styles from "./ConsumptionList.module.scss";

export function ConsumptionList() {
  const { items } = useConsumption();
  const { deleteConsumption } = useDeleteConsumption();

  return (
    <div className={styles.consumptionList}>
      <h3>Список расходов</h3>
      <div className={styles.itemsContainer}>
        {items?.map((item) => (
          <div className={styles.itemContainer}>
            <ConsumptionCard
              title={item.name}
              price={item.price}
              date={item.date}
              expanded={null}
              onClick={() => null}
            />
            <Trash size={60}
              onClick={() => deleteConsumption(item.id)}
              className={styles.trashIcon}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
