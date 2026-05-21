import{useEffect, useState } from "react"
import axios from 'axios'

function App(){
  const [alunos, setAlunos] = useStates([])

  const [nome, setNome] = useStates("")
  const [email, setEmail] = useStates("")
  const [curso, setCurso] = useStates("")

  const [editando, setEditando] = useStates(false)
  const [idAtual, setIdAtual] = useStates(null)

  return(
    <div> style={{padding:20}}
     <h1>CRUD de Alunos</h1>
     
     <form onSubmit={salvar}>
    <input
      type="text"
      placeholder="Nome"
      value={nome}
      onChange={(e)=>setNome(e.target.value)}
    />
    <br/>
    <input
      type="text"
      placeholder="E-mail"
      value={nome}
      onChange={(e)=>setNome(e.target.value)}
    />
    <br/>
    <input
      type="text"
      placeholder="Curso"
      value={nome}
      onChange={(e)=>setNome(e.target.value)}
    />
    <br/>
    <br/>
    <button type="submit">
      {editando ? "Atualizar" : "Cadastrar"}
     </button>
     </form>
    </div>
  )
}