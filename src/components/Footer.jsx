import './Footer.css'
import GitHubIcon from'../assets/github.svg'
import LinkedinIcon from '../assets/linkedin.svg'


function Footer() {
    return(
        <>
        <section className='d-flex sp-around section-footer'>
            <div className='div-footer'>
                <div className='contact'>
                    <h3 className='h3-footer'>Meus Contatos: </h3>
                    <p>(34) 9 98916250</p>
                </div>

                <div className='email'>
                    <h3 className='h3-footer'>Email: </h3>
                    <p><a href="https://outlook.live.com/mail/0/" target='_blank'>arthur123souza2004@outlook.com</a></p>
                </div>
               
            </div>

            <div className='icon icon-footer'>
                <a href='https://github.com/Arthur123ms' target='_blank'>
                    <img src={GitHubIcon} alt="github"  className='img-github'/>
                </a>

               <a href="https://www.linkedin.com/in/arthur-magalh%C3%A3es-444565230/" target='_blank'>
                    <img src={LinkedinIcon} alt="linkedin" className='img-linkedin'/>
                </a>
            </div>
           
              
        </section>
        </>
    )
}

export default Footer