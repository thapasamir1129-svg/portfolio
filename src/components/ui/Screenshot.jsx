// Project screenshots are 1440 x 900.
export default function Screenshot({ src, alt, className = '', ...rest }) {
  return <img src={src} alt={alt} width="1440" height="900" loading="lazy" className={`h-auto w-full ${className}`} {...rest} />
}
