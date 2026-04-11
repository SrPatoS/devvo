import { useAudioPlayer } from 'expo-audio';

export function useAudio() {
  const win1Player = useAudioPlayer(require('../assets/sounds/actions/win_1.mp3'));
  const win2Player = useAudioPlayer(require('../assets/sounds/actions/win_2.mp3'));
  
  const defeat1Player = useAudioPlayer(require('../assets/sounds/actions/defeat_1.mp3'));
  const defeat2Player = useAudioPlayer(require('../assets/sounds/actions/defeat_2.mp3'));
  
  const clickPlayer = useAudioPlayer(require('../assets/sounds/click.mp3'));

  const playClick = () => {
    if (clickPlayer) {
      clickPlayer.seekTo(0);
      clickPlayer.play();
    }
  };

  const playWin = () => {
    const players = [win1Player, win2Player].filter(Boolean);
    if (players.length > 0) {
      const target = players[Math.floor(Math.random() * players.length)];
      target.seekTo(0);
      target.play();
    }
  };

  const playDefeat = () => {
    const players = [defeat1Player, defeat2Player].filter(Boolean);
    if (players.length > 0) {
      const target = players[Math.floor(Math.random() * players.length)];
      target.seekTo(0);
      target.play();
    }
  };

  return { playClick, playWin, playDefeat };
}
