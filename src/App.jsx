import { useState } from 'react'

function App() {
  const [tamanho, setTamanho] = useState(12)
  const [usarLetras, setUsarLetras] = useState(true)
  const [usarNumeros, setUsarNumeros] = useState(true)
  const [usarSimbolos, setUsarSimbolos] = useState(false)
  const letras = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numeros = '0123456789'
  const simbolos = '!@#$%&*'
  const [senha, setSenha] = useState('')


function gerarSenha() {
  let caracteres = ''
  if (usarLetras) caracteres += letras
  if (usarNumeros) caracteres += numeros
  if (usarSimbolos) caracteres += simbolos

  let senha = ''
  for (let i = 0; i < tamanho; i++) {
    const indice = Math.floor(Math.random() * caracteres.length)
    senha += caracteres[indice]
  }
  return senha
}



  return (
    <div>
      <h1>Gerador de Senhas</h1>

      <label>Tamanho: {tamanho}</label>
      <input
        type="range"
        min={6}
        max={32}
        value={tamanho}
        onChange={(e) => setTamanho(Number(e.target.value))}
      />
<div>
  <label>
    <input
      type="checkbox"
      checked={usarLetras}
      onChange={(e) => setUsarLetras(e.target.checked)}
    />
    Letras (a-z, A-Z)
  </label>

  <label>
    <input
      type="checkbox"
      checked={usarNumeros}
      onChange={(e) => setUsarNumeros(e.target.checked)}
    />
    Números (0-9)
  </label>

  <label>
    <input
      type="checkbox"
      checked={usarSimbolos}
      onChange={(e) => setUsarSimbolos(e.target.checked)}
    />
    Símbolos (!@#$...)
  </label>
</div>
<button onClick={() => setSenha(gerarSenha())}>Gerar Senha</button>
<p>{senha}</p>
    </div>
    
    
  )
}

export default App