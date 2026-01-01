import { Button, TextField } from "@mui/material"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { SubmitHandler, useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"
import { authService } from "../../service/auth.service"
import { IAuthForm } from "../../types/auth.types"
import styles from './AuthPage.module.scss'
import { Heading } from "../../components/UI/Heading/Heading"
import { ArrowBigLeft, ArrowLeft, MoveLeft } from "lucide-react"

export function AuthPage() {
    const queryClient = useQueryClient()
    const [isLoginForm, setIsLoginForm] = useState<boolean>(false)

    const navigate = useNavigate()

    const {register, reset, handleSubmit} = useForm<IAuthForm>({
        mode: 'onChange'
    })

    const {mutate} = useMutation({
        mutationKey: ['auth'],
        mutationFn: (data: IAuthForm) => authService.main(isLoginForm ? 'login' : 'register', data),
        onSuccess() {
            reset()
            navigate('/consumptions')    
            queryClient.invalidateQueries({queryKey: ['auth']})
        }
    })

    const onSubmit: SubmitHandler<IAuthForm> = (data) => {
        mutate(data)
    }   
    

    return(
        <div
            className={styles.container}
        >
            <Heading title="Авторизация"/>
            <div>  
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className={styles.Form}
                >
                    <div
                         className={styles.FormContainer}
                    >
                        <TextField
                            className={styles.Field}
                            id="email"
                            label='Email'
                            placeholder="Enter Email:"
                            focused
                            {...register('email', {
                                required: 'required email'
                            })}
                        />
                        <TextField
                            className={styles.Field}
                            id="password"
                            label='Password'
                            placeholder="Enter password:"
                            focused
                            {...register('password', {
                                required: 'required'
                            })}
                        />
                    </div>
                    <div className={styles.ButtonContainer}>
                        <Button onClick={() => setIsLoginForm(true)}
                            type="submit"
                            variant="outlined"
                            className={styles.Button}
                        >
                            Login
                        </Button>
                        <Button onClick={() => setIsLoginForm(false)}
                            type="submit"
                            variant="outlined"
                            className={styles.Button}
                        >
                            Register
                        </Button>
                    </div>
                </form>
                
                <Link to={'/main'} className={styles.returnLink}>
                    <MoveLeft/>
                    На главную страницу
                </Link>
            </div>
        </div>
    )
}