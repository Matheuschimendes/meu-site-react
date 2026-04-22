import { useParams } from 'react-router-dom'

export default function UserProfile() {
  const { id } = useParams()

  return (
    <div>
      <h2>Perfil do Usuário</h2>
      <p>ID do usuário: {id}</p>
    </div>
  )
}