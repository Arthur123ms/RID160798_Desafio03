import './Hero.css'

function Hero() {
  const abrirPDF = () => {
    window.open('./Currículo-Arthur_Magalhães.pdf', '_blank')
  }

  return (
    <>
      <div>
        <p className='al-center p-hero'>
          Estudante em formação na escola DNC, possuo CST em Análise e Desenvolvimento de Sistemas,
          conhecimento em linguagens de programção mais focada em desenvolvimento web como JavaScript,
          HTML, CSS e React, além de conhecer a lingugem de consulta de Banco de Dados SQL
        </p>
        <button className='btn-color' type='submit' onClick={abrirPDF}>
          Saber mais
        </button>
      </div>
    </>
  )
}

export default Hero
