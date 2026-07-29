import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'
import UsersImage from '../../assets/users.png' // 1. Import da imagem
import {
  Container,
  TopBackground,
  Form,
  Title,
  ContainerInputs,
  Input,
  InputLabel,
  Button,
} from './styles'

export function Home() {
  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  const navigate = useNavigate()

  async function registerNewUser() {
    await api.post('/usuarios', {
      name: inputName.current.value,
      age: parseInt(inputAge.current.value),
      email: inputEmail.current.value,
    })

    navigate('/lista-de-usuarios')
  }

  return (
    <Container>
      <TopBackground>
        {/* 2. Imagem inserida dentro do banner colorido */}
        <img src={UsersImage} alt="imagem-usuarios" />
      </TopBackground>

      <Form>
        <Title>Cadastrar Usuário</Title>

        <ContainerInputs>
          <div>
            <InputLabel>
              Nome<span> *</span>
            </InputLabel>
            <Input type="text" placeholder="Nome do usuário" ref={inputName} />
          </div>

          <div>
            <InputLabel>
              Idade<span> *</span>
            </InputLabel>
            <Input type="number" placeholder="Idade do usuário" ref={inputAge} />
          </div>
        </ContainerInputs>

        <div style={{ width: '100%' }}>
          <InputLabel>
            E-mail<span> *</span>
          </InputLabel>
          <Input type="email" placeholder="E-mail do usuário" ref={inputEmail} />
        </div>

        <Button type="button" onClick={registerNewUser}>
          Cadastrar Usuário
        </Button>
      </Form>

      <Button type="button" onClick={() => navigate('/lista-de-usuarios')} style={{ marginTop: '20px' }}>
        Ver Usuários
      </Button>
    </Container>
  )
}
