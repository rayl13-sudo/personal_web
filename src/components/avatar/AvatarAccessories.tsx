import type { AvatarProp } from './avatarStates'
import './AvatarAccessories.css'

const accessories = {
  paper: (
    <span className="avatar-paper">
      <span className="avatar-paper__page avatar-paper__page--left" />
      <span className="avatar-paper__page avatar-paper__page--right" />
      <span className="avatar-paper__spine" />
    </span>
  ),
  laptop: (
    <span className="avatar-laptop">
      <span className="avatar-laptop__screen"><span>{'{ }'}</span></span>
      <span className="avatar-laptop__keyboard" />
      <span className="avatar-laptop__hand avatar-laptop__hand--left" />
      <span className="avatar-laptop__hand avatar-laptop__hand--right" />
      <span className="avatar-laptop__bug"><span /></span>
    </span>
  ),
  languages: (
    <span className="avatar-languages">
      <span className="avatar-languages__badge avatar-languages__badge--python">Py</span>
      <span className="avatar-languages__badge avatar-languages__badge--cpp">C++</span>
      <span className="avatar-languages__badge avatar-languages__badge--sql">SQL</span>
    </span>
  ),
  tie: (
    <span className="avatar-tie">
      <span className="avatar-tie__tail" />
      <span className="avatar-tie__knot" />
      <span className="avatar-tie__hand" />
    </span>
  ),
  folder: (
    <span className="avatar-folder">
      <span className="avatar-folder__paper" />
      <span className="avatar-folder__cover" />
    </span>
  ),
  'toy-car': (
    <span className="avatar-toy-car">
      <span className="avatar-toy-car__roof" />
      <span className="avatar-toy-car__window" />
      <span className="avatar-toy-car__body" />
      <span className="avatar-toy-car__wheel avatar-toy-car__wheel--front" />
      <span className="avatar-toy-car__wheel avatar-toy-car__wheel--back" />
    </span>
  ),
  pincer: (
    <span className="avatar-pincer">
      <span className="avatar-pincer__stem" />
      <span className="avatar-pincer__finger avatar-pincer__finger--left" />
      <span className="avatar-pincer__finger avatar-pincer__finger--right" />
      <span className="avatar-pincer__joint" />
    </span>
  ),
}

export function AvatarAccessories({ prop }: { prop: AvatarProp }) {
  if (prop === 'none') return null

  return (
    <span className={`avatar-accessories avatar-accessories--${prop}`} aria-hidden="true">
      {accessories[prop]}
    </span>
  )
}
