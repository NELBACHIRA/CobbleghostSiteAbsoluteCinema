
const POKEMON_SELECT_SOUND = 'https://www.myinstants.com/media/sounds/pokeboton.mp3';
const POKEMON_HEAL_SOUND = 'https://www.myinstants.com/media/sounds/pokemon-heal-sound.mp3';

export const playSelectSound = () => {
  const audio = new Audio(POKEMON_SELECT_SOUND);
  audio.volume = 0.3;
  audio.play().catch(() => {});
};

export const playHealSound = () => {
  const audio = new Audio(POKEMON_HEAL_SOUND);
  audio.volume = 0.4;
  audio.play().catch(() => {});
};

export const playRandomClick = () => {
  // Agora fixo no som de select a pedido do usuário
  playSelectSound();
};

