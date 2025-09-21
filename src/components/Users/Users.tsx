import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  address: { city: string };
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      if (!response.ok) {
        throw new Error("Ошибка запроса");
      }
      const result: User[] = await response.json();
      setUsers(result);
    } catch (error) {
      setError("Не удалось получить данные. Попробуйте позже!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading)
    return (
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Загрузка...</span>
      </div>
    );

  if (error)
    return (
      <div className="alert alert-danger mt-3" role="alert">
        {error}
      </div>
    );

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Список пользователей</h2>

      {/* Кнопка обновления */}
      <button className="btn btn-primary mb-3" onClick={fetchUsers}>
        Обновить список
      </button>

      <ul className="list-group list-group-flush list-group-numbered">
        {users.map((u) => (
          <li key={u.id} className="list-group-item">
            <p>
              <strong>Имя пользователя: </strong>
              {u.name}
            </p>
            <p>
              <strong>Email: </strong>
              {u.email}
            </p>
            <p>
              <strong>Город проживания: </strong>
              {u.address.city}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
