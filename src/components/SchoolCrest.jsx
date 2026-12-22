import { assetUrl } from '../utils/assetUrl';

export function SchoolCrest({ size = 48 }) {
  return (
    <img
      src={assetUrl('/images/school-crest.png')}
      alt="ตราโรงเรียนศรีขวัญเมือง"
      width={size}
      height={size}
      decoding="async"
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        flexShrink: 0,
      }}
    />
  );
}
