export interface ReelItem {
  id: string;
  number: string;
  title: string;
  client: string;
  category: string;
  duration: string;
  aspect: '9:16' | '16:9';
  videoSrc: string;
  previewSrc: string;
  posterSrc: string;
  projectSlug?: string;
  reachHighlight?: string;
}

export const PROJECT_FILMS: ReelItem[] = [
  {
    id: 'fck3',
    number: '01',
    title: 'Denim Pantone Drop',
    client: 'FCK-3',
    category: 'Apparel · Campaign',
    duration: '0:17',
    aspect: '9:16',
    videoSrc: '/media/videos/fck3.mp4',
    previewSrc: '/media/previews/fck3-preview.mp4',
    posterSrc: '/media/posters/fck3.webp',
    projectSlug: 'fck-3',
  },
  {
    id: 'lookbook',
    number: '02',
    title: 'Lookbook Motion Study',
    client: 'Self-Initiated',
    category: 'Fashion · Match Cut',
    duration: '0:17',
    aspect: '9:16',
    videoSrc: '/media/videos/lookbook.mp4',
    previewSrc: '/media/previews/lookbook-preview.mp4',
    posterSrc: '/media/posters/lookbook.webp',
    projectSlug: 'lookbook-motion-study',
  },
  {
    id: 'siroya',
    number: '03',
    title: '3 Things I’m Good At',
    client: 'Jewels of Siroya',
    category: 'Fine Jewellery',
    duration: '0:11',
    aspect: '9:16',
    videoSrc: '/media/videos/siroya.mp4',
    previewSrc: '/media/previews/siroya-preview.mp4',
    posterSrc: '/media/posters/siroya.webp',
    projectSlug: 'jewels-of-siroya',
  },
  {
    id: 'surge',
    number: '04',
    title: 'Mumbai BEST Bus Tour',
    client: 'Surge Supply',
    category: 'Beverage · Motion',
    duration: '0:20',
    aspect: '9:16',
    videoSrc: '/media/videos/surge.mp4',
    previewSrc: '/media/previews/surge-preview.mp4',
    posterSrc: '/media/posters/surge.webp',
    projectSlug: 'surge-supply',
  },
  {
    id: 'bridal',
    number: '05',
    title: 'Monochrome & Heritage',
    client: 'Bridal Editorial',
    category: 'Jewellery & Ethnicwear',
    duration: '0:13',
    aspect: '9:16',
    videoSrc: '/media/videos/bridal.mp4',
    previewSrc: '/media/previews/bridal-preview.mp4',
    posterSrc: '/media/posters/bridal.webp',
    projectSlug: 'bridal-festive-editorial',
  },
  {
    id: 'the-palette',
    number: '06',
    title: 'Sculpted Relief & Room',
    client: 'The Palette',
    category: 'Interiors & Bespoke Art',
    duration: '0:30',
    aspect: '9:16',
    videoSrc: '/media/videos/the-palette.mp4',
    previewSrc: '/media/previews/the-palette-preview.mp4',
    posterSrc: '/media/posters/the-palette.webp',
  },
  {
    id: 'paddle-play',
    number: '07',
    title: 'Was PaddlePlay Worth It?',
    client: 'Paddle Play',
    category: 'Sports & Community',
    duration: '0:47',
    aspect: '9:16',
    videoSrc: '/media/videos/paddle-play.mp4',
    previewSrc: '/media/previews/paddle-play-preview.mp4',
    posterSrc: '/media/posters/paddle-play.webp',
    projectSlug: 'paddle-play',
  },
  {
    id: 'rashi',
    number: '08',
    title: 'Rapid Fire with Rashi',
    client: 'Rashi',
    category: 'Fashion · Founder Series',
    duration: '0:58',
    aspect: '9:16',
    videoSrc: '/media/videos/rashi.mp4',
    previewSrc: '/media/previews/rashi-preview.mp4',
    posterSrc: '/media/posters/rashi.webp',
    projectSlug: 'rashi',

  },
];

function original(index:number, title:string, client:string, category:string, duration:string,projectSlug?:string):ReelItem {
  const root='/media/original/';
  const match= index===1?'rashi':index===4?'paddle-play':null;
  const film=PROJECT_FILMS.find(r=>r.id===match);
  return {
    id:'original-'+index, number:String(index).padStart(2,'0'), title, client, category,
    duration, aspect:'9:16', projectSlug,
    videoSrc:film?.videoSrc ?? root+'reel-'+index+'.mp4',
    previewSrc:film?.previewSrc ?? root+'preview-'+index+'.mp4',
    posterSrc:root+'cover-'+index+'.jpg',
  };
}

export const REELS = [
  original(1,'Rapid Fire with Rashi','Rashi','Founder series','0:58','rashi'),
  original(2,'Four Looks, One Angle','Lookbook','Fashion · Match cuts','0:20','lookbook-motion-study'),
  original(3,'Beauty Talk','Blush Hour','Beauty · Creator series','0:37'),
  original(4,'Was Paddle Play Worth It?','Paddle Play','Community interviews','0:47','paddle-play'),
  original(5,'Behind the Name','Rashi','Founder story','0:49','rashi'),
  original(6,'A Little Pastel Obsession','Rashi','Collection launch','0:40','rashi'),
  original(7,'Why a Silver Coin?','Festive edit','Jewellery','0:25'),
  original(8,'This or That with Akansha','Makeup edit','Beauty · Rapid fire','0:52'),
  original(9,'On the Court','Game day','Sports highlights','0:12'),
];
// Keep the original nine-reel order intact when browsing the full gallery.
export const RASHI_SERIES: ReelItem[] = [
  {source:'original-5', key:'name', title:'Behind the Name', views:'23.5K views'},
  {source:'original-6', key:'pastel', title:'The First Collection', views:'17.6K views'},
  {source:'original-1', key:'rapid', title:'Rapid Fire with Rashi', views:undefined},
].map(({source,key,title,views},i)=>({
  ...REELS.find(reel=>reel.id===source)!,
  id:'rashi-'+key, title, number:'0'+(i+1), reachHighlight:views,
  posterSrc:'/media/posters/rashi-'+key+'.jpg',
}));

export const playlistFor=(film:ReelItem)=>RASHI_SERIES.includes(film)
  ? RASHI_SERIES : REELS.includes(film) ? REELS : PROJECT_FILMS;
