import styles from './DevicePreview.module.css';

interface DevicePreviewProps {
  phone: string;
  watch: string;
  alt: string;
  lazy?: boolean;
}

export function DevicePreview({ phone, watch, alt, lazy }: DevicePreviewProps) {
  const loading = lazy ? 'lazy' : 'eager';
  return (
    <div className={styles.preview} role="img" aria-label={alt}>
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-50 330H115Q160 330 185 305L395 95Q420 70 465 70H650" />
        <path d="M-50 70H80Q120 70 150 100L350 300Q380 330 420 330H650" />
        <circle cx="100" cy="330" r="10" />
        <circle cx="480" cy="70" r="10" />
        <circle cx="540" cy="330" r="10" />
      </svg>
      <img className={styles.phone} src={phone} loading={loading} alt="" />
      <img className={styles.watch} src={watch} loading={loading} alt="" />
    </div>
  );
}
