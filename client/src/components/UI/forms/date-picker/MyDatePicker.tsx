import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import styles from './MyDatePicker.module.scss'
import dayjs from 'dayjs';
import { Controller } from 'react-hook-form';

interface MyDatePickerProps {
  name: string,
  control: any,
  label: string
}

const darkTheme = createTheme({
  palette: {
    mode: 'dark', // Включает тёмный режим автоматически
  },
});

export function MyDatePicker({name, control, label}: MyDatePickerProps) {

  return (
    <div className={styles.myDatePicker}>
      <Controller
        name={name}
        control={control}
        defaultValue={dayjs}
        rules={{ required: "Дата обязательна" }}
        render={({ field }) => (
          <ThemeProvider theme={darkTheme}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                {...field}
                label={label || "Дата"}
                value={field.value}
                onChange={(date) => field.onChange(date)}
              />
            </LocalizationProvider>
          </ThemeProvider>
        )}
      ></Controller>
    </div>
  );
}
