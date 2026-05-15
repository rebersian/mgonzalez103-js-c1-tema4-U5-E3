export type User = {
  id: number;
  name: string;
};

export const getUsers = async (): Promise<User[]> => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');

  if (!response.ok) {
    throw new Error('Error al cargar usuarios');
  }

  const data = await response.json();

  return data.map((user: User) => ({
    id: user.id,
    name: user.name,
  }));
};
