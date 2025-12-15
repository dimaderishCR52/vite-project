import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

type FormValues = {
    email: string;
    password: string;
    confirmPassword: string;
    role: "user" | "admin";
    adminCode?: string;
};
const schema: yup.Schema<FormValues> = yup.object({
    email: yup
        .string()
        .required("Email обязателен")
        .email("Некорректный email"),

    password: yup
        .string()
        .required("Пароль обязателен")
        .min(6, "Минимум 6 символов"),

    confirmPassword: yup
        .string()
        .required("Подтвердите пароль")
        .oneOf([yup.ref("password")], "Пароли должны совпадать"),

    role: yup
        .mixed<"user" | "admin">()
        .oneOf(["user", "admin"])
        .required(),

    adminCode: yup.string().when("role", {
        is: "admin",
        then: (schema) => schema.required("Введите код администратора"),
        otherwise: (schema) => schema.notRequired(),
    }),
});

export default function RegisterForm() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: yupResolver(schema as yup.ObjectSchema<FormValues>),
    });

    const role = watch("role");

    const onSubmit = (data: FormValues) => {
        console.log("Данные формы:", data);
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            style={{
                maxWidth: 400,
                margin: "30px auto",
                display: "flex",
                flexDirection: "column",
                gap: 10,
            }}
        >
            <h2>Регистрация</h2>

            <input placeholder="Email" {...register("email")} />
            <p style={{ color: "red" }}>{errors.email?.message}</p>

            <input
                type="password"
                placeholder="Пароль"
                {...register("password")}
            />
            <p style={{ color: "red" }}>{errors.password?.message}</p>

            <input
                type="password"
                placeholder="Подтвердите пароль"
                {...register("confirmPassword")}
            />
            <p style={{ color: "red" }}>{errors.confirmPassword?.message}</p>

            <select {...register("role")}>
                <option value="user">Пользователь</option>
                <option value="admin">Администратор</option>
            </select>

            {role === "admin" && (
                <>
                    <input
                        placeholder="Код администратора"
                        {...register("adminCode")}
                    />
                    <p style={{ color: "red" }}>{errors.adminCode?.message}</p>
                </>
            )}

            <button type="submit">Отправить</button>
        </form>
    );
}