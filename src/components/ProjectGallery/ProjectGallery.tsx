import {MoreWork} from '../MoreWork';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight, Play} from 'lucide-react';
import {PROJECTS} from '../../data/projects';
import {useStudio} from '../../hooks/useStudio';
import {ResponsiveImage} from '../ResponsiveImage';
import './work.css';

const ordered=[1,2,3,7,0,4,5,6].map(i=>PROJECTS[i]);

export function ProjectGallery(){
  const [expanded,setExpanded]=useState(false);
  const {openReel}=useStudio();
  return <section id="work" className="container work">
    <div className="kicker"><span>✳</span> Client work & studio studies</div>
    <div className="workHeading">
      <h2 className="t-display-lg">Selected <em className="t-serif-italic">work.</em></h2>
      <Link to="/archive">Creative archive <ArrowUpRight size={18}/></Link>
    </div>
    <div className="cases" id="projects">
      {ordered.slice(0,expanded?8:4).map(p=><article key={p.slug}>
        <div className="caseCover">
          <Link to={'/work/'+p.slug} aria-label={'Open '+p.title}>
            <ResponsiveImage id={p.coverImage} alt={p.gallery[0].alt} sizes="(max-width:850px) 44vw, 23vw"/>
          </Link>
          {p.fullVideo && <button aria-label={'Play '+p.title} onClick={()=>openReel(p.slug==='rashi'?'rashi-name':p.slug)}><Play size={17} fill="currentColor"/></button>}
        </div>
        <Link className="caseTitle" to={'/work/'+p.slug}>{p.title}<ArrowUpRight size={20}/></Link>
        <p>{p.slug==='rashi'?'41.1K views across two founder reels':p.category}</p>
      </article>)}
    </div>
    <button className="moreCases" aria-expanded={expanded} aria-controls="projects" onClick={()=>{setExpanded(!expanded);if(expanded)document.getElementById('work')?.scrollIntoView()}}>{expanded?'Show fewer projects −':'All eight projects +'}</button>
    <MoreWork/>
    </section>
}
