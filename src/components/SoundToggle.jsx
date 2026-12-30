import { Volume2, VolumeX } from 'lucide-react';

/**
 * Whisper-subtle floating music mute/unmute toggle shown gently after tap.
 */
export function SoundToggle({ visible, muted, onToggle }) {
  if (!visible) return null;

  return (
    <button
      type="button"
      className={`sound-toggle ${muted ? 'sound-toggle--muted' : ''}`}
      onClick={onToggle}
      aria-label={muted ? 'Unmute music' : 'Mute music'}
      title={muted ? 'Unmute music' : 'Mute music'}
    >
      {muted ? (
        <VolumeX size={15} strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Volume2 size={15} strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}
