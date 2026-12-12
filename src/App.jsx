import React, { useEffect, useState } from 'react';
import ChristmasScene from './components/ChristmasScene.jsx';

const greetings = [
  {
    title: 'Feliz Natal!',
    message: 'Espero que seu Natal tenha comida boa, conversa sem pressa e gente querida por perto. Que o ano novo comece leve e traga bons encontros.',
  },
  {
    title: 'Boas festas!',
    message: 'Que não faltem risadas à mesa, descanso nos dias corridos e bons momentos com quem faz bem.',
  },
  {
    title: 'Um abraço de Natal',
    message: 'Que seu fim de ano tenha carinho, tranquilidade e tempo para aproveitar as pequenas coisas.',
  },
  {
    title: 'Que venha um ano bom',
    message: 'Que o novo ano traga planos que dão certo, encontros felizes e motivos para comemorar.',
  },
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const greeting = greetings[greetingIndex];

  useEffect(() => {
    if (!open) {
      setDone(false);
      return;
    }
    const id = setTimeout(() => setDone(true), 18000);
    return () => clearTimeout(id);
  }, [open]);

  return (
    <main>
      <ChristmasScene started={open} />
      <div className="brand">MIKRO · NATAL</div>
      {!open && (
        <section className="intro">
          <p>UM BILHETE DE NATAL</p>
          <button
            className="envelope"
            aria-label="Abrir carta de Natal"
            onClick={() => setOpen(true)}
          >
            <span className="flap" />
            <span className="seal">✦</span>
          </button>
          <h1>Tem uma carta pra você.</h1>
          <p>Abra o envelope para ler.</p>
        </section>
      )}
      {done && (
        <section className="message">
          <h1>{greeting.title}</h1>
          <p>{greeting.message}</p>
          <button
            onClick={() => {
              setGreetingIndex((index) => (index + 1) % greetings.length);
              setOpen(false);
            }}
          >
            ↻ Reviver a magia
          </button>
        </section>
      )}
    </main>
  );
}
