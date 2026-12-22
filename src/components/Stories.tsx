import {useState} from 'react';
import {ImageViewer} from './ImageViewer/ImageViewer';
import {ResponsiveImage} from './ResponsiveImage';
import './stories.css';

const stories=[
  ['Poolside picks','A blue and yellow resort outfit with a woven beach bag'],
  ['Summer wardrobe','A selection of colourful summer dresses and swimwear'],
  ['Postcard from Positano','Three pastel outfits against the Positano coast'],
  ['A Santorini getaway','Blue and green resort looks overlooking the sea'],
  ['A little piece of paradise','Pearl earrings paired with a flowing blue gown'],
  ['Festive editorial','A bright orange lehenga paired with a monochrome portrait'],
].map(([caption,alt],i)=>({id:'story-'+(i+1),caption,alt}));

export function Stories(){
  const [active,setActive]=useState<number|null>(null);
  return <section id="stories">
    <div className="container">
      <div className="kicker"><span>✳</span> Social design</div>
      <h2 className="t-display-lg">Posts <em className="t-serif-italic">& stories.</em></h2>
      <div className="storyShelf">
        {stories.map((story,i)=><button key={story.id} onClick={()=>setActive(i)} aria-label={'Enlarge '+story.caption}>
          <ResponsiveImage id={story.id} alt={story.alt}/>
        </button>)}
      </div>
    </div>
    <ImageViewer images={stories} activeIndex={active} onChangeIndex={setActive} onClose={()=>setActive(null)}/>
  </section>
}
