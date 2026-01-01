import { Heading } from "../../components/UI/Heading/Heading";
import styles from "./ConsumptionPage.module.scss";
import { Button } from "@mui/material";
import { MyDatePicker } from "../../components/UI/forms/date-picker/MyDatePicker";
import { SubmitHandler, useForm } from "react-hook-form";
import { TypeConsumptionFormState } from "../../types/consumption.types";
import { useCreateConsumption } from "./hooks/useCreateConsumption";
import dayjs from "dayjs";
import { ConsumptionCategoryList } from "./ConsumptionCategoryList/ConsumptionCategoryList";
import ConsumptionChart from "./ConsumptionChart/ConsumptionChart";
import { NameForm } from "../../components/UI/forms/nameForm/NameForm";
import { PriceForm } from "../../components/UI/forms/priceForm/PriceForm";
import { useState } from "react";
import { DropDownMenu } from "../../components/UI/dropDownMenu/DropDownMenu";
import { ConsumptionList } from "./ConsumptionList/ConsumptionList";
import { AnimatePresence, motion } from "framer-motion";

export function ConsumptionPage() {
  const { register, reset, handleSubmit, control } =
    useForm<TypeConsumptionFormState>({
      mode: "onChange",
    });

  const createConsumption = useCreateConsumption();
  const [isListOpen, setIsListOpen] = useState(false);

  const onSubmit: SubmitHandler<TypeConsumptionFormState> = (data) => {
    const formattedData = {
      ...data,
      price: Number(data.price),
      date: dayjs(data.date).toISOString(),
    };
    createConsumption(formattedData);
    reset();
  };

  return (
    <div className={styles.consumptionPage}>
      <Heading title="Расходы" />
      <div className={styles.chartWrapper}>
        <div className={styles.form}>
          <h3 className={styles.handler}>Данные о покупке</h3>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <ConsumptionCategoryList name={"categoryId"} control={control} />
            </div>
            <div>
              <NameForm register={register} />
              <PriceForm register={register} />
              <MyDatePicker
                name="date"
                control={control}
                label="Дата покупки"
              />
              <Button
                type="submit"
                className={styles.createBtn}
                variant="outlined"
              >
                Добавить
              </Button>
            </div>
          </form>
        </div>
        <div>
          <ConsumptionChart />
          <div className={styles.listWrapper}>
            <DropDownMenu title="Все расходы" onToggle={setIsListOpen} />
            <AnimatePresence>
              {isListOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <ConsumptionList />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
