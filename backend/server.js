import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()

app.use(express.json())
app.use(cors())

// 1. Rota de Listar (Garante que o GET /usuarios responda e não dê 404)
app.get('/usuarios', async (req, res) => {
  try {
    const users = await prisma.user.findMany()
    res.status(200).json(users)
  } catch (error) {
    console.error('Erro no GET /usuarios:', error)
    res.status(500).json({ error: 'Erro ao buscar usuários' })
  }
})

// 2. Rota de Cadastrar (Garante que o POST /usuarios processe os dados)
app.post('/usuarios', async (req, res) => {
  try {
    const user = await prisma.user.create({
      data: {
        email: req.body.email,
        name: req.body.name,
        age: req.body.age,
      },
    })
    res.status(201).json(user)
  } catch (error) {
    console.error('Erro no POST /usuarios:', error)
    res.status(500).json({ error: 'Erro ao cadastrar usuário' })
  }
})

// 3. Rota de Deletar
app.delete('/usuarios/:id', async (req, res) => {
  try {
    await prisma.user.delete({
      where: { id: req.params.id },
    })
    res.status(200).json({ message: 'Usuário deletado!' })
  } catch (error) {
    console.error('Erro no DELETE /usuarios:', error)
    res.status(500).json({ error: 'Erro ao deletar usuário' })
  }
})

app.listen(3000, () => console.log('Servidor rodando na porta 3000!'))
