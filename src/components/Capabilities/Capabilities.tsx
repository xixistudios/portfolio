import {useState} from 'react';
import {ArrowDownRight,ArrowRight} from 'lucide-react';
import {SERVICES} from '../../data/services';
import {useStudio} from '../../hooks/useStudio';
import {ResponsiveImage} from '../ResponsiveImage';
import './folder.css';

export function Capabilities(){
  const [index,select]=useState(1);
  const item=SERVICES[index];
  const {setInquiryPreselectedService}=useStudio();
  return <section id="capabilities" className="services">
    <div className="container">
      <div className="kicker"><span>✳</span> Services</div>
      <h2 className="t-display-lg">What we <em className="t-serif-italic">make.</em></h2>
      <div className="folder">
        <div className="files">{SERVICES.map((s,i)=>
          <button key={s.number} aria-pressed={i===index} aria-controls="file" onClick={()=>select(i)}>
            <small>{s.number}</small>{s.title}<ArrowRight size={18}/>
          </button>)}
        </div>
        <div id="file" aria-live="polite">
          <div className="tabName">XIXI / FILE {item.number}</div>
          <div className="sheet" key={index}>
            <div>
              <h3>{item.title}</h3>
              <p>{item.line}</p>
              <small>{item.tag}</small>
              <a href="#contact" onClick={()=>setInquiryPreselectedService(item.title)}>Enquire <ArrowDownRight size={17}/></a>
            </div>
            <div className="sample"><ResponsiveImage id={item.previewImage} alt={item.previewAlt} sizes="(max-width:750px) 34vw, 19vw"/></div>
          </div>
        </div>
      </div>
    </div>
  </section>
}
