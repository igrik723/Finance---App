import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";
import { useConsumption } from "../hooks/useConsumptions";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { createTheme, ThemeProvider } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import styles from './ConsumptionChart.module.scss'
import { Cell, Legend, Pie, PieChart, ResponsiveContainer } from "recharts";
import { interpolateRainbow } from 'd3-scale-chromatic'

const theme = createTheme({
    palette: {mode: 'dark'}
})

export function ConsumptionChart() {

    const consumptions = useConsumption().items ?? []

    const [fromDate, setFromDate] = useState<Dayjs | null>(null)
    const [toDate, setToDate] = useState<Dayjs | null>(null)
    
    const filteredConsumptions = consumptions.filter(c => {
        const date = dayjs(c.createdAt)
        return (!fromDate || date.isAfter(fromDate.subtract(1, 'day'))) &&
        (!toDate || date.isBefore(toDate.add(1, 'day')))
    })

    const categoryTotal = filteredConsumptions.reduce<Record<string, number>>((acc, cur) => {
        const categoryName = cur.category.name
        acc[categoryName] = (acc[categoryName] || 0) + cur.price
        return acc
    }, {})

    const charData = Object.entries(categoryTotal).map(([label, value], index) => ({
        id: index,
        value,
        label
    }))
    
    const COLORS = charData.map((_, i) => 
        interpolateRainbow(i / charData.length)
    )


    return (
      <div className={styles.consumptionChart}>
        <div className={styles.pickerContainer}>
          <ThemeProvider theme={theme}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                className={styles.picker}
                label="С"
                value={fromDate}
                onChange={setFromDate}
              />
            </LocalizationProvider>
          </ThemeProvider>

          <ThemeProvider theme={theme}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                className={styles.picker}
                label="По"
                value={toDate}
                onChange={setToDate}
              />
            </LocalizationProvider>
          </ThemeProvider>
        </div>
        <div className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={charData}
                dataKey="value"
                nameKey="label"
                outerRadius="60%"
                label
              >
                {charData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    );

}

export default ConsumptionChart;


