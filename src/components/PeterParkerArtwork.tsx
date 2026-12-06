import { peterParker } from '../data/portfolio'
import './ProjectArtwork.css'

type PeterParkerArtworkProps = {
  wide?: boolean
}

export function PeterParkerArtwork({ wide = false }: PeterParkerArtworkProps) {
  return (
    <figure className={`project-artwork${wide ? ' project-artwork--wide' : ''}`}>
      <div className="project-artwork__composition">
        <img
          className="project-artwork__map"
          src={peterParker.campusMapUrl}
          alt="Illustration of UC Irvine around Aldrich Park, highlighting Student Center and Anteater parking."
          width="1440"
          height="920"
        />
        <img
          className="project-artwork__mascot"
          src={peterParker.mascotUrl}
          alt=""
          width="480"
          height="480"
        />
      </div>
      <figcaption>
        Campus map illustration · Map data ©{' '}
        <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>
      </figcaption>
    </figure>
  )
}
