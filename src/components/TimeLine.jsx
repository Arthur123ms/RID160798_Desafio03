import { useEffect, useState } from 'react';
import './TimeLine.css';

function TimeLIne() {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    const dados = [
      { id: 1, ano: '2022', texto: 'Começo da minha jornada no meio Dev, inicio da minha faculdade em CST de Análise e Desenvolvimento de Sistemas' },
      { id: 2, ano: '2023', texto: 'ìnicio do meu aprendizado em linguagens simples de programação como Python que me ajudou baste na parte de lógica ' },
      { id: 3, ano: '2024', texto: 'Conclussão com êxito da minha faculdade, primeiro contato com JS, HTML e CSS' },
      { id: 4, ano: '2025', texto: 'Ìnicio do meu aprofundamento dos conceitos de desenvolvimeno web entrando para a escola DNC' },
    ];

    setTimeout(() => {
      setEventos(dados);
    }, 800);
  }, []);

  return (
    <section className="timeline-section">
      <div className="timeline-wrapper" >
        {eventos.map((evento) => (
          <div key={evento.id} className='timeline-item'>
            <div className="timeline-dot" />
            <span className="timeline-year">{evento.ano}</span>
            <p className="timeline-text">{evento.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TimeLIne;
