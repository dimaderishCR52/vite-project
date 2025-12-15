import React from "react";

// Типизация пропсов
type UserCardProps = {
    name: string;
    age: number;
    isOnline: boolean;
    nickname?: string | null;
    hobbies: string[];
    pair: [string, number];
    info: { city: string; country: string };
    status: "active" | "inactive";
    rating: string | number;
    data: any;
    extra: unknown;
};

const UserCard: React.FC<UserCardProps> = ({
                                               name,
                                               age,
                                               isOnline,
                                               nickname,
                                               hobbies,
                                               pair,
                                               info,
                                               status,
                                               rating,
                                               data,
                                               extra,
                                           }) => {

    const extraValue =
        typeof extra === "string"
            ? extra.toUpperCase()
            : typeof extra === "number"
                ? extra.toFixed(2)
                : "Неизвестный тип";

    return (
        <div
            style={{
                border: "1px solid #ccc",
                borderRadius: 8,
                padding: 16,
                margin: "20px auto",
                width: 350,
            }}
        >
            <h2>
                {name} ({age} лет)
            </h2>

            <p>
                Статус:{" "}
                <b style={{ color: isOnline ? "green" : "gray" }}>
                    {isOnline ? "Онлайн" : "Оффлайн"}
                </b>
            </p>

            {nickname && <p>Ник: {nickname}</p>}

            <p>Город: {info.city}, {info.country}</p>
            <p>Пара: {pair[0]} — {pair[1]}</p>

            <p>Хобби: {hobbies.join(", ") || "нет"}</p>

            <p>
                Состояние: <b>{status}</b>
            </p>

            <p>Рейтинг: {rating}</p>

            <p>Данные (any): {JSON.stringify(data)}</p>

            <p>Доп. значение (unknown): {extraValue}</p>
        </div>
    );
};

export default UserCard;