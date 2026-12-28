/* Curated, source-linked records. Addresses are search locators, not invented GPS points. */
const foodSpots=[
['福岡','福岡市','博多一双 博多駅東本店','博多一双','福岡市博多区博多駅東3-1-6','博多豚骨拉麵','濃厚豚骨湯與細麵；熱門時段預留排隊。','11:00–24:00，售完提前結束','', 'https://www.hakata-issou.com/'],
['熊本','熊本市','黑亭 本店','熊本ラーメン 黒亭 本店','熊本市西区二本木2-1-23','熊本拉麵','蒜香油與濃厚豚骨，適合熊本站前後安排。','11:00–21:00（最後點餐20:30）','','https://kokutei.co.jp/for-international-guests/'],
['熊本','阿蘇','いまきん食堂','いまきん食堂','阿蘇市内牧290','赤牛丼','內牧溫泉附近的赤牛料理；排隊、售完與付款方式須確認。','11:00–15:00','週三','https://www.aso-denku.jp/gourmet_en/imakin-shokudo/'],
['長崎','長崎市','四海樓','四海樓','長崎市松が枝町4-5','長崎強棒麵','港景中華餐廳；可與大浦天主堂、哥拉巴園順遊。','11:30–15:00 日間；晚餐另查','','https://en.at-nagasaki.jp/barrierfree/64150'],
['長崎','長崎市','吉宗 本店','吉宗 本店','長崎市浜町8-9','茶碗蒸、蒸壽司','江戶末期創業的長崎傳統料理；適合市中心老街。','午餐11:00起，晚餐依樓層','週一、週二（假日及旺季例外）','https://yossou.co.jp/zh-tw/'],
['大分','別府','地獄蒸工房 鐵輪','地獄蒸し工房 鉄輪','別府市風呂本5組','地獄蒸','使用溫泉蒸氣烹調食材；食材費與使用費分開。','10:00–19:00','每月第三個週三（國定假日順延）','https://beppu.asia/en/spot/5749'],
['大分','別府','東洋軒','レストラン東洋軒','別府市石垣東7丁目8-22','雞天','別府代表性炸雞天婦羅料理，適合非泡湯時段。','請查官網','','http://www.toyoken-beppu.co.jp/'],
['佐賀','呼子','河太郎 呼子店','河太郎 呼子店','唐津市呼子町呼子1744-17','呼子烏賊','漁港海鮮料理；供應依漁獲及天候，不保證活烏賊。','請查店家','','https://tabelog.com/en/saga/A4102/A410201/41000045/'],
['宮崎','宮崎市','おぐら本店','おぐら本店','宮崎市 橘通東3丁目','南蠻雞','宮崎風格甜醋炸雞與塔塔醬。','請查店家','週二（可能調整）','https://konomachi-note.jp/en/guides/eat-chicken-nanban-miyazaki/'],
['鹿兒島','鹿兒島市','黑豚料理 あぢもり','黒豚料理 あぢもり','鹿児島市千日町13-21','黑豬涮涮鍋','天文館附近黑豬專門料理，也有外帶選擇。','11:30–14:30 / 17:30–21:30','週三、不定休','https://www.kagoshima-kankou.com/guide/50158'],
['鹿兒島','鹿兒島市','天文館むじゃき 本店','天文館むじゃき 本店','鹿児島市千日町5-8','白熊刨冰','水果、煉乳與細緻刨冰，適合購物途中休息。','請查官方觀光頁','','https://www.kagoshima-yokanavi.jp/en/gourmet/10038'],
['福岡','福岡市','極味や 赤坂店','もつ鍋 極味や 赤坂店','福岡市中央区赤坂1-6-22 1F','牛腸鍋','赤坂站附近晚餐選擇；平日與假日起始時間不同。','平日18:00–23:00；假日17:00–23:00','不定休','https://yokanavi.com/spots/268088'],
['佐賀','佐賀市','佐賀牛 季樂本店','佐賀牛レストラン 季楽本店','佐賀市大財3丁目9-16','佐賀牛','佐賀牛專門料理，適合預留較長用餐時間。','11:00–15:00 / 17:00–22:00','每月第二個週三','https://jafoods.saga-ja.jp/business/restaurant/guidance'],
['長崎','佐世保','BigMan 京町本店','佐世保バーガー BigMan 京町本店','佐世保市上京町7-10','佐世保漢堡','佐世保市中心漢堡店，適合商店街順遊。','09:00–20:00，最後點餐19:30','臨時維護另查','https://www.hotpepper.jp/strJ000874803/'],
['山口','下關','春帆樓 下關本店','春帆楼 下関本店','下関市阿弥陀寺町4-2','河豚料理','赤間神宮旁老字號料理店，正式用餐提前確認預訂。','請查官方及訂位','','https://www.shunpanro.com/location/shimonoseki/access.html']
];
const bathInfo={
'黑川溫泉':['溫泉街・旅館','山谷露天風呂；官方成人入湯手形 ¥1,500，可選三處（可將一處換為指定飲食／土產）。各旅館時段與刺青規定另查。','https://kurokawaonsen.or.jp/tegata/'],
'竹瓦溫泉':['公共浴場・砂湯','歷史公共浴場；普通浴成人 ¥300，6:30–22:30；砂湯8:00–22:30（最後受理21:30）。每月第三週三公休，假日順延。','https://www.city.beppu.oita.jp/sisetu/shieionsen/detail4.html'],
'鐵輪溫泉':['溫泉街・地熱','蒸氣街景、公共浴場與地獄蒸；地獄觀賞池不能入浴。','https://www.japan.travel/en/spot/716/'],
'明礬溫泉':['溫泉區・泥湯','硫磺氣味、湯之花文化，泥湯及貸切浴池依設施。','https://www.japan.travel/en/spot/716/'],
'砂樂砂蒸會館':['砂蒸','海岸砂蒸體驗與一般浴場，年末年始及黃金週等特別期間費用不同，請查當日費用及受理。','https://www.ibusuki-saraku.jp/index.html'],
'由布院溫泉':['溫泉街・旅館','可選日歸、露天或貸切風呂；各設施接受外客的時段不同。','https://www.japan.travel/tw/destinations/kyushu/oita/'],
'別府海濱砂湯':['砂蒸・營運需核對','該景點營運狀態可能變動，請查別府市觀光最新公告，不直接保證可入場。','https://www.japan.travel/en/spot/716/'],
'嬉野溫泉':['溫泉街・日歸','湯豆腐與溫泉文化；日歸浴池、私人湯屋篩選時請核對預約。','https://www.japan.travel/tw/destinations/kyushu/saga/'],
'武雄溫泉樓門':['公共浴場・歷史','樓門與歷史外觀；元湯成人 ¥500，6:30–23:45（最後受理23:00）；官方標明不接受刺青。貸切浴池另查。','https://www.takeo-kk.net/spa/001331.php'],
'霧島溫泉鄉':['溫泉鄉・山區','火山地熱與山景；各旅館日歸規定、山路及火山警戒須核對。','https://www.japan.travel/tw/destinations/kyushu/kagoshima/'],
'小濱溫泉':['溫泉街・足湯','海邊高溫湯源與足湯；浴池與蒸煮設施依公告。','https://www.japan.travel/tw/destinations/kyushu/nagasaki/'],
'長湯溫泉':['溫泉街・碳酸泉','碳酸泉特色；露天或公共浴池依現場規範。','https://www.japan.travel/tw/destinations/kyushu/oita/']
};
// usual recurring windows, not year-specific confirmed dates. month array, start and end day optional (usual only).
const festivalEvents=[
['福岡','福岡市','博多咚打鼓節',[5],3,4,'市區舞蹈與遊行','櫛田神社','https://www.japan.travel/en/my/experiencing-traditional-events-matsuri/great-repeating-travelers-kyushu-3-impressive-festivals-kyushu/'],
['福岡','福岡市','博多祇園山笠',[7],1,15,'山笠展示及祭典；交通管制須留意','櫛田神社','https://www.japan.travel/tw/spot/269/'],
['福岡','福岡市','筥崎宮放生會',[9],12,18,'參道攤販與祭典','櫛田神社','https://www.japan.travel/tw/destinations/kyushu/fukuoka/'],
['熊本','山鹿','山鹿燈籠祭',[8],15,16,'燈籠舞與夜間活動','山鹿溫泉・八千代座','https://www.japan.travel/en/spot/458/'],
['熊本','阿蘇','阿蘇火祭季',[3],0,0,'各地火祭、草原祭事；每年安排有異','阿蘇神社','https://www.japan.travel/tw/destinations/kyushu/kumamoto/'],
['大分','別府','別府八湯溫泉祭',[4],0,0,'溫泉文化、活動日期各異','竹瓦溫泉','https://www.japan.travel/en/spot/716/'],
['大分','日田','日田祇園祭',[7],0,0,'山鉾與古街祭典','豆田町','https://www.japan.travel/tw/destinations/kyushu/oita/'],
['佐賀','唐津','唐津宮日祭',[11],2,4,'大型曳山花車','唐津城','https://www.japan.travel/tw/spot/326/'],
['佐賀','佐賀市','佐賀國際熱氣球節',[10,11],0,0,'秋季熱氣球競賽，受風雨影響','嘉瀨川河川敷','https://www.japan.travel/en/spot/334/'],
['佐賀','有田','有田陶器市',[4,5],0,0,'黃金週前後陶器市集','有田陶山神社','https://www.japan.travel/tw/destinations/kyushu/saga/'],
['長崎','長崎市','長崎宮日祭',[10],7,9,'諏訪神社及市區祭典','諏訪神社','https://www.japan.travel/en/spot/343/'],
['長崎','長崎市','長崎燈會',[1,2,3],0,0,'農曆新年附近，年份不同則日期不同','新地中華街','https://www.japan.travel/tw/destinations/kyushu/nagasaki/'],
['宮崎','高千穗','高千穗夜神樂季',[11,12,1,2],0,0,'聚落傳統神樂；各村落日期有異','高千穗神社','https://www.japan.travel/en/spot/504/'],
['鹿兒島','鹿兒島市','鹿兒島小原祭',[11],0,0,'市區大型舞蹈祭典','天文館','https://www.japan.travel/tw/destinations/kyushu/kagoshima/'],
['山口','下關','下關海峽祭',[5],0,0,'黃金週前後的歷史文化活動','赤間神宮','https://www.japan.travel/tw/destinations/chugoku/yamaguchi/'],
['全區','各地','賞櫻季',[3,4],0,0,'花況、海拔及天氣依當年公告','','https://www.japan.travel/tw/'],
['全區','各地','紅葉季',[10,11,12],0,0,'山區與城市時節不同；查即時花況','','https://www.japan.travel/tw/'],
['全區','山區','冬季雪景與結冰',[12,1,2],0,0,'非保證降雪；留意交通與步道封閉','','https://www.jma.go.jp/bosai/']
];
