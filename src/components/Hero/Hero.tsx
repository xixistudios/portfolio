import {Play, ArrowDown} from 'lucide-react';
import {useStudio} from '../../hooks/useStudio';
import {REELS} from '../../data/reels';
import './hero.css';

const disciplines=['Creative direction','Reels & short films','Art direction','Photography','Content design','Video editing'];

function Wordmark(){
  return <svg className="signature" viewBox="0 0 460 320" aria-hidden="true">
    <defs>
      <g id="xi">
        <path d="M22 86H68Q57 86 68 101L154 214Q166 230 184 230H130Q147 230 137 215L54 105Q40 87 22 86Z"/>
        <path d="M25 230H71Q51 230 72 201L144 107Q162 86 176 86H136Q155 86 143 106L71 200Q48 230 25 230Z"/>
        <path d="M186 86H231Q216 87 216 108V207Q216 229 231 230H183Q200 229 200 207V108Q200 87 186 86Z"/>
      </g>
    </defs>
    <g className="letters"><use href="#xi"/><use href="#xi" x="217"/></g>
    <path className="orbit" pathLength="1" d="M176 142C82 143 -11 224 15 261C48 313 264 236 355 148C499 9 371 6 192 88"/>
    <path className="twinkle" d="M416 8C417 29 419 32 441 33C419 34 417 37 416 58C415 37 412 34 391 33C412 32 415 29 416 8"/>
    <text textAnchor="middle" x="230" y="301" fontWeight="400" fontSize="26" letterSpacing="17" dx="8.5" fontFamily="DM Sans, sans-serif">STUDIO</text>
  </svg>
}

export function Hero(){
  const {openReel}=useStudio();
  return <section className="cover">
    <div className="front">
      <h1><span className="sr-only">XIXI Studio</span><Wordmark/></h1>
      <div className="coverActions">
        <button onClick={()=>openReel(REELS[0].id)}><Play fill="currentColor" size={15}/>Watch reels</button>
        <button onClick={()=>document.getElementById('stories')?.scrollIntoView()}>Posts & stories <ArrowDown size={17}/></button>
      </div>
    </div>
    <div className="tape" aria-hidden="true">{[0,1].map(i=><div key={i}>{disciplines.map(d=><span key={d}>{d}<b>✦</b></span>)}</div>)}</div>
  </section>
}
