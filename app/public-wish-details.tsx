import {commonsFile,mapsURL,publicWishPlace} from '@/lib/public-wish-places';
import {publicWishGuide} from '@/lib/public-wish-guides';
import {homePath} from '@/lib/client';
import type {JourneyLanguage} from '@/lib/language';

const photoAsset:Record<string,string>={
 'Awana Skyway.jpg':'awana.jpg',
 'Entopia by Penang Butterfly Farm.jpg':'entopia.jpg',
 'Penang - Idea leuconoe nectaring at Entopia - May 2024.jpg':'entopia-butterfly.jpg',
 'Genting SkyWorlds Theme Park.jpg':'skyworlds.jpg',
 'Skytropolis Indoor Theme Park.jpg':'skytropolis.jpg',
 'Hong Kong Disneyland Castle in 2024-08.jpg':'disney.jpg',
};
type Translate=(en:string,zh:string,hans?:string)=>string;
const external={target:'_blank',rel:'noopener noreferrer'} as const;
export function PublicWishDetails({title,language,t}:{title:string,language:JourneyLanguage,t:Translate}){
 const info=publicWishPlace(title),guide=publicWishGuide(title);
 const choose=(copy:readonly [string,string,string])=>t(copy[0],copy[1],copy[2]);
 if(!info&&!guide)return <p className="muted">{t('No public venue details have been added for this wish. Private notes are not shown here.','呢項未有可公開嘅地點資料。私人備註唔會喺度顯示。','此心愿暂无可公开的地点资料，私人备注不会在此显示。')}</p>;
 const summary=info?.summary?choose(info.summary):guide?t(guide[1],guide[2],guide[4]):'';
 const site=info?.website||guide?.[3];
 const bookingHint=info?.style==='walk-in'?t('Go in person; no online booking link is listed here.','可以到場；呢度冇列出網上預約。','可直接到店；此处未列出网上预约。')
 :info?.style==='park'?t('Free public park; no booking needed.','免費公園，唔使預約。','免费公园，无需预约。')
 :info?.style==='none'?t('No reservation needed. Check the latest show time before going.','唔使預約。出發前睇當日場次。','无需预约，出发前请查看当天场次。')
 :info?.style==='tickets'?t('Check ticket options, age/height rules and opening times before paying.','買飛前先睇門票選項、年齡／身高限制同開放時間。','付款前请查看票种、年龄／身高限制和开放时间。')
 :info?.style==='branches'?t('Choose a branch first. The map shows multiple branches.','先揀分店，地圖會顯示多間。','请先选择分店，地图会显示多家门店。')
 :info?.style==='fixtures'?t('Pick a fixture first; venue and ticketing are not set for this idea.','先揀場比賽；呢項未有指定球場同買飛方法。','请先选择比赛；此心愿暂无指定球场和购票方式。')
 :info?.style==='reunion-buffet'?t('Reunion dinner option for February 4 or 5. Holiday hours, seating and child rates are not confirmed. Nothing booked.','團年飯候選：2 月 4 或 5 日晚。節日營業、同枱及小童收費未核實，未訂枱。','团圆饭备选：2 月 4 日或 5 日晚。节日营业、同桌座位及儿童收费尚未核实，未订位。')
 :info?.style==='golf-range'?(info.booking?t('Check driving range bays online.','可上網查練習位。','可在线查询练习位。'):t('Check directly with the club before going.','出發前可先向球會查詢。','出发前可先向球会查询。'))
 :info?.booking?t('Check group size and any deposit before confirming.','確認前先查人數上限同有冇按金。','确认前请查看人数限制和是否需要订金。')
 :info?.phone?t('Call the venue to ask about group seating; a table is not confirmed.','打去問大枱同有冇位；未有訂枱。','可致电询问大桌和座位；尚未订位。')
 :t('No booking link verified. Check the venue’s website or listing first.','未核實到訂位連結，可以先睇官網或者地圖商戶資料。','尚未核实订位链接，请先查看官网或地图商户资料。');
 const bookingLabel=info?.style==='golf-range'?t('Check driving range bays','查練習位','查询练习位'):info?.style==='tickets'?t('Tickets & prices','門票及價錢','门票及价格'):info?.style==='branches'?t('Find a branch','搵分店','查询分店'):info?.style==='fixtures'?t('League fixtures','聯賽賽程','联赛赛程'):t('Reservation page','訂位頁','订位页面');
 return <div className="wish-guide" lang={language==='zh'?'zh-Hant':language}>
  {summary&&<div><h3>{t('What to do or order','有咩玩／食','玩什么／吃什么')}</h3><p>{summary}</p></div>}
  {info?.map&&<div><h3>{t('Location','地點','地点')}</h3>{info.address&&<p>{info.address}</p>}<div className="wish-guide-links"><a href={mapsURL(info.map,info.mapPlaceId)} {...external}>{t('Google Maps & photos','Google 地圖及相片','Google 地图及照片')} ↗</a>{info.secondMap&&<a href={mapsURL(info.secondMap)} {...external}>{t('Chin Swee Temple on Maps','清水岩地圖','清水岩地图')} ↗</a>}</div></div>}
  <div><h3>{t('Website & booking','網站同預約','网站和预订')}</h3><p>{bookingHint}</p>{info?.tip&&<p>{choose(info.tip)}</p>}
   <div className="wish-guide-links">
    {site&&site!==info?.booking&&<a href={site} {...external}>{t('Official website','官方網站','官方网站')} ↗</a>}
    {info?.booking&&<a href={info.booking} {...external}>{bookingLabel} ↗</a>}
    {info?.listing&&<a href={info.listing} {...external}>{t('Venue information','商戶資料','商户资料')} ↗</a>}
    {info?.phone&&<a href={'tel:'+info.phone}>{t('Call','打電話','打电话')} {info.phone} ↗</a>}
    {info?.gallery&&info.gallery!==site&&<a href={info.gallery} {...external}>{t('Photo gallery','相片集','照片集')} ↗</a>}
    {info?.references?.map(([label,url])=><a key={url} href={url} {...external}>{choose(label)} ↗</a>)}
   </div>
  </div>
  {!!info?.photos?.length&&<div><h3>{t('Photos','相片','照片')}</h3><div className="wish-photos">{info.photos.map(([file,author,alt,license,asset])=>(asset||photoAsset[file])&&<figure key={file}><a href={commonsFile(file)} {...external}><img src={homePath+'wish-photos/'+(asset||photoAsset[file])} alt={choose(alt)} loading="lazy" width={720} height={425}/></a><figcaption>{asset&&<>{choose(alt)}<br/></>}{author} · <a href={commonsFile(file)} {...external}>Wikimedia Commons</a> · <a href={license?.url||"https://creativecommons.org/licenses/by-sa/4.0/"} {...external}>{license?.name||"CC BY-SA 4.0"}</a> · {t('resized','已縮圖','已缩图')}</figcaption></figure>)}</div></div>}
 </div>;
}
