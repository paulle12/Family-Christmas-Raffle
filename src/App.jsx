import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Navigation from './components/Navigation.jsx';
import Footer from './components/Footer.jsx';
import Snowfall from './components/Snowfall.jsx';
import Registration from './pages/Registration.jsx';
import BankVault from './pages/BankVault.jsx';
import SlotMachine from './pages/SlotMachine.jsx';
import Powerball from './pages/Powerball.jsx';
import Finale from './pages/Finale.jsx';
import useSound from './hooks/useSound.js';
import { pool } from './game.js';

export default function App() {
  const [stage, setStage] = useState('register');
  const [settings, setSettings] = useState({ title: "Paul's Merry Money Madness", budget: 400, jackpot: 500, speed: 1 });
  const [players, setPlayers] = useState([]);
  const [prizes, setPrizes] = useState([]);
  const [payouts, setPayouts] = useState([]);
  const [champion, setChampion] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [session, setSession] = useState(0);
  const { sound, toggleSound, tone } = useSound();

  function navigate(nextStage) {
    setError('');
    setStage(nextStage);
  }

  function completeRegistration() {
    try {
      if (!Number.isInteger(settings.jackpot) || settings.jackpot < 1) throw Error('Enter a positive whole-dollar jackpot.');
      setPrizes(pool(players.length, settings.budget));
      navigate('setup');
    } catch (error) { setError(error.message); }
  }

  function reset() {
    if (busy || !window.confirm('Reset all players and results?')) return;
    setPlayers([]);
    setPrizes([]);
    setPayouts([]);
    setChampion(null);
    setSession(value => value + 1);
    navigate('register');
  }

  return (
    <main>
      <Snowfall />
      <Header title={settings.title} sound={sound} onToggleSound={toggleSound} />
      <Navigation stage={stage} />
      {error && <p role="alert" className="error">{error}</p>}
      {stage === 'register' && <Registration key={session} players={players} setPlayers={setPlayers} settings={settings} setSettings={setSettings} onComplete={completeRegistration} setError={setError} tone={tone} />}
      {stage === 'setup' && <BankVault players={players} settings={settings} prizes={prizes} setPrizes={setPrizes} setError={setError} onBack={() => navigate('register')} onComplete={() => navigate('slots')} />}
      {stage === 'slots' && <SlotMachine players={players} prizes={prizes} speed={settings.speed} payouts={payouts} setPayouts={setPayouts} setBusy={setBusy} tone={tone} onComplete={() => navigate('power')} />}
      {stage === 'power' && <Powerball players={players} jackpot={settings.jackpot} speed={settings.speed} setBusy={setBusy} tone={tone} onComplete={winner => { setChampion(winner); navigate('final'); }} />}
      {stage === 'final' && <Finale payouts={payouts} champion={champion} jackpot={settings.jackpot} onReset={reset} />}
      <Footer busy={busy} onReset={reset} />
    </main>
  );
}
