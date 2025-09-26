import catSvg from '../assets/images/cat.svg'
import { useAnimation } from '../hooks/useAnimation'
import AnimationControls from './AnimationControls'
import './DancingCat.css'

function DancingCat() {
  const { isAnimating, toggleAnimation, startAnimation, stopAnimation } = useAnimation()

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}>
        <img
          src={catSvg}
          alt="Dancing Cat"
          className="cat-image"
        />
      </div>

      <AnimationControls
        isAnimating={isAnimating}
        onToggle={toggleAnimation}
        onStart={startAnimation}
        onStop={stopAnimation}
      />
    </div>
  )
}

export default DancingCat