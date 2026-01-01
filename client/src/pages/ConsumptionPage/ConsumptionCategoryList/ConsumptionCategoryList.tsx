import { FormControl, MenuItem, Select } from "@mui/material"
import { useConsumptionCategories } from "../../AdminPage/hooks/useConsumptionCategory"
import { Controller } from "react-hook-form"
import styles from './ConsumptionCategoryList.module.scss'


interface ConsumptionCategoryListProps {
    control: any,
    name: string
}

export function ConsumptionCategoryList({control, name}:ConsumptionCategoryListProps) {
    const data = useConsumptionCategories()?.data

    return (
        <div className={styles.consumptionList}>
            <FormControl fullWidth focused>
                <h4 className={styles.title} >Выбрать категорию</h4>
                <Controller
                    control={control}
                    name={name}
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={styles.select}
            
                        >
                            {data?.map((category) => (
                                <MenuItem key={category.id} value={category.id}>
                                    {category.name}
                                </MenuItem>
                            ))}
                        </Select>
                    )}
                />
            </FormControl>
        </div>
    )
}