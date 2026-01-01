import { FormControl, Input, InputAdornment, InputLabel } from "@mui/material";
import styles from "./PriceForm.module.scss";

export interface PriceFormProps {
  register: any;
}

export function PriceForm({ register }: PriceFormProps) {
  return (
    <div className={styles.consumptionPrice}>
      <FormControl
        fullWidth
        focused
        className={styles.input}
        variant="standard"
      >
        <InputLabel>Цена</InputLabel>
        <Input
          className={`${styles.inputText} ${styles.noSpin}`}
          id="price"
          type="number"
          startAdornment={
            <InputAdornment
              disableTypography
              position="start"
              sx={{ color: "white" }}
            >
              ₽
            </InputAdornment>
          }
          onKeyDown={(e) => {
            if (["-", "+", "e", "E", ".", ","].includes(e.key)) {
              e.preventDefault();
            }
          }}
          {...register("price", {
            required: "required price",
          })}
        />
      </FormControl>
    </div>
  );
}
