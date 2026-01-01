import { useRef, useState } from "react";
import styles from "./ConsumptionCard.module.scss";
import { TextField } from "@mui/material";
import { Pencil, Trash, Trash2 } from "lucide-react";

interface ConsumptionCardProps {
  title: string;
  price: number;
  date: string;
  expanded: boolean | null;
  onClick: () => void;
}

export function ConsumptionCard({
  title,
  price,
  date,
  onClick,
}: ConsumptionCardProps) {
  return (
    <div className={styles.consumptionCard}>
      <h4>{title}</h4>

      <div className={styles.cardContainer}>
        <TextField value={title} className={styles.field} />
        <Pencil size={50} className={styles.pencilIcon} />
        <TextField value={price} className={styles.field} />
        <Pencil size={50} className={styles.pencilIcon} />
        <TextField
          value={new Date(date).toLocaleDateString("ru-RU")}
          className={styles.field}
        />
        <Pencil size={50} className={styles.pencilIcon} />
      </div>
    </div>
  );
}
