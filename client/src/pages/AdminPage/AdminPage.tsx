import { Button, TextField } from "@mui/material";
import { Heading } from "../../components/UI/Heading/Heading";
import { useConsumptionCategories } from "./hooks/useConsumptionCategory";
import styles from './AdminPage.module.scss'
import { useDeleteConsumptionCategory } from "./hooks/useDeleteConsumptionCategory";
import { SubmitHandler, useForm } from "react-hook-form";
import { TypeConsumptionCategoryFormState } from "../../types/consumptionCategories.types";
import { useCreateConsumptionCategory } from "./hooks/useCreateConsumptionCategory";
import { useState } from "react";
import { CategoryField } from "./CategoryField/CategoryField";

export function AdminPage() {
    const data = useConsumptionCategories()
    const categories = data?.data

    const [isEdit, setIsEdit] = useState<boolean>(false)
    const [editId, setEditId] = useState<string | null>(null)
    console.log(isEdit)

    const editCategory = (id: string) => {
        setIsEdit(true)
        setEditId(id)
    }
    
    const deleteCategory = useDeleteConsumptionCategory()
    const createCategory = useCreateConsumptionCategory()

    const { register, handleSubmit, reset } = useForm<TypeConsumptionCategoryFormState>()
    
    const onSubmit: SubmitHandler<TypeConsumptionCategoryFormState> = (data) => {
        createCategory(data);
        reset()
    }

    return (
        <div>
            <Heading title="Admin Page" />
            <div className={styles.AdminPageContainer}>
                 <div className={styles.list}>
                    <CategoryField categories={categories} />
                 </div>
                <form
                    className={styles.formContainer}
                    onSubmit={handleSubmit(onSubmit)}
                >
                        <TextField
                            className={styles.Field}
                            label='Новая категория'
                            variant="outlined"
                            size="small"
                            focused
                            {...register("name", { required: true })}
                        />
                    <Button
                        className={styles.btn}
                        type="submit"
                        variant="outlined"
                        color="primary"
                    >
                            Добавить
                        </Button>
                </form>
            </div>
        </div>
    )
}