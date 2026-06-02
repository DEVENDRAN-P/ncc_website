type BrandTextProps = {
  className?: string;
};

export default function BrandText({ className = '' }: BrandTextProps) {
  return (
    <span className={className}>
      <span style={{ color: '#D32F2F' }}>C</span>
      <span style={{ color: '#D32F2F' }}>I</span>
      <span style={{ color: '#D32F2F' }}>T</span>
      {' '}
      <span style={{ color: '#0B2E59' }}>N</span>
      <span style={{ color: '#D32F2F' }}>C</span>
      <span style={{ color: '#4FC3F7' }}>C</span>
    </span>
  );
}
