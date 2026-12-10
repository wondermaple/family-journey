// Public place facts only. Do not use saved itinerary notes, dates or contacts.
type Copy = readonly [english:string, traditional:string, simplified:string];
type Photo = readonly [file:string, author:string, alt:Copy];
type Venue = {
 map?:string; address?:string; website?:string; listing?:string;
 booking?:string; phone?:string; style?:'walk-in'|'ask'|'tickets'|'none'|'fixtures'|'branches';
 photos?:readonly Photo[]; gallery?:string; summary?:Copy; secondMap?:string;
 tip?:Copy;
};
const mall='https://www.rwgenting.com/en/things-to-do/shopping/skyavenue-complex.html';
const sky='SkyAvenue, Resorts World Genting, Genting Highlands, Pahang';
const rw='https://www.rwgenting.com/en/';
const fun='https://book.rwgenting.com/member2/ThemeParkApp/ThemeParkList.aspx';
const shang='https://www.shangri-la.com/restaurants-bars/penang/rasasayangresort/spice-market-cafe/';
const venue=(map:string,address:string,info:Omit<Venue,'map'|'address'>={}):Venue=>({map,address,...info});
const atSky=(name:string,unit:string,info:Omit<Venue,'map'|'address'>={}):Venue=>venue(name+' '+sky,unit+' · '+sky,info);
const venues: Array<readonly [RegExp,Venue]> = [
 [/^Genting · .*Loong Kee/i, venue('Loong Kee Restaurant 35 Jalan Jati 1 Gohtong Jaya Genting Highlands','35 Jalan Jati 1, Gohtong Jaya, Genting Highlands',{phone:'+60361001149'})],
 [/^Genting · .*Dragon.i/i, atSky('Dragon-i Peking Duck Restaurant','Level 1, T2-22 & 23',{listing:mall,phone:'+60361013880'})],
 [/^Genting · .*Jom Makan/i, atSky('Jom Makan SkyAvenue Level G','Level G; not Jom Makan Street Food on Level 4',{website:'https://www.gentingskyworlds.com/content/rw-genting/web/en/things-to-do/dining/jom-makan-skyavenue.html',style:'walk-in',gallery:rw+'press-room/resorts-world-genting-image-gallery/foods---beverages.html'})],
 [/^Genting · .*Grandmama/i, atSky('Grandmama’s','Level 1, T2-06',{listing:mall,phone:'+60361012089'})],
 [/^Genting · .*Beauty in The Pot/i, atSky('Beauty in The Pot','Level 5, T3-25 to T3-30',{website:'https://www.paradisefnb.com.my/beautyinthepot',phone:'+60361011623'})],
 [/^Genting · .*Tampopo/i, atSky('Tampopo Japanese Restaurant','Level 1, T2-20 & 21',{website:'https://www.tampopo.com.sg/contact',phone:'+601112353226'})],
 [/^Genting · .*Steam Era/i, venue('Steam Era Genting Seafood Restaurant First World Plaza Lot FW T2 02','Level 1, T2-02, First World Plaza, Resorts World Genting',{listing:rw+'things-to-do/shopping/first-world-complex.html',phone:'+60125136879'})],
 [/^Genting · .*Chuan Kie/i, venue('Chuan Kie Restaurant 28-30 Jalan Jati 1 Gohtong Jaya Genting Highlands','28–30 Jalan Jati 1, Gohtong Jaya, Genting Highlands',{phone:'+60361001151'})],
 [/^Genting · .*FUHU/i, atSky('FUHU Restaurant','Level G, T1-07',{website:rw+'things-to-do/dining/fuhu.html',style:'ask'})],
 [/^Genting · .*Laughing Fish/i, atSky('The Laughing Fish by Harry Ramsden','Level 4, T2C-22/23A',{website:rw+'things-to-do/dining/harry-ramsden.html',phone:'+60361059232'})],
 [/^Genting · .*(LeNu|Canton Paradise)/i, atSky('LeNu Chef Wai’s Noodle Bar Canton Paradise','T2-03',{website:'https://www.paradisegp.com/locate-us/',phone:'+60361011296'})],
 [/^Penang · .*Ivy/i, venue('Ivy’s Nyonya Cuisine 100 Jalan Kedah George Town Penang','100–104 Jalan Kedah, George Town, Penang',{listing:'https://mypenang.gov.my/view_directory.php?id=N3pOVHRKRU9rNXZZMytIWTVEdzNpdz09',phone:'+60134337878'})],
 [/^Penang · .*Maple Palace/i, venue('Maple Palace Chinese Restaurant 47 Jalan Sultan Ahmad Shah George Town','47 Jalan Sultan Ahmad Shah, George Town, Penang',{website:'https://www.maplepalace.com/restaurant-info/?v=a80c62d327c1',booking:'https://www.maplepalace.com/online-reservation/?v=a80c62d327c1',phone:'+6042279690'})],
 [/^Penang · .*Tek Sen/i, venue('Tek Sen Restaurant 18 Lebuh Carnarvon George Town Penang','18 Lebuh Carnarvon, George Town, Penang',{phone:'+60129815117'})],
 [/^Penang · .*Auntie Gaik Lean/i, venue('Auntie Gaik Lean’s Old School Eatery 1 Bishop Street George Town Penang','1 Lebuh Bishop, George Town, Penang',{listing:'https://guide.michelin.com/my/en/pulau-pinang/my-george-town/restaurant/auntie-gaik-lean-s-old-school-eatery',booking:'https://www.myfunnow.com/en/funbook/3046833410251/branch',phone:'+60174344398',tip:['Check the booking partner’s deposit and cancellation terms before paying.','付款前先睇訂位平台嘅按金同取消條款。','付款前请查看订位平台的订金和取消条款。']})],
 [/^Penang · .*Bali Hai/i, venue('Bali Hai Seafood Market 90 Persiaran Gurney George Town Penang','90 Persiaran Gurney, George Town, Penang',{listing:'https://guide.michelin.com/my/en/pulau-pinang/my-george-town/restaurant/bali-hai-seafood-market',phone:'+6042281272'})],
 [/^Penang · .*Hameediyah/i, venue('Hameediyah Restaurant 164A Lebuh Campbell George Town Penang','164A Lebuh Campbell, George Town, Penang',{phone:'+6042611095',style:'walk-in'})],
 [/^Penang · .*Tai Tong/i, venue('Tai Tong Restaurant 45 Lebuh Cintra George Town Penang','45 Lebuh Cintra, George Town, Penang',{phone:'+60167746625'})],
 [/^Penang · .*Mews/i, venue('Mews Cafe 77 Muntri Street George Town Penang','77 Lebuh Muntri, George Town, Penang',{listing:'https://mypenang.gov.my/food-lifestyle/directory/610/?lg=en',phone:'+6042636125'})],
 [/^Penang · .*Spice Market/i, venue('Spice Market Café Shangri-La Rasa Sayang Batu Ferringhi Penang','Garden Wing, Shangri-La Rasa Sayang, Batu Ferringhi, Penang',{website:shang,phone:'+6048888888'})],
 [/^Penang · .*Andrew/i, venue('Andrew’s Kampung Eden Parade Jalan Sungai Emas Batu Ferringhi','Upstairs, Eden Parade, Jalan Sungai Emas, Batu Ferringhi, Penang',{listing:'https://www.tripadvisor.com.my/Restaurant_Review-g635527-d3830801-Reviews-Andrew_s_Kampung-Batu_Ferringhi_Penang_Island_Penang.html',phone:'+6048811688'})],
 [/^Ipoh · .*Pusing/i, venue('Pusing Public Restaurant 57 Jalan Veerasamy Ipoh','57–65 Jalan Veerasamy (Horley Street), Ipoh',{listing:'https://www.perak.gov.my/images/tab_akses/uniknya_perak/Makan.pdf#page=11',phone:'+6052533428'})],
 [/^Ipoh · .*Foh San/i, venue('Foh San Dim Sum 51 Jalan Leong Sin Nam Ipoh','51 Jalan Leong Sin Nam, Ipoh',{website:'https://www.fohsan.com.my/contact_us.html',style:'walk-in'})],
 [/^Ipoh · .*Lou Wong/i, venue('Lou Wong Bean Sprout Chicken 29-31 Jalan Yau Tet Shin Ipoh','29–31 Jalan Yau Tet Shin, Ipoh (new outlet)',{style:'walk-in'})],
 [/^Genting · .*Jungle Gym/i, atSky('Jungle Gym Indoor Playground','Level 4A, T2C-B17',{website:'https://junglegym.my/playground-rules/',booking:'https://junglegym.my/pricing/',style:'tickets',gallery:'https://junglegym.my/outlet/',tip:['Use the SkyAvenue branch price; ask at the entrance if advance purchase is not offered.','睇 SkyAvenue 分店收費；冇網上預售就喺入口問。','请查看 SkyAvenue 分店价格；如未开放预售，可在入口咨询。']})],
 [/^Genting · .*Sky Paradise/i, venue('Sky Paradise Playground AK Antara Signature Mall Genting Highlands','AK Antara Signature Mall, Genting Highlands',{website:'https://skyparadise.my/',style:'tickets',gallery:'https://skyparadise.my/'})],
 [/^Genting · .*Skytropolis/i, atSky('Skytropolis Indoor Theme Park','First World Plaza / SkyAvenue connection',{website:rw+'theme-parks/skytropolis-indoor-theme-park.html',booking:fun,style:'tickets',photos:[['Skytropolis Indoor Theme Park.jpg','Chongkian',['Skytropolis indoor rides','Skytropolis 室內機動遊戲','Skytropolis 室内游乐设施']]],tip:['Measure children before buying. Single rides can be bought on site; each rider needs a ticket where required.','買飛先度身高，現場可以逐項買；須付費嘅同行者要另購。','购票前先量身高，现场可按项目购票；需要付费的陪同者应另购票。']})],
 [/^Genting · .*SkySymphony/i, atSky('SkySymphony SkyAvenue Atrium','Level 1 atrium',{website:'https://www.gentingskyworlds.com/content/dam/approved/rw-genting/web/footer/20241018_RWG-destination-brochure_V13_Eng_OnlineVersion.pdf#page=5',style:'none',gallery:'https://www.lightinginsomnia.com/kinetic'})],
 [/^Genting · .*(Cable Car|Awana|Chin Swee)/i, venue('Genting Highlands Premium Outlets Cable Car Awana Station','Board at Genting Highlands Premium Outlets / Awana Station',{website:rw+'getting-here/cable-car.html',booking:rw+'getting-here/cable-car.html',style:'tickets',secondMap:'Chin Swee Caves Temple Genting Highlands',photos:[['Awana Skyway.jpg','Chongkian',['Awana cable car','雲頂纜車','云顶缆车']]],tip:['Take the Premium Outlets line. Keep the QR for the Chin Swee stop; the alternate Gohtong Jaya line does not stop there.','要搭 Premium Outlets 線，喺清水岩落車要保留車飛 QR；梧桐再也纜車線唔經。','请乘坐 Premium Outlets 线，在清水岩下车后保留二维码；梧桐再也线不经此站。']})],
 [/^Genting · .*Happy Bee/i, venue('Happy Bee Farm and Butterfly Wonderland Genting Highlands','Gohtong Jaya, Genting Highlands',{website:'https://www.happybeefarmshopping.com/park-ticket.html',booking:'https://www.happybeefarmshopping.com/park-ticket.html',style:'tickets'})],
 [/^Genting · .*Jurassic Research/i, atSky('Jurassic Research Center Ripley’s Adventureland','Level 4A, T2C-B15',{website:rw+'genting-rewards/programme-partners/sky-avenue/jurassic-research-center.html',style:'tickets'})],
 [/^Genting · .*SkyWorlds/i, venue('Genting SkyWorlds Theme Park main entrance Genting Highlands','Genting SkyWorlds Theme Park, Resorts World Genting',{website:'https://www.gentingskyworlds.com/en/travel-information/useful-guides.html',booking:fun,style:'tickets',photos:[['Genting SkyWorlds Theme Park.jpg','Chongkian',['Genting SkyWorlds outdoor park','雲頂戶外樂園','云顶户外乐园']]]})],
 [/^Genting · .*Highland Heroes/i, venue('Genting SkyWorlds Hotel Lobby Resorts World Genting','Genting SkyWorlds Hotel lobby, Resorts World Genting',{website:rw+'entertainment/gentings-highland-heroes.html',style:'none',gallery:rw+'entertainment/gentings-highland-heroes.html'})],
 [/Disneyland/i, venue('Hong Kong Disneyland Resort main entrance Lantau Island','Hong Kong Disneyland Resort, Lantau Island, Hong Kong',{website:'https://www.hongkongdisneyland.com/?located=true',booking:'https://www.hongkongdisneyland.com/offers-discounts/?type=offer-type-tickets',style:'tickets',photos:[['Hong Kong Disneyland Castle in 2024-08.jpg','NNNH',['Castle of Magical Dreams','奇妙夢想城堡','奇妙梦想城堡']]],summary:['Rides, shows and character encounters on Lantau Island. Check height rules and whether a park reservation is required for your ticket.','大嶼山樂園有機動遊戲、表演同卡通角色見面。買飛前睇身高限制，同埋門票需唔需要預約入園。','大屿山乐园有游乐设施、表演和卡通角色见面活动。购票前请查看身高限制及是否需要预约入园。']})],
 [/Nam Kee|^食南[記记]$/i, {map:'Nam Kee Spring Roll Noodle Hong Kong',address:'Hong Kong · Choose a branch',website:'https://www.namkee.hk/',booking:'https://www.namkee.hk/branches-eng',style:'branches',summary:['Casual noodle shop known for spring rolls and rice noodles. Use the branch locator to pick the right address.','香港粉麵店，招牌有春卷同小窩米線。用分店名單揀啱地點，唔預設邊間。','香港粉面店，招牌有春卷和小锅米线。请通过分店列表选择合适地点。']}],
 [/^Watch local football match$/i, {website:'https://www.penangfc.com.my/',booking:'https://www.malaysianfootballleague.com/Content/Post/Watch/6101',style:'fixtures',summary:['Check Penang FC and the league schedule for a local match. The teams, ground and ticket link depend on the fixture selected.','可以先睇檳城 FC 同聯賽賽程。揀咗場波先會知道對賽、球場同買飛連結。','可以先查看槟城 FC 和联赛赛程。选定比赛后再确认对阵、球场和购票链接。']}],
];
export const publicWishPlace = (title:unknown) => typeof title==='string'?venues.find(([pattern])=>pattern.test(title))?.[1]:undefined;
export const mapsURL = (place:string) => 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place);
export const commonsFile = (file:string) => 'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(' ','_'));
