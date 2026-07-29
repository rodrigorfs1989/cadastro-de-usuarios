import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import UsersImage from "../../assets/users.png";
import Trash from "../../assets/trash.svg";

import {
  Container,
  TopBackground,
  Title,
  ContainerUsers,
  CardUsers,
  TrashIcon,
  Button,
} from "./styles";

export function ListUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getUsers() {
      const { data } = await api.get("/usuarios");
      setUsers(data);
    }

    getUsers();
  }, []);

  async function deleteUser(id) {
    await api.delete(`/usuarios/${id}`);

    // Filtra o usuário deletado para atualizar a tela na hora
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  }

  return (
    <Container>
      <TopBackground>
        <img src={UsersImage} alt="imagem-usuarios" />
      </TopBackground>

      <Title>Lista de Usuários</Title>

      <ContainerUsers>
        {users.map((user) => (
          <CardUsers key={user.id}>
            {/* API para gerar avatar aleatório com base no id do usuário */}
            <img
              className="avatar-user"
              src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user.id}`}
              alt="avatar-usuario"
            />
            <div>
              <h3>{user.name}</h3>
              <p>{user.age} anos</p>
              <p>{user.email}</p>
            </div>
            <TrashIcon
              src={Trash}
              alt="icone-lixeira"
              onClick={() => deleteUser(user.id)}
            />
          </CardUsers>
        ))}
      </ContainerUsers>

      <Button type="button" onClick={() => navigate("/")}>
        Voltar
      </Button>
    </Container>
  );
}
