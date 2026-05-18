import './FullWidthImage.css'

interface FullWidthImageProps {
  src: string
  alt?: string
  half?: boolean
}

const FullWidthImage = ({ src, alt = '', half = false }: FullWidthImageProps) => {
  return (
    <div className={`fullWidthImage ${half ? 'half' : ''}`}>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

export default FullWidthImage
