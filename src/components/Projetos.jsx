import './Projetos.css'
import Icone1 from '../assets/icone-programacao-3.webp'

function Projects() {
  return (
    <>
      <section className="section-column">
        <div className="card">
          <img src={Icone1} alt="" className="img-card" />
          <h3>PROJETO 1</h3>
          <p className="p-card">
            Uma página no qual utilizamos React com Vite, JavaScript, versionamento de códigos com
            Git juntamente com o conceito de branchs e API's
          </p>
          <button
            type="button"
            className="button-card btn-color"
            onClick={() =>
              window.open('https://github.com/Arthur123ms/dnc-arq-arthur', '_blank')
            }
          >
            Clique aqui
          </button>
        </div>

        <div className="card">
          <img src={Icone1} alt="" className="img-card" />
          <h3>PROJETO 2</h3>
          <p className="p-card">
            TodoLIst simples onde colocamos, removemos, marcamos como feitas ou desfeitas, foi
            utilizado JavaScript, HTML e CSS para estilização
          </p>
          <button
            type="button"
            className="button-card btn-color"
            onClick={() =>
              window.open('https://github.com/Arthur123ms/todo-list.DNC', '_blank')
            }
          >
            Clique aqui
          </button>
        </div>

        <div className="card">
          <img src={Icone1} alt="" className="img-card" />
          <h3>PROJETO 3</h3>
          <p className="p-card">
            Primerio projeto que criei através de um protótipo do figma, uma Lading Page simples
            onde vemos aplicado os conceitos básicos de desenvolvimento web com HMTL e CSS somente
          </p>
          <button
            type="button"
            className="button-card btn-color"
            onClick={() =>
              window.open('https://github.com/Arthur123ms/Landing-Page', '_blank')
            }
          >
            Clique aqui
          </button>
        </div>

        <div className="card">
          <img src={Icone1} alt="" className="img-card" />
          <h3>PROJETO 4</h3>
          <p className="p-card">
            Um sistema de login e dsahboards onde foi aplicado conceitos mais profundos na área de
            desenvolvimento web, como o React com Hooks, utilizamos o conceito de branchs e
            versionamento de códigos com Git, processo CD e CI com a Vercell juntamente com o
            GitHub, Cookies, testes unitários e E2E utilizando Cypress e Jest
          </p>
          <button
            type="button"
            className="button-card btn-color"
            onClick={() =>
              window.open('https://github.com/Arthur123ms/dnc-alses-dashboard-ams', '_blank')
            }
          >
            Clique aqui
          </button>
        </div>
      </section>
    </>
  )
}

export default Projects
