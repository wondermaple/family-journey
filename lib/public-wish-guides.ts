// Only editorial venue information belongs here. Never copy saved family notes,
// contact information, reservations, preferences, or dates from the trip record.
type Guide = readonly [RegExp, string, string, string?];
const guides: Guide[] = [
  [/^Genting · .*Loong Kee/i, 'Gohtong Jaya Chinese restaurant for shared dishes. Try river prawn noodles and crispy pork; ask for one round table for a large group.', '半山梧桐再也中菜，適合叫餸分享。可試河蝦麵同炸肉；人多可先問有冇一張大圓枱。'],
  [/^Genting · .*Dragon.i/i, 'SkyAvenue Chinese sit-down option for Peking duck, dumplings and noodles. Ask about booking a larger table.', 'SkyAvenue 中菜，片皮鴨、小籠包同麵食都方便分享；大枱可先問能否預留。'],
  [/^Genting · .*Jom Makan/i, 'SkyAvenue ground-floor food court. Good fallback for different tastes or a quick meal; adjacent tables may be easier than one big table.', 'SkyAvenue 地下美食廣場，有多種選擇，趕時間或口味唔同都方便；大班人可能要分鄰近幾枱。'],
  [/^Genting · .*Grandmama/i, 'Malaysian comfort food with rice, noodles and shareable dishes. A convenient indoor meal around SkyAvenue.', 'SkyAvenue 馬來西亞家常菜，飯、麵同小菜選擇多，留喺商場食飯方便。'],
  [/^Genting · .*Beauty in The Pot/i, 'Hotpot for a slower shared meal. Ask about a single group table and keep young children away from the hot broth.', '火鍋適合慢慢食。人多可先問一張大枱；有幼童就留意熱湯同爐頭。'],
  [/^Genting · .*Tampopo/i, 'Japanese option for ramen, tonkatsu and rice bowls; useful for children who prefer straightforward mains.', '日式拉麵、炸豬扒同飯類，啱想食簡單主食嘅小朋友。'],
  [/^Genting · .*Steam Era/i, 'First World Plaza seafood option for sharing. Ask for market prices before ordering and check large-table availability.', 'First World Plaza 海鮮餐廳，適合多人分享。點海鮮前可先問時價同大枱。'],
  [/^Genting · .*Chuan Kie/i, 'Gohtong Jaya Chinese dishes for sharing. A practical meal stop on the drive up or down rather than a separate summit outing.', '梧桐再也中菜，可叫餸分享；揸車上落山順路去，比特登由山頂落去方便。'],
  [/^Genting · .*FUHU/i, 'Modern Asian option at Resorts World Genting. Check the menu and ask about seating for children and a larger group.', 'Resorts World Genting 現代亞洲菜。可先睇餐牌，再問大枱同小朋友座位。'],
  [/^Genting · .*Laughing Fish/i, 'British-style fish and chips plus familiar sides. An easy break from sit-down Chinese meals.', '英式炸魚薯條，配菜亦容易揀，想轉下口味就方便。'],
  [/^Genting · .*(LeNu|Canton Paradise)/i, 'Noodles and Cantonese dishes for a quick mall meal; ask whether adjacent tables are available at peak times.', '麵食同廣東菜，喺商場想快快食一餐幾方便；繁忙時間可問有冇相鄰枱。'],
  [/^Penang · .*Ivy/i, 'George Town Nyonya cooking and a good shared meal. Use the newer Jalan Kedah location and ask for a large table.', '喬治市娘惹菜，適合叫幾味分享。留意新址喺 Jalan Kedah；多人可先問大枱。'],
  [/^Penang · .*Maple Palace/i, 'Cantonese banquet-style choice for one longer family meal. Ask about a round table and advance ordering.', '廣東圍餐之選，適合安排一餐慢慢食。可先問大圓枱同有冇菜式要預訂。'],
  [/^Penang · .*Tek Sen/i, 'Popular George Town Chinese restaurant; double-roasted pork is a draw. Go early if keeping a group together matters.', '喬治市人氣中菜，招牌之一係雙烤豬肉。想成班人坐埋，可以早少少去。'],
  [/^Penang · .*Auntie Gaik Lean/i, 'Nyonya special-occasion meal. Check group seating, deposit and cancellation terms before committing.', '娘惹菜，啱想食一餐有特色嘅。多人去之前先問座位、按金同取消規則。'],
  [/^Penang · .*Bali Hai/i, 'Gurney Drive live seafood with shareable portions. Ask about market prices and a single large table.', 'Gurney Drive 生猛海鮮，可以多人分享；落單先問時價同有冇大枱。'],
  [/^Penang · .*Hameediyah/i, 'Nasi kandar and curries. A good casual meal; ask for milder picks and expect to split tables at busy times.', '檳城扁擔飯同咖喱。想食得簡單可揀唔辣款；旺時多人可能要分枱。'],
  [/^Penang · .*Tai Tong/i, 'Traditional George Town dim sum. Aim for breakfast or an early lunch and expect queues at busy times.', '喬治市傳統點心，早餐或早啲食午餐最合適，繁忙時預鬆少少等位時間。'],
  [/^Penang · .*Mews/i, 'Casual café alternative for a lighter meal. Check seating for a big group rather than assuming everyone fits together.', '咖啡室輕食之選。大班人先問座位，唔好預設一定坐得埋。'],
  [/^Penang · .*Spice Market/i, 'Hotel buffet at Shangri-La Rasa Sayang, useful for mixed tastes. Check the buffet session and child rates in advance.', 'Shangri-La Rasa Sayang 酒店自助餐，口味唔同都易揀；出發前查供應時段同小童收費。'],
  [/^Penang · .*Andrew/i, 'Casual Batu Ferringhi option with varied dishes. It is upstairs; check stroller and step-free access if needed.', 'Batu Ferringhi 輕鬆食飯之選，菜式多。餐廳喺樓上，有嬰兒車可以先問上落方唔方便。'],
  [/^Ipoh · .*Pusing/i, 'Chinese seafood for a shared meal. Ginger chicken and river prawns are good starting points; ask about a round table.', '中式海鮮，適合多人叫餸。可以先睇薑雞同大河蝦，再問有冇大圓枱。'],
  [/^Ipoh · .*Foh San/i, 'An early dim sum stop. Go at breakfast rather than relying on late lunch hours; check the current closing day.', '點心適合做早餐，唔好預太晏去先食；出發前睇一睇休息日。'],
  [/^Ipoh · .*Lou Wong/i, 'Bean-sprout chicken with rice or noodles. Look for the current 29–31 Jalan Yau Tet Shin location if old listings show a different number.', '芽菜雞可以配飯或麵。留意現址係 29–31 Jalan Yau Tet Shin，舊網頁可能仲係另一個門牌。'],
  [/^Genting · .*Jungle Gym/i, 'Indoor soft play at SkyAvenue. There is a separate under-4 toddler area with supervision and a bigger play area. Adults and children need socks.', 'SkyAvenue 室內遊樂場，有四歲以下幼童區，要家長陪同，亦有大童區。大人細路都要著襪。', 'https://junglegym.my/playground-rules/'],
  [/^Genting · .*Sky Paradise/i, 'Indoor soft play and arcade at AK Antara Signature Mall; a rainy-day alternative. Check socks and guardian rules before buying.', 'AK Antara Signature Mall 室內遊樂場同遊戲機，落雨可做後備；買飛前查襪同家長陪同規則。', 'https://skyparadise.my/'],
  [/^Genting · .*Skytropolis/i, 'Try a few indoor rides instead of starting with an all-day pass. Copper Express, Royal Carousel and Balloon Race have a minimum height of 80 cm; check companion requirements.', '可以逐樣玩室內機動遊戲，唔使一開始就買全日飛。小火車、Royal Carousel 同 Balloon Race 最低 80 厘米；亦要留意陪同規則。', 'https://www.rwgenting.com/en/theme-parks/skytropolis-indoor-theme-park.html'],
  [/^Genting · .*SkySymphony/i, 'Free indoor light and sound show in the SkyAvenue atrium. Check the schedule on arrival; an easy short stop between activities.', 'SkyAvenue 中庭免費室內燈光音樂表演。到場睇當日場次，兩個活動之間順路停一停就得。'],
  [/^Genting · .*(Cable Car|Awana|Chin Swee)/i, 'Use the Premium Outlets cable car for the Chin Swee stop. Keep the ticket QR to continue the same journey; children under 90 cm ride free under the posted rule.', '搭 Premium Outlets 嗰條纜車先途經清水岩。保留車飛 QR 繼續行程；按官方規則，低過 90 厘米嘅小朋友免費。', 'https://www.rwgenting.com/en/getting-here/cable-car.html'],
  [/^Genting · .*Happy Bee/i, 'A short midhill stop for butterflies and insects. Useful when driving up or down; ages two and under are listed as free.', '半山睇蝴蝶同昆蟲，上落山順路停一停。官網列明兩歲或以下免費。', 'https://www.happybeefarmshopping.com/park-ticket.html'],
  [/^Genting · .*Jurassic Research/i, 'Indoor animatronic dinosaurs. Good for a dinosaur fan; the sounds and large displays may be intense for a toddler.', '室內機械恐龍，鍾意恐龍嘅小朋友會較啱。聲效同大型模型可能會嚇親幼童。', 'https://www.rwgenting.com/en/genting-rewards/programme-partners/sky-avenue/jurassic-research-center.html'],
  [/^Genting · .*SkyWorlds/i, 'Outdoor theme park. Check weather, opening days and height requirements before buying; Blue Sky Carousel and Bigweld’s Zeppelins start at 80 cm.', '戶外主題樂園。買飛之前查天氣、開放日同身高限制；Blue Sky Carousel 同 Bigweld’s Zeppelins 最低 80 厘米。', 'https://www.gentingskyworlds.com/en/travel-information/useful-guides.html'],
  [/^Genting · .*Highland Heroes/i, 'Character photos in the SkyWorlds Hotel lobby; not an outdoor park ride. Check the day’s appearance times.', '喺 SkyWorlds 酒店大堂同公仔影相，唔係戶外樂園機動遊戲。去之前查當日出場時間。', 'https://www.rwgenting.com/en/entertainment/gentings-highland-heroes.html'],
];

// The same venues, with Mandarin wording rather than Cantonese transliteration.
const simplifiedNotes = [
 '梧桐再也的中餐馆，适合点菜分享。推荐河虾面和炸肉；人数较多可先问有没有一张大圆桌。',
 'SkyAvenue 的中餐馆。北京烤鸭、小笼包和面食都方便分享；如需大桌，建议先问能否预留。',
 'SkyAvenue G 层美食广场。赶时间或口味不同时很方便；人多可考虑分坐邻桌。',
 'SkyAvenue 的马来西亚家常菜，饭、面和小菜选择多，适合在商场里用餐。',
 '适合多人一起吃火锅。可先问有没有大桌，带幼童时留意热汤和炉具。',
 '有拉面、日式炸猪排和盖饭，适合想吃简单主食的小朋友。',
 'First World Plaza 的海鲜餐厅，适合点菜分享。点海鲜前先问时价和大桌安排。',
 '梧桐再也的中餐馆，适合点菜分享。开车上下山时顺路，比特意从山顶下来方便。',
 'Resorts World Genting 的现代亚洲菜。可以先看菜单，再问大桌和儿童座位。',
 '英式炸鱼薯条，也有常见配菜，适合换换口味。',
 '面食和粤菜，适合在商场里快速吃一餐。高峰时段可问有没有相邻的桌位。',
 '乔治市的娘惹菜，适合点几道菜分享。留意新址在 Jalan Kedah；多人用餐可先问大桌。',
 '粤式宴席餐厅，适合安排一顿慢慢吃的家庭聚餐。可先问大圆桌和是否需要提前订菜。',
 '乔治市人气中餐馆，双烤猪肉是招牌之一。想坐同一桌，建议早点到。',
 '适合想品尝特色娘惹菜的一餐。多人去之前先问座位、订金和取消规则。',
 'Gurney Drive 的鲜活海鲜，适合多人分享。点菜前先问时价和有没有大桌。',
 '槟城扁担饭和咖喱。不想吃辣可以问有没有温和的口味；高峰时段多人可能需要分桌。',
 '乔治市的传统点心，适合早餐或早一点的午餐；繁忙时段建议预留排队时间。',
 '提供咖啡和简餐。人数较多时建议先问座位，不要默认能坐在一起。',
 'Shangri-La Rasa Sayang 酒店自助餐，适合口味各异的一群人。提前查用餐时段和儿童价格。',
 'Batu Ferringhi 的休闲餐馆，菜式多。餐厅在楼上，带婴儿车可先问是否方便进出。',
 '适合多人分享的中式海鲜。可以先看姜鸡和大河虾，再问有没有大圆桌。',
 '适合早餐吃点心，不建议太晚去。出发前确认休息日和营业时间。',
 '芽菜鸡可配饭或面。现址在 29–31 Jalan Yau Tet Shin，旧页面可能仍显示其他门牌。',
 'SkyAvenue 室内游乐场。设四岁以下幼儿区，需家长陪同，也有大童游乐区。大人和小朋友都要穿袜子。',
 'AK Antara Signature Mall 的室内游乐场和游戏机，下雨天可作为备选。购票前确认袜子和家长陪同规则。',
 '可以按项目尝试室内游乐设施，不必先买全天票。小火车、Royal Carousel 和 Balloon Race 最低身高为 80 厘米，另有陪同要求。',
 'SkyAvenue 中庭的免费室内灯光音乐表演。到场后查看当天场次，适合在两个活动之间顺路看看。',
 '搭乘 Premium Outlets 缆车才能在清水岩下车。保留车票二维码以便继续行程；按官方规则，身高不足 90 厘米的儿童免费。',
 '位于半山，适合上下山时顺路看看蝴蝶和昆虫。官网列明两岁及以下免费。',
 '室内机械恐龙展，适合喜欢恐龙的孩子。音效和大型模型可能会吓到幼儿。',
 '户外主题乐园，购票前先查天气、开放日和身高限制。Blue Sky Carousel 和 Bigweld’s Zeppelins 最低身高为 80 厘米。',
 '在 SkyWorlds 酒店大堂与吉祥物合影，不是户外乐园游乐项目。出发前查看当天出场时间。',
] as const;

export const publicWishGuide = (title: unknown) => {
  if (typeof title !== 'string') return;
  const i=guides.findIndex(([match])=>match.test(title));
  if (i<0) return;
  const [match,english,traditional,url]=guides[i];
  return [match,english,traditional,url,simplifiedNotes[i]] as const;
};
