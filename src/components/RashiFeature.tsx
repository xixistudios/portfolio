import {ArrowUpRight, Play} from 'lucide-react';
import {Link} from 'react-router-dom';
import {RASHI_SERIES} from '../data/reels';
import {useStudio} from '../hooks/useStudio';
import {assetUrl} from '../utils/assetUrl';
import './rashi.css';

export function RashiFeature({compact=false}:{compact?:boolean}){
  const {openReel}=useStudio();
  return <section id="rashi" aria-label="Rashi founder reels" className={compact?'rashiFeature compact':'rashiFeature container'}>
    <div className="rashiText">
      <div className="kicker"><span>✳</span> {compact?'Watch the series':'Featured series'}</div>
      <h2 className="t-display-lg">{compact?'All three ':'Meet '}<em className="t-serif-italic">{compact?'reels.':'Rashi.'}</em></h2>
      {!compact && <>
        <p>How did Rashi name her label? Why pastels for the first collection? Hear it from the founder, then join her for a round of rapid-fire styling questions.</p>
        <Link to="/work/rashi">Explore the project <ArrowUpRight size={17}/></Link>
      </>}
    </div>
    <div className="rashiFilms">
      {RASHI_SERIES.map(reel=>
        <button key={reel.id} onClick={()=>openReel(reel.id)} aria-label={'Play '+reel.title}>
          <span className="rashiFrame">
            <picture>
              <source type="image/avif" sizes="(max-width:950px) 29vw, 19vw"
                srcSet={[240,360,540].map(w=>assetUrl('/media/compact/'+reel.id+'-'+w+'.avif')+' '+w+'w').join(', ')}/>
              <img src={assetUrl(reel.posterSrc)} alt="" loading="lazy" decoding="async" width="540" height="960"/>
            </picture>
            <span className="rashiPlay"><Play size={17} fill="currentColor"/></span>
            <span className="rashiTime">{reel.duration}</span>
          </span>
          <strong>{reel.title}</strong>
          <small>{reel.reachHighlight || 'Style Q&A'}</small>
        </button>
      )}
    </div>
  </section>
}
