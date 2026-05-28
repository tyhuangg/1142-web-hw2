// src/store.js
import { create } from 'zustand'

const questionData = [
    {
      id: 1,
      title: "Q1. 上台前一秒麥克風突然完全沒聲音，此時聚光燈已經打在你身上，你會？",
      options:[
        { text: "不慌不忙，給鏡頭一個自信爆棚的 Ending Pose 級微笑，用爆發力十足的清唱開場", type: "V", value: 0 },
        { text: "立刻切換成「純舞蹈模式」，加倍放大舞蹈動作的力道，用精準踩點震撼全場", type: "D", value: 1 },
        { text: "直接把麥克風指向台下觀眾互動，一邊秀出炸裂的即興 Rap 帶動全場尖叫", type: "R", value: 2 },
        { text: "一邊沉著向後台工作人員比出手勢，一邊迅速調整走位，幫隊友掩護爭取時間", type: "L", value: 3 }
      ]
    },
    {
      id: 2,
      title: "Q2. 編舞老師讓你挑選這次新歌的個人 Solo 舞蹈風格，你直覺選哪一種？",
      options:[
        { text: "優美華麗、注重線條流暢感的當代爵士，每一個定格都要像一幅畫", type: "V", value: 0 },
        { text: "難度極高、卡點極致瘋狂的街舞 Hiphop 或 Breaking，就是要挑戰人體極限", type: "D", value: 1 },
        { text: "充滿態度、打破性別刻板印象的 Vogueing 或破格強烈風格，拽到不行", type: "R", value: 2 },
        { text: "刀群舞中最核心、負責變換全隊陣型的主導核心步伐，講求氣勢凝聚", type: "L", value: 3 }
      ]
    },
    {
      id: 3,
      title: "Q3. 經紀公司允許你在主打歌 MV 中加入一個屬於你自己的瘋狂點子，你要加什麼？",
      options:[
        { text: "換上超越凡人理解、極具前衛美學的 Y2K 鐳射未來感高訂服裝", type: "V", value: 0 },
        { text: "在副歌最高潮時，安排一整段一對一、火花四濺的雙人 Dance Break", type: "D", value: 1 },
        { text: "給黑粉一個直球對決的眼神，直接在鏡頭前把虛假的人設劇本給燒了", type: "R", value: 2 },
        { text: "安排一個全團五人站在摩天大樓天台、逆光走向鏡頭的史詩級一鏡到底畫面", type: "L", value: 3 }
      ]
    },
    {
      id: 4,
      title: "Q4. 結束了一整天高強度的魔鬼練習，深夜回到宿舍，你通常是哪種狀態？",
      options:[
        { text: "洗完澡立刻精緻護膚加敷臉，保證明天醒來在機場街拍依舊是完美的零死角狀態", type: "V", value: 0 },
        { text: "不顧身體酸痛，堅持回放今天的練習影片，逐幀檢查自己有沒有在哪個節拍沒對齊", type: "D", value: 1 },
        { text: "戴上耳機開始聽未發表的 Demo，把今天累積的壓力和情緒隨手寫成幾句辛辣的歌詞", type: "R", value: 2 },
        { text: "主動點好全團的外送宵夜，順便找今天看起來心情沮喪的團員聊聊、安撫大家的情緒", type: "L", value: 3 }
      ]
    },
    {
      id: 5,
      title: "Q5. 團體錄製國外知名綜藝節目時，主持人突然臨時加戲，要求進行突發的個人才藝表演，你會？",
      options:[
        { text: "當場來一段秒變換 5 種高冷與甜美表情的「Wink 串燒」，瘋狂狙擊攝影機鏡頭", type: "V", value: 0 },
        { text: "不需要音樂！直接現場來一段高難度的後空翻或地板動作，用純肢體實力燃炸現場", type: "D", value: 1 },
        { text: "用純熟的雙語（或瘋狂的擬聲詞）來一段速度極快的嘴速 Rapping，展現強烈態度", type: "R", value: 2 },
        { text: "得體地接過主持人的梗，一邊幽默自嘲、一邊把表演機會巧妙地做給適合的團員", type: "L", value: 3 }
      ]
    },
    {
      id: 6,
      title: "Q6. 在萬眾矚目的年末頒獎典禮上，當頒獎人唸出你們團體獲得「年度最佳大賞」的那一刻，你的第一個反射動作是？",
      options:[
        { text: "精準控管眼淚！落淚也要保持最優雅的「仙女落淚」角度，確保被大螢幕完美捕捉", type: "V", value: 0 },
        { text: "興奮到模糊！拉著身邊的隊友一起在台上瘋狂蹦跳、轉圈，把頒獎台當作安可舞台慶祝", type: "D", value: 1 },
        { text: "對著鏡頭比出招牌的叛逆手勢，內心 OS：當初看衰我們的酸民們，現在看好了！", type: "R", value: 2 },
        { text: "深吸一口氣保持冷靜，接過麥克風，用顫抖但真摯的聲音代表全隊發表準備好的得獎感言", type: "L", value: 3 }
      ]
    }
];


// 建立 store hook
const usePsyStore = create((set) => ({
    // states and actions
    psyData:{
        score: 0,
        quizData: questionData,
        answers: []
    },
    setScore: (score) => set( (state) => ( { psyData: { ...state.psyData, score: score}} )  ),
    addAnswer: (type) => set( (state) => ( { psyData: { ...state.psyData, answers: [...state.psyData.answers, type]}} ) ),
    resetQuiz: () => set( { psyData: { score: 0, quizData: questionData, answers: [] } } )
}))


export { usePsyStore }



