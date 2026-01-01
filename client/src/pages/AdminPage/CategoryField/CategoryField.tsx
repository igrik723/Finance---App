import { TextField } from "@mui/material";
import { IConsumptionCategoryResponse } from "../../../types/consumptionCategories.types";

import styles from './CategoryField.module.scss'
import { Check, Pencil, X } from "lucide-react";
import { useState } from "react";
import { useDeleteConsumptionCategory } from "../hooks/useDeleteConsumptionCategory";

interface CategryFieldProps {
    categories: IConsumptionCategoryResponse[] | undefined
}

export function CategoryField({ categories }: CategryFieldProps) {
    const deleteCategory = useDeleteConsumptionCategory()
    const [isDisabledFields, setIsDesabledField] = useState<Record<string, boolean>>({})

    const handleDisabled = (id: string) => {
        setIsDesabledField(prev => ({...prev, [id]: true}))
    }

    const handleEnable = (id: string) => {
        setIsDesabledField(prev => ({...prev, [id]: false}))
    }



    return ( 
        <div className={styles.Container}>
            {categories ? categories.map((category) => (
                
                <div className={styles.FieldsContainer}>
                    <TextField
                        className={styles.Field}
                        value={category.name}
                        disabled={isDisabledFields[category.id] ?? true}
                    />
                    {!(isDisabledFields[category.id] ?? true) ? 
                        <div>
                            <Check className={styles.icon} size={45} />
                            <X
                                onClick={() => handleDisabled(category.id)}
                                className={styles.icon}
                                size={50}
                            />
                        </div>
                        :   
                        <div>
                            <Pencil
                                onClick={() => handleEnable(category.id)}
                                className={styles.icon}
                                size={45} />
                            <X
                                onClick={() => deleteCategory(category.id)}
                                className={styles.icon}
                                size={50}
                            />
                        </div>
                    }
                </div>
            ))
                : <div>Категории не найдены</div>
            }
        </div>
    );
}
