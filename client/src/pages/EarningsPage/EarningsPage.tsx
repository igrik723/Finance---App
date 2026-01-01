import { SubmitHandler, useForm } from "react-hook-form";
import { Heading } from "../../components/UI/Heading/Heading";
import { TypeEarningFormState } from "../../types/earning.types";
import { NameForm } from "../../components/UI/forms/nameForm/NameForm";
import { PriceForm } from "../../components/UI/forms/priceForm/PriceForm";
import { MyDatePicker } from "../../components/UI/forms/date-picker/MyDatePicker";
import { Button } from "@mui/material";
import styles from "./EarningsPage.module.scss";
import { useCreateEarning } from "./hooks/useCreateEarning";
import dayjs from "dayjs";

export function EarningsPage() {
  const { register, reset, handleSubmit, control } = useForm({
    mode: "onChange",
  });
    
    const createEarning = useCreateEarning()

  const onSubmit: SubmitHandler<TypeEarningFormState> = (data) => {
    const formattedData = {
      ...data,
        price: Number(data.price),
    };
      console.log(formattedData)
      createEarning(formattedData)
      reset()
  };

  return (
    <div>
      <Heading title="Доходы" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.formWrapper}>
          <h3 className={styles.title}>Добавить доход</h3>
          <NameForm register={register} />
          <PriceForm register={register} />
          <MyDatePicker name="date" control={control} label="Дата доходов" />
          <Button type="submit" variant="outlined" className={styles.createBtn}>
            Добавить
          </Button>
        </div>
      </form>
    </div>
  );
}
