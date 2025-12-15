import UserCard from "./UserCard";
import RegisterForm from "./RegisterForm";

function App() {
    return (
        <div>
            <UserCard
                name="Дмитрий"
                age={19}
                isOnline={true}
                nickname="dimaderish25"
                hobbies={["спорт", "игры"]}
                pair={["ID", 101]}
                info={{ city: "Тирасполь", country: "ПМР" }}
                status="active"
                rating={4.8}
                data={{ score: 10, verified: true }}
                extra="React TypeScript"
            />
            <RegisterForm />
        </div>

    );
}

export default App;