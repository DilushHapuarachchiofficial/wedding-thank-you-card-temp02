import { useState } from 'react';
import { Check, Download } from 'lucide-react';

/**
 * Minimal luxury photo download button.
 * Downloads the exact original image file via same-origin Blob fetch
 * (never takes a screenshot of the webpage).
 */
export function DownloadPhotoButton({
  src,
  filename = 'couple-photo.jpg',
  disabled = false,
}) {
  const [status, setStatus] = useState('idle'); // idle | downloading | done

  const handleDownload = async () => {
    if (disabled || status === 'downloading') return;
    setStatus('downloading');

    try {
      const response = await fetch(src, { mode: 'same-origin' });
      if (!response.ok) throw new Error('Unable to fetch photograph');

      const blob = await response.blob();
      const contentType = blob.type || '';
      const ext =
        contentType === 'image/png'
          ? 'png'
          : contentType === 'image/webp'
            ? 'webp'
            : filename.split('.').pop() || 'jpg';
      const baseName = filename.replace(/\.[^.]+$/, '');
      const downloadName = `${baseName}.${ext}`;

      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      setStatus('done');
      window.setTimeout(() => setStatus('idle'), 2200);
    } catch {
      // Direct link fallback if blob fetch is ever interrupted
      const link = document.createElement('a');
      link.href = src;
      link.download = filename;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setStatus('idle');
    }
  };

  return (
    <button
      type="button"
      className={`download-btn ${status === 'done' ? 'download-btn--done' : ''}`}
      onClick={handleDownload}
      disabled={disabled || status === 'downloading'}
      aria-label="Download Photo"
    >
      {status === 'done' ? (
        <Check size={15} strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Download size={15} strokeWidth={1.5} aria-hidden="true" />
      )}
      <span>Download Photo</span>
    </button>
  );
}
