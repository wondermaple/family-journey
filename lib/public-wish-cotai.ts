/** Public venue information only. This module never reads itinerary data or private notes. */
import type {Copy, Venue} from './public-wish-places';
import {cotaiPhoto} from './public-wish-cotai-photos';

const londoner = 'The Londoner Macao, Estrada do Istmo, Cotai, Macao';
const venetian = 'The Venetian Macao, Estrada da Baía de Nossa Senhora da Esperança, Cotai, Macao';
const parisian = 'The Parisian Macao, Estrada do Istmo, Cotai, Macao';
const studio = 'Studio City Macau, Estrada do Istmo, Cotai, Macao';
const galaxy = 'Galaxy Macau, Estrada da Baía de Nossa Senhora da Esperança, Cotai, Macao';
const walkways = 'https://www.sandsretail.com/meet-all-our-shoppes/shoppes-at-londoner.html';
const londonAttractions = 'https://www.londonermacao.com/macau-attractions.html';
const spot = 'https://www.studiocity-macau.com/en/dining/spotlight';
const grand = 'https://www.grandlisboapalace.com/en/restaurants-n-bars/the-grand-buffet';
const gondola = 'https://hk.venetianmacao.com/hotel/amenities/gondola-rides.html';
const qube = 'https://www.venetianmacao.com/hotel/amenities/kids-at-venetian.html';
const kingdom = 'https://hk.parisianmacao.com/amenities/qube-kingdom.html';
const lab = 'https://en.sandsresortsmacao.com/sands-lifestyle/macau-shows/teamlab.html';
const show = 'https://www.galaxymacau.com/entertainment/galaxy-resort-diamond-show/';
const ref = (en:string,zh:string,cn:string,url:string):readonly [Copy,string] => [[en,zh,cn],url];
const bridge = ref('Indoor footbridge map','室內天橋資料','室内天桥资料',walkways);
const photos = (key:string, caption:Copy) => {
  const photo = cotaiPhoto[key];
  return photo ? [[photo.file,photo.author,caption,photo.license,photo.asset] as const] : [];
};
const at = (map:string,address:string,data:Omit<Venue,'map'|'address'>):Venue => ({map,address,...data});

export const cotaiVenues: Array<readonly [RegExp,Venue]> = [
 [/^Cotai · The Manchester United shop/i,at('The Manchester United store Londoner Macao Level 2 Shop 2219 2220','Shoppes at Londoner, Level 2, shops 2219–2220 · '+londoner,{
  website:'https://www.londonermacao.com/shopping/directory/sports-and-sportswear/the-manchester-united.html',phone:'+85381178008',style:'walk-in',
  summary:['Football shirts and souvenirs. Take photos at the Old Trafford home seats and dressing-room set. This shop is at The Londoner, not The Venetian.','球衣、紀念品，仲可以喺奧脫福主隊座位同更衣室佈景影相。實際喺倫敦人，唔係威尼斯人。','购买球衣和纪念品，也可以在老特拉福德主队座席及更衣室布景拍照。门店位于伦敦人，不在威尼斯人。'],
  tip:['Follow the shopping-centre signs across the air-conditioned footbridge from The Venetian. The mall lists 11:00 opening; individual store hours may differ.','由威尼斯人行冷氣商場天橋過去，唔使穿過賭場。商場列 11:00 開，個別舖頭時間以當日為準。','从威尼斯人经空调商场天桥前往，无需经过赌场。商场标注 11:00 开门，门店时间以当天为准。'],
  references:[bridge,ref('Mall shop directory','商場店舖目錄','商场门店目录','https://www.londonermacao.com/shopping/directory/sports-and-sportswear.html')],
  photos:photos('cotai-londoner',['The Londoner mall, location photo (not the shop interior)','倫敦人商場場地相，非店內','伦敦人商场场地照片，非门店内部'])
 })],
 [/^Cotai · Spotlight/i,at('Spotlight Studio City Macau Shop 2113','Shop 2113, Level 2, East Wing · '+studio,{
  website:spot,phone:'+85388656668',style:'ask',
  summary:['Cinema-themed hotel buffet with seafood, hot dishes and desserts; suitable for a sit-down family lunch.','電影主題酒店自助餐，有海鮮、熱盤同甜品，適合一家人坐低食午餐。','电影主题酒店自助餐，提供海鲜、热菜和甜品，适合全家坐下来吃午餐。'],
  tip:['Published lunch 12:00–15:00: MOP358+ per adult and MOP188+ for ages 6–12. Check the current lunch session, age brackets, fees and seating before paying.','官網午市 12:00–15:00；成人 MOP358+、6–12 歲 MOP188+。落單前先確認當日午市、小童年齡點計、收費同枱位。','官网午餐 12:00–15:00；成人 MOP358+、6–12 岁 MOP188+。付款前请确认当天午餐、儿童年龄、费用和座位。'],
  references:[ref('Macao Tourism listing','澳門旅遊局資料','澳门旅游局资料','https://www.macaotourism.gov.mo/en/dining/qtsas-restaurant/13000'),ref('Buffet ticket listing','自助餐售票資料','自助餐售票资料','https://www.klook.com/activity/5220-studio-city-spotlight-buffet-macau/')],
  photos:photos('cotai-studio',['Studio City resort, location photo (not the restaurant interior)','新濠影滙場地相，非餐廳內部','新濠影汇场地照片，非餐厅内部'])
 })],
 [/^Cotai · The Grand Buffet/i,at('The Grand Buffet Grand Lisboa Palace Macau','Shop 308, Level 3 West (hotel entrance), Grand Lisboa Palace Resort Macau, Rua do Tiro, Cotai, Macao',{
  website:grand,phone:'+85388811800',style:'ask',
  summary:['Large hotel buffet with live cooking stations and Chinese, Southeast Asian and international options. It is outside the Sands shopping footbridge network.','大型酒店自助餐，有即場烹調、中菜、東南亞菜同其他國際菜。唔喺金沙商場天橋範圍。','大型酒店自助餐，有现场烹饪、中餐、东南亚菜及其他国际菜。不在金沙商场天桥范围内。'],
  tip:['The operator lists weekday lunch from 12:00 to 15:00, MOP358 plus 10% per adult. Each paying adult can bring one child aged 6 or under free. See the venue for special dates, menu and table requests.','官網列平日午市 12:00–15:00，成人 MOP358 加一。每位付款成人可帶一位 6 歲或以下小童免費。特別日子、餐牌同訂枱請睇官網。','官网标明平日午餐 12:00–15:00，成人 MOP358，另收 10% 服务费。每位付费成人可带一名 6 岁及以下儿童免费。特殊日期、菜单及订位请查看官网。'],
  references:[ref('Resort transport','度假村交通','度假村交通','https://www.grandlisboapalace.com/en/shuttle-bus-service')],
  photos:photos('cotai-glp',['Grand Lisboa Palace entrance, location photo (not the restaurant interior)','上葡京場地相，非餐廳內部','上葡京场地照片，非餐厅内部'])
 })],
 [/^Cotai · The Cheesecake Factory/i,at('The Cheesecake Factory Londoner Macao 2203D E','Level 2, shop 2203D–E · '+londoner,{
  website:'https://www.londonermacao.com/macau-restaurants/the-cheesecake-factory.html',phone:'+85328823398',style:'ask',
  summary:['Casual sit-down lunch with a children’s menu, large portions to share and cheesecake. This is an à la carte restaurant, not a buffet. It is on the same level as the Manchester United shop.','有小童餐牌、適合分享嘅大份主菜同芝士蛋糕；係單點餐廳，唔係自助餐。同曼聯舖同層。','有儿童菜单、适合分享的大份主菜和芝士蛋糕。这里是单点餐厅，不是自助餐，与曼联门店同层。'],
  references:[bridge],
  photos:photos('cotai-londoner',['The Londoner mall, location photo (not restaurant interior)','倫敦人商場場地相，非餐廳內部','伦敦人商场场地照片，非餐厅内部'])
 })],
 [/^Cotai · Indoor Grand Canal/i,at('The Grand Canal Shoppes Level 3 The Venetian Macao','Shoppes at Venetian, Level 3 · '+venetian,{
  website:gondola,style:'walk-in',
  summary:['Walk the indoor bridges and canal paths for free. Singing gondola rides are optional and separately ticketed.','室內行橋、沿住運河睇船都免費。想坐貢多拉先買飛。','可以免费逛室内桥梁和运河步道。乘坐贡多拉另需购票。'],
  tip:['Confirm which indoor canals are running that day. The boat ticket counter is at Grand Canal Street, shop 832 or 891.','先睇當日邊段室內運河有開。船票可到大運河街 832 或 891 號舖查詢。','请先确认当天开放的室内运河。可到大运河街 832 或 891 号铺咨询船票。'],
  references:[ref('Gondola ticket shop','貢多拉售票點','贡多拉售票点','https://hk.venetianmacao.com/shopping/shoppes/lifestyle-children-gift-specialty-store/boutique-di-gondola.html'),bridge],
  photos:photos('cotai-venetian',['Indoor gondola at The Venetian Macao','威尼斯人室內貢多拉','威尼斯人室内贡多拉'])
 })],
 [/^Cotai · Qube indoor play/i,at('Qube Kids Play Zone Venetian Macao San Luca Canal shop 957','Day visitor entrance: Shoppes Level 3, San Luca Canal, by shop 957 · '+venetian,{
  website:qube,phone:'+85381188890',style:'tickets',
  summary:['Indoor playground with climbing nets, slides and games. Day visitors enter via the shopping centre rather than the hotel guest elevators.','室內有攀爬網、滑梯同遊戲。非住客經商場入口，唔使搭住客電梯。','室内有攀爬网、滑梯和游戏。非住客从商场入口进入，无需使用客房电梯。'],
  tip:['The venue lists MOP130 per child plus adult for two weekday hours. Bring socks; check slide height and clothing requirements.','平日參考 MOP130（一大一小、兩小時）。帶襪；玩滑梯前睇身高同衣着限制。','平日参考 MOP130（含一名成人和一名儿童，两小时）。请带袜子，并查看滑梯的身高和衣着要求。'],
  photos:photos('cotai-venetian',['The Venetian shopping canal, location photo (not the playground)','威尼斯人運河場地相，非遊樂場內部','威尼斯人运河场地照片，非游乐场内部'])
 })],
 [/^Cotai · Qube Kingdom/i,at('Qube Kingdom The Parisian Macao Level 6 South Lifts','Level 6, hotel South lifts · '+parisian,{
  website:kingdom,style:'tickets',
  summary:['Indoor and outdoor play areas with slides and climbing. The indoor area is an option in poor weather. Children under six require adult accompaniment.','有室內同室外遊樂區、滑梯同攀爬設施；落雨可以留喺室內。未夠六歲要大人陪。','设有室内和室外游乐区、滑梯及攀爬设施；雨天可只玩室内。未满六岁须有成人陪同。'],
  tip:['The standard weekday reference is MOP180 for one child plus one adult. Check holiday rates and any ride restrictions first.','普通平日參考一大一小 MOP180。先對假期收費同個別遊具限制。','普通平日参考 MOP180（含一名成人和一名儿童）。请先核对节假日价格和个别设施的限制。'],
  references:[ref('Parisian attractions','巴黎人設施','巴黎人设施','https://www.parisianmacao.com/amenities.html'),bridge],
  photos:photos('cotai-parisian',['Parisian resort interior, location photo (not the playground)','巴黎人酒店場地相，非遊樂場內部','巴黎人酒店场地照片，非游乐场内部'])
 })],
 [/^Cotai · teamLab/i,at('teamLab SuperNature Macao Cotai Expo The Venetian','Cotai Expo, Level 3 · '+venetian,{
  website:lab,booking:'https://www.cotaiticketing.com/shows/teamlab.html',style:'tickets',
  summary:['Immersive indoor light and digital-art installations, including drawings that come alive. Some areas are dark and uneven.','室內互動光影展，可以睇到自己畫嘅圖變成會郁嘅作品。部分區域偏暗，地面有高低。','室内互动光影展，可观看自己的画作变成会动的展品。部分区域昏暗，地面有高差。'],
  tip:['Regular admission MOP288; age 3–12 MOP208; under 3 free. Children under 13 need an adult; wear secure shoes and confirm the exhibition calendar.','標準票 MOP288；3–12 歲 MOP208；未夠 3 歲免費。未夠 13 歲要大人陪，着包腳鞋，買飛前對開放日曆。','标准票 MOP288；3–12 岁 MOP208；未满 3 岁免费。未满 13 岁须有成人陪同，建议穿包脚鞋，购票前请核对开放日历。'],
  
  photos:photos('cotai-venetian',['The Venetian, location photo (not the teamLab exhibition)','威尼斯人場地相，唔係 teamLab 展品','威尼斯人场地照片，非 teamLab 展品'])
 })],
 [/^Cotai · Crystal Palace/i,at('Crystal Palace Lobby The Londoner Macao','Crystal Palace lobby and forecourt · '+londoner,{
  website:londonAttractions,style:'none',
  summary:['Visit the ornate Crystal Palace lobby indoors, or take a photo by the original 1966 red bus in the outdoor forecourt.','室內睇水晶金殿大堂，想同原版 1966 紅色雙層巴士影相就去出面前庭。','室内可参观水晶金殿大堂。想和 1966 年原版红色双层巴士合影，需前往室外前庭。'],
  tip:['The Changing of the Guard normally does not run on Mondays; the lobby and forecourt are separate stops.','侍衛交接一般星期一休演；大堂同前庭可以分開睇。','卫兵换岗表演通常周一休演；大堂与前庭可以分别参观。'],
  references:[bridge],
  photos:photos('cotai-londoner',['The Londoner shopping-centre fountain','倫敦人商場噴泉','伦敦人商场喷泉'])
 })],
 [/^Cotai · Galaxy Diamond Show/i,at('Diamond Lobby Galaxy Macau Diamond Show','Diamond Lobby, ground floor · '+galaxy,{
  website:show,style:'none',
  summary:['Free indoor fountain-and-giant-diamond show. It is in the Diamond Lobby, not Crystal Lobby.','免費室內巨鑽噴泉表演。喺鑽石大堂，唔係水晶大堂。','免费的室内巨钻喷泉表演，位于钻石大堂，不在水晶大堂。'],
  tip:['The usual Monday–Thursday schedule is every 30 minutes from noon. Check the latest timetable and the correct doorway for onward transport.','一般星期一至四由中午開始每半小時一場。出發前對最新場次，搭車留意返同一大堂嘅上車出口。','通常周一至周四从中午开始每半小时一场。出发前请核对最新场次；接驳车请找同一大堂的上车出口。'],
  references:[ref('Shuttle and coach information','穿梭巴士及直通車','穿梭巴士及直通车','https://www.galaxymacau.com/zh-hant/getting-here/')],
  photos:photos('cotai-galaxy',['Galaxy Macau lobby, resort reference photo','澳門銀河大堂場地相','澳门银河大堂场地照片'])
 })],
];
