import {Fragment,useEffect,useRef,useState} from 'react';
import {ArrowRight,ArrowUpRight,CalendarDays,Compass,FileText,Heart,MapPin,Plane,Search,ShieldCheck,UtensilsCrossed,X} from 'lucide-react';
import LanguagePicker from './language-picker';
import {PublicWishDetails} from './public-wish-details';
import {LIVE_URL,homePath,guestPath} from '@/lib/client';
import {useJourneyLanguage} from '@/lib/language';
import {dates,dayLabel,festival,lunarDate,weekday} from '@/lib/planning';
import publicWishes from '@/lib/public-wishlist.json';
import sharedDates from '@/lib/public-itinerary.json';
import {publicDayDetails} from '@/lib/public-day-details';

// This GitHub Pages view contains only already-published trip overview and venue facts.
// It never requests live trip, login, traveller or accommodation records.
const arrivals={malaysia:'2027-01-24',hongKong:'2027-02-11'};
const groups:Record<string,[string,string,string]> = {
 'w-food-my-genting-loong-kee':['Genting · Dining','雲頂 · 餐廳','云顶 · 餐厅'],
 'w-food-my-penang-ivy-nyonya':['Penang · Dining','檳城 · 餐廳','槟城 · 餐厅'],
 'w-food-my-ipoh-pusing-public':['Ipoh · Dining','怡保 · 餐廳','怡保 · 餐厅'],
 'w-kids-genting-jungle-gym':['Genting with kids','雲頂親子','云顶亲子'],
 'w-adults-genting-bowl':['Genting · Things to do for adults','雲頂成人活動','云顶成人活动'],
 'w-kids-penang-main-kidzooona':['Penang with kids · Bukit Mertajam & nearby','檳城親子 · 大山腳及附近','槟城亲子 · 大山脚及附近'],
 'w-kids-penang-island-aquarium':['Penang with kids · Penang Island','檳城親子 · 檳城島','槟城亲子 · 槟城岛'],
 'w-penang-reunion-yakiniku-ikki':['Penang Mainland · Reunion dinner','檳城威省 · 團年飯','槟城威省 · 团圆饭'],
 'w-penang-mountain-view-driving-range':['Penang Mainland · Golf driving ranges','檳城威省 · 高爾夫練習場','槟城威省 · 高尔夫练习场'],
 'w-cotai-manchester-united':['Macau · Cotai','澳門 · 路氹','澳门 · 路氹'],
};
type Wish=typeof publicWishes[number];
const ext={target:'_blank',rel:'noopener noreferrer'} as const;
const fromHash=()=>window.location.hash==='#wishlist'?'wishlist':'itinerary';
const matches=(s:string,q:string)=>s.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase());

export default function PublicJourney(){
 const {language,setLanguage,zh,cn,t}=useJourneyLanguage();
 const [tab,setTab]=useState(fromHash),[date,setDate]=useState(arrivals.malaysia),[query,setQuery]=useState(''),[region,setRegion]=useState('All'),[detail,showDetail]=useState<Wish|null>(null);
 const strip=useRef<HTMLDivElement>(null);
 const detailButton=useRef<HTMLButtonElement>(null);
 const closeButton=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
   const sync=()=>setTab(fromHash());
   window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync);
 },[]);
 useEffect(()=>{
   const el=strip.current,current=el?.querySelector<HTMLButtonElement>('[aria-current="date"]');
   if(!el||!current)return;
   const bounds=el.getBoundingClientRect(),button=current.getBoundingClientRect();
   if(button.left<bounds.left||button.right>bounds.right)el.scrollLeft+=button.left-bounds.left-(bounds.width-button.width)/2;
 },[date,tab]);
 useEffect(()=>{
   if(!detail)return;
   closeButton.current?.focus();
   const close=(event:KeyboardEvent)=>{if(event.key==='Escape')showDetail(null);};
   window.addEventListener('keydown',close);
   return()=>{window.removeEventListener('keydown',close);detailButton.current?.focus();};
 },[detail]);
 const select=(value:'itinerary'|'wishlist')=>{setTab(value);window.location.hash=value;setQuery('');setRegion('All');};
 const regionName=(value:string)=>value==='Malaysia'?t('Malaysia','馬來西亞','马来西亚'):value==='Hong Kong'?t('Hong Kong','香港'):value==='Macau'?t('Macau · Cotai','澳門 · 路氹','澳门 · 路氹'):t('All','全部');
 const areaOf=(w:Wish)=>w.id.startsWith('w-cotai-')?'Macau':w.region;
 const filtered=publicWishes.filter(w=>(region==='All'||areaOf(w)===region)&&matches([w.title,w.zh,(('cn' in w&&w.cn)||cn(w.zh))].join(' '),query));
 const wishName=(w:Wish)=>zh&&w.zh?(language==='zh-Hans'&&'cn' in w?w.cn:cn(w.zh)):w.title;
 const entries=sharedDates.filter(plan=>plan.date===date);
 const copy=(words:string[])=>t(words[0],words[1],words[2]);
 return <><header className="topbar"><a className="brand" href={homePath}><span className="seal">{cn('團')}<br/>{cn('圓')}</span><span><b>{cn('團圓同行')}</b><small>OUR FAMILY JOURNEY</small></span></a><div className="top-actions"><LanguagePicker value={language} change={setLanguage} label={t('Language','語言')}/><a className="family-link" href={LIVE_URL} {...ext}>{t('Family access','家人登入')}</a></div></header>
 <div className="app-shell"><aside className="sidebar"><div className="side-label">{t('THE FAMILY NOTEBOOK','我們的旅行手帳')}</div><nav aria-label={t('Trip pages','旅程頁面')}>
 <button className={tab==='itinerary'?'active':''} onClick={()=>select('itinerary')}><CalendarDays size={19}/>{t('Trip overview','旅程概覽')}</button>
 <button className={tab==='wishlist'?'active':''} onClick={()=>select('wishlist')}><Heart size={19}/>{t('Wishlist','願望清單')}<small>{publicWishes.length}</small></button>
 <button onClick={()=>{window.location.href=guestPath}}><UtensilsCrossed size={19}/>{t('Meal invitations','約餐邀請')}</button>
 </nav><div className="sidebar-bottom"><span className="status-dot"/>{t('Public edition','公開版')}<small>{t('No sign-in to browse','瀏覽唔使登入','浏览无需登录')}</small></div></aside>
 <main className="content"><div className="page-kicker"><span>{t('OUR FAMILY JOURNEY','團圓同行')}</span><span>{t('23 JAN — 20 FEB 2027','2027年1月23日 — 2月20日')}</span></div>
 <section className="hero"><div className="hero-copy"><span className="eyebrow light">{t('MALAYSIA · HONG KONG','馬來西亞 · 香港')}</span><h1>{t('2027 · Enzo & Edrick’s','2027 Enzo、Edrick')}<br/><em>{t('Asian Adventure','玩轉亞洲')}</em></h1><div className="hero-chips"><span><Heart size={15}/>{publicWishes.length} {t('public places & ideas','個公開景點同餐廳','个公开景点和餐厅')}</span><span><ShieldCheck size={15}/>{t('No login to browse','免登入瀏覽')}</span></div></div>
 <div className="hero-art" aria-hidden="true"><div className="orbit o1"/><div className="orbit o2"/><div className="sun"/><div className="ticket ticket-one"><span>{cn('團圓同行')}</span><strong>PEN</strong><small>{t('24 JAN · MALAYSIA','1月24日 · 馬來西亞')}</small><div className="ticket-rule"/><Plane size={23}/><b>{cn('一家同行')}</b></div><div className="ticket ticket-two"><span>{cn('新春之旅')}</span><strong>HKG</strong><small>{t('11 FEB · HONG KONG','2月11日 · 香港')}</small><div className="ticket-rule"/><Heart size={23}/><b>{cn('一路團圓')}</b></div><span className="art-spark s1">✧</span><span className="art-spark s2">✧</span></div></section>
 {tab==='itinerary'?<>
 <a className="trip-resource" href="https://www.sunwaymedical.com/images/file/HealthScreeningPackageBooklet2026.pdf" {...ext}><span className="trip-resource-icon" aria-hidden="true"><FileText size={22}/></span><span className="trip-resource-copy"><span className="trip-resource-section">{t('TRIP FILES','旅程資料')}</span><strong>{t('Sunway Medical Centre · Health Screening Packages','Sunway Medical Centre 體檢套裝')}</strong><span className="trip-resource-caption">{t('Bandar Sunway, Selangor · 2026 brochure','雪蘭莪 Bandar Sunway · 2026 版')}</span></span><span className="trip-resource-view">{t('Open PDF','開啟 PDF')} <ArrowUpRight size={16}/></span></a>
 <div className="section-heading"><div><h2>{t('Trip overview','旅程概覽')}</h2><p>{t('Shared itinerary at a glance. Private details stay in family access.','撳日期睇公開行程；私人詳情只喺家人版。','选择日期查看公开行程；私人详情请登录家人版。')}</p></div><button className="secondary" onClick={()=>select('wishlist')}><Heart size={16}/>{t('Explore wishlist','睇願望清單','查看心愿清单')}</button></div>
 <form className="search-row" onSubmit={e=>{e.preventDefault();setTab('wishlist');window.location.hash='wishlist';setRegion('All')}}><label className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('Search places and restaurants…','搜尋景點、餐廳…')}/></label><button className="secondary">{t('Search wishlist','搜尋願望清單')}</button></form>
 <div className="arrival-jumps" role="group" aria-label={t('Jump to an arrival day','跳到抵達日期')}><button aria-pressed={date===arrivals.malaysia} onClick={()=>setDate(arrivals.malaysia)}>{regionName('Malaysia')} <span>{dayLabel(arrivals.malaysia,language)}</span></button><button aria-pressed={date===arrivals.hongKong} onClick={()=>setDate(arrivals.hongKong)}>{regionName('Hong Kong')} <span>{dayLabel(arrivals.hongKong,language)}</span></button></div>
 <div className="date-strip" ref={strip}>{dates.map(d=><button type="button" key={d} aria-current={d===date?'date':undefined} className={(d===date?'selected ':'')+(festival(d)?'festival-date ':'')+(d>=arrivals.hongKong?'hk-date':'')} onClick={()=>setDate(d)}><small>{weekday(d,language)}</small><b>{d.slice(8)}</b><span>{d.slice(5,7)==='01'?t('JAN','一月'):t('FEB','二月')}</span><small>{cn(lunarDate(d))}</small>{sharedDates.some(plan=>plan.date===d)&&<i aria-hidden="true"/>}</button>)}</div>
 <div className="day-heading"><div><h3>{dayLabel(date,language)} · {weekday(date,language)}</h3><p><MapPin size={15}/>{date>=arrivals.hongKong?regionName('Hong Kong'):date>=arrivals.malaysia?regionName('Malaysia'):t('Travel','旅途')}</p></div></div>
 {entries.length?<div aria-live="polite">{entries.map(plan=><article className="paper-card" key={plan.date+plan.title[0]}>{plan.tentative&&<span className="eyebrow">{t('Tentative','暫排','待定')}</span>}<h3>{copy(plan.title)}</h3>{plan.summary&&<p>{copy(plan.summary)}</p>}{publicDayDetails[plan.detailsKey??plan.date]&&<section className="wish-guide public-day-details" aria-label={t('Day details','當日詳情','当天详情')}>{publicDayDetails[plan.detailsKey??plan.date].map(step=><div key={step.label[0]}><h4>{copy(step.label)}</h4><p>{copy(step.body)}</p>{step.links&&<div className="wish-guide-links">{step.links.map(l=><a key={l.url} href={l.url} {...ext}>{copy(l.label)} ↗</a>)}</div>}</div>)}</section>}</article>)}</div>:<div className="paper-card"><Compass size={22}/><h3>{t('No public plans listed for this date','呢日冇公開行程','该日未列出公开行程')}</h3><p>{t('See the wishlist for places to visit.','可以去願望清單睇有咩好玩。','可在心愿清单查看景点。')}</p></div>}
 <section className="public-plans public-schedule-list" aria-label={t('Shared dates','公開行程日期')}><h3>{t('Shared dates','公開行程日期')}</h3>{sharedDates.map(plan=><div className="public-event" key={plan.date+plan.title[0]}><time className="public-event-date" dateTime={plan.date}><span>{dayLabel(plan.date,language)}</span><small>{weekday(plan.date,language,'long')}</small></time><b>{copy(plan.title)}</b><button type="button" className="text-link" onClick={()=>{setDate(plan.date);strip.current?.scrollIntoView({block:'nearest'});}}>{t('View day','睇當日','查看当天')} <ArrowRight size={14}/></button></div>)}</section>
 </>:<>
 <div className="section-heading"><div><h2>{t('Wishlist','願望清單')}</h2><p>{t('Restaurants and things to do. Open Details for addresses, links and available photos.','餐廳同玩樂選擇。撳「詳情」睇地址、連結同相片。','餐厅与游玩推荐。打开“详情”查看地址、链接及照片。')}</p></div><a className="secondary" href={LIVE_URL+'/#wishlist'} {...ext}>{t('Suggest a wish online','網上提交心願')} <ArrowUpRight size={16}/></a></div>
 <div className="search-row"><label className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('Search the wishlist…','搜尋願望清單…')}/>{query&&<button aria-label={t('Clear search','清除搜尋')} onClick={()=>setQuery('')}><X size={15}/></button>}</label></div>
 <div className="filters">{['All','Malaysia','Hong Kong','Macau'].map(r=><button type="button" key={r} aria-pressed={region===r} className={region===r?'on':''} onClick={()=>setRegion(r)}>{regionName(r)}</button>)}</div>
 <div className="wish-list">{filtered.map(w=><Fragment key={w.id}>{groups[w.id]&&<h3 className="wish-list-group">{t(...groups[w.id])}</h3>}<article className="wish-list-row"><div className="wish-list-main"><h3>{wishName(w)}</h3><div className="wish-list-meta"><span className="tag">{regionName(areaOf(w))}</span></div></div><div className="wish-list-actions"><button onClick={e=>{detailButton.current=e.currentTarget;showDetail(w)}}>{t('Details','詳情')} <ArrowRight size={15}/></button></div></article></Fragment>)}</div>
 {!filtered.length&&<p className="notice">{t('No matching places. Try another search or region.','搵唔到相符地點，試吓用另一個搜尋字或者地區。','没有匹配的地点，请更换搜索词或地区。')}</p>}
 </>}
 <footer className="footer"><span>{cn('團圓同行 · OUR FAMILY JOURNEY')}</span><span>{t('Public edition · Refresh after a new edition is published','公開版 · 新版發佈後重新整理','公开版 · 新版发布后刷新')}</span></footer>
 </main></div>
 {detail&&<div className="modal-backdrop" onClick={e=>{if(e.target===e.currentTarget)showDetail(null)}}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="public-wish-title"><button ref={closeButton} className="modal-close icon-button" aria-label={t('Close','關閉')} onClick={()=>showDetail(null)}><X size={21}/></button><span className="eyebrow">{regionName(areaOf(detail))}</span><h2 id="public-wish-title">{wishName(detail)}</h2><PublicWishDetails title={detail.title} language={language} t={t}/></section></div>}
 </>;
}
