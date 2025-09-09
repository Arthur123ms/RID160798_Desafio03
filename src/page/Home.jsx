import Navbar from "../components/Navbar";
import Hero from "../components/Hero"
import Projects from "../components/Projetos";
import TimeLine from "../components/TimeLine";
import Footer from "../components/Footer";

function Home () {
    return(
        
            <header>
                <Navbar />
                <section id="tecnologias">
                    <h2>Arthur Magalhães de Souza</h2>
                    <Hero />
                </section>

                <section id="projetos">
                    <h2>Projetos</h2>
                    <Projects/>
                </section>

                <section id="sobre">
                    <h2>Sobre mim</h2>
                    <TimeLine/>
                </section>

                <section>
                    <Footer/>
                </section>
            </header>

    )
}

export default Home;