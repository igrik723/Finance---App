import { FormControl, Input, InputLabel } from "@mui/material";
import styles from "./NameForm.module.scss";

interface NameFormProps {
  register: any;
}

export function NameForm({ register }: NameFormProps) {
  return (
    <div className={styles.consumptionName}>
      <FormControl
        focused
        fullWidth
        className={styles.input}
        variant="standard"
      >
        <InputLabel>Название</InputLabel>
        <Input
          className={styles.inputText}
          name="name"
          {...register("name", {
            required: "name required",
          })}
        />
      </FormControl>
    </div>
  );
}
