import { Button, TextField } from "@mui/material";
import { SubmitHandler, useForm } from "react-hook-form";
import { TypeUserForm } from "../../../types/auth.types";
import { useInitialData } from "../useInitialData";
import { useUpdateSettings } from "../useUpdateSettings";
import styles from './SettingsPage.module.scss'
import { Heading } from "../../../components/UI/Heading/Heading";

export function SettingsPage() {
    const {register, handleSubmit, reset} = useForm<TypeUserForm>({
        mode: 'onChange'
    })

    useInitialData(reset)

    const { mutate, isPending } = useUpdateSettings()
    
    const onSubmit: SubmitHandler<TypeUserForm> = data => {
        const { password, ...rest } = data
        
        mutate({
            ...rest,
            password: password || undefined
        })
    }

    return (
      <div className={styles.settingsPage}>
        <Heading title="Настройки" />
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <TextField
            className={styles.Field}
            id="email"
            label="Email"
            placeholder="Введите email"
            focused
            {...register("email")}
          />
          <TextField
            className={styles.Field}
            id="name"
            label="Name"
            placeholder="Введите имя"
            focused
            {...register("name")}
          />
          <TextField
            className={styles.Field}
            id="password"
            label="Password"
            placeholder="Введите пароль"
            focused
            {...register("password")}
          />
          <Button type="submit" disabled={isPending} variant="outlined">
            Сохранить
          </Button>
        </form>
      </div>
    );
}