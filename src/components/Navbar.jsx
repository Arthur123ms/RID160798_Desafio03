import './NavBar.css'
import GitHubIcon from'../assets/github.svg'
import LinkedinIcon from '../assets/linkedin.svg'
function Navbar () {
    return(
       <header className='d-flex  sp-between al-center jc-end' >
            <div className='nav'>
                <a href="#projetos">Projetos</a>
                <a href="#tecnologias">Tecnologias</a>
                <a href="#sobre">Sobre mim</a>
            </div>

            <div className='icon'>
                <a href='https://github.com/Arthur123ms' target='_blank'>
                    <img src={GitHubIcon} alt="github" className='img-github-navbar'/>
                </a>

                <a href="https://www.linkedin.com/in/arthur-magalh%C3%A3es-444565230/" target='_blank'>
                    <img src={LinkedinIcon} alt="linkedin" className='img-linkedin-navbar'/>
                </a>
            </div>
       </header>

    )
}

export default Navbar;