// 數位科技概論（數概/計概）全單元知識庫與題庫數據
const QUESTIONS_DATA = [
  {
    "id": "quiz_ch3_01",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 1,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "隨機存取記憶體（RAM）區分為動態隨機存取記憶體（DRAM）及靜態隨機存取記憶體 （SRAM）兩種，請問下列哪一項是SRAM優於DRAM的特點？",
    "options": {
      "A": "單位資料的存取速度較快",
      "B": "單位面積所能儲存資料量較小",
      "C": "需要持續充電更新（refresh），才能確保資料完整",
      "D": "每單位資料的儲存成本較低。"
    },
    "answer": "A",
    "explanation": "SRAM單位面積所能儲存資料量較大；SRAM不需保持週期性充電更新，即可保存儲存於其內的資料；",
    "tag": "RAM分類"
  },
  {
    "id": "quiz_ch3_02",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 2,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "傑克將iPhone手機拍攝的照片轉存到電腦中，並列印出來與朋友分享。請問列印設備在電腦 的五大單元中，是歸屬為下列哪一種單元？",
    "options": {
      "A": "控制單元",
      "B": "輸入單元",
      "C": "輸出單元",
      "D": "記憶單元。"
    },
    "answer": "C",
    "explanation": "印表機負責將電腦處理好的成果印出，屬於輸出單元（Output Unit, OU）。",
    "tag": "五大單元"
  },
  {
    "id": "quiz_ch3_03",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 3,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列對於電腦硬體五大單元的敘述何者有誤？",
    "options": {
      "A": "輸入單元：待處理的資料須經由此單元 進入電腦",
      "B": "輸出單元：處理完成之資料由此單元送出",
      "C": "算術邏輯單元：所有的算術運 算均在此單元完成",
      "D": "記憶單元：僅儲存輸入待處理之資料。"
    },
    "answer": "D",
    "explanation": "記憶單元：電腦存放程式與資料的地方。",
    "tag": "五大單元"
  },
  {
    "id": "quiz_ch3_04",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 4,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "電腦基本架構中有數個主要的組成單元（或部門），其中負責存放電腦程式與資料的單元 是：",
    "options": {
      "A": "算術與邏輯單元",
      "B": "輸入單元",
      "C": "記憶單元",
      "D": "控制單元。"
    },
    "answer": "C",
    "explanation": "負責存放電腦程式與資料的單元是記憶單元（Memory Unit, MU）。",
    "tag": "五大單元"
  },
  {
    "id": "quiz_ch3_05",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 5,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "在電腦的組成單元中，下列哪兩個單元合稱為中央處理單元？",
    "options": {
      "A": "輸入單元及控制單元",
      "B": "控制單元及算術∕邏輯單元",
      "C": "輸入單元及輸出單元",
      "D": "算術∕邏輯單元及記憶單元。"
    },
    "answer": "B",
    "explanation": "CPU（中央處理單元）由控制單元（CU）與算術邏輯單元（ALU）組成，內部亦含有暫存器（Register）。",
    "tag": "CPU架構"
  },
  {
    "id": "quiz_ch3_06",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 6,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "請問所謂的I/O指的是",
    "options": {
      "A": "1跟0",
      "B": "物聯網（IoT）",
      "C": "輸入與輸出",
      "D": "整合式辦公室系統（integrated office system）。"
    },
    "answer": "C",
    "explanation": "I/O 為 Input/Output 的縮寫，代表輸入與輸出單元。",
    "tag": "I/O概念"
  },
  {
    "id": "quiz_ch3_07",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 7,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "關於 \"熱插拔\" 的敘述，何者為真？",
    "options": {
      "A": "只能在開機的情況下插拔",
      "B": "只能在關機的情況下插拔",
      "C": "在關機及開機的情況下皆可插拔",
      "D": "只有當主機溫度高於一定溫度時才可插拔。"
    },
    "answer": "C",
    "explanation": "熱插拔（Hot Swapping / Hot Plugging）是指在電腦處於開機通電運作的狀態下，即可直接插拔週邊設備（關機時當然也能插拔）。如 USB 隨身碟支援熱插拔。",
    "tag": "熱插拔"
  },
  {
    "id": "quiz_ch3_08",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 8,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "阿布想要為自己的筆記型電腦擴充2G的RAM，請問他應該將RAM安插在下列哪一種插槽？",
    "options": {
      "A": "記憶體插槽",
      "B": "PCI-E插槽",
      "C": "CPU插槽",
      "D": "M.2插槽。"
    },
    "answer": "A",
    "explanation": "RAM（記憶體模組）必須安裝在主機板上的記憶體插槽（DIMM/SO-DIMM）。PCI-E插槽通常接顯示卡，M.2插槽通常接高速SSD，CPU插槽放微處理器。",
    "tag": "硬體插槽"
  },
  {
    "id": "quiz_ch3_09",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 9,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "微軟公司在台灣成立了亞洲第一座「雲端運算」中心，以整合電腦的運算資源，來提供給國 內各項創新研究計畫使用。一般而言，研究計畫都需要大量的運算，包括計算、比對、配對 等不同的處理，請問電腦中負責這些運算工作的是下列哪一個單元？",
    "options": {
      "A": "CU",
      "B": "MU",
      "C": "ALU",
      "D": "OU。"
    },
    "answer": "C",
    "explanation": "算術∕邏輯單元（ALU）：負責資料的運算與邏輯判斷。",
    "tag": "五大單元"
  },
  {
    "id": "quiz_ch3_10",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 10,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "MIPS為一種衡量電腦CPU之測量指標，其中I代表：",
    "options": {
      "A": "資訊（Information）",
      "B": "指令（Instruction）",
      "C": "輸入（Input）",
      "D": "內部（Internal）。"
    },
    "answer": "B",
    "explanation": "MIPS 是 Million Instructions Per Second 的縮寫，代表每秒鐘能執行百萬個「指令（Instruction）」。",
    "tag": "效能指標"
  },
  {
    "id": "quiz_ch3_11",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 11,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "在「星際迷航記」影集中，船長寇克領導眾船員一同探索宇宙，當遇上危機時，船長便會指 派船員完成各自的工作，並引導船員們脫離險境。請問若以船長扮演的角色來看，可比喻成 電腦的哪一個單元最恰當？",
    "options": {
      "A": "輸入單元",
      "B": "記憶單元",
      "C": "輸出單元",
      "D": "控制單元。"
    },
    "answer": "D",
    "explanation": "船長負責統籌指派各部門船員工作並協調指揮，角色相當於電腦硬體架構中的「控制單元（CU）」。",
    "tag": "五大單元"
  },
  {
    "id": "quiz_ch3_12",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 12,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "志華購買了一台安插8GB記憶體的64位元電腦，下列有關該台電腦的敘述何者正確？",
    "options": {
      "A": "8GB指的是快取記憶體的容量",
      "B": "一般用途暫存器的位元數為8GB",
      "C": "CPU時脈頻率為64位元",
      "D": "64位元指的是一般用途暫存器的位元數。"
    },
    "answer": "D",
    "explanation": "「64位元電腦」指的是 CPU 內部一般用途暫存器（Register）或資料匯流排每次能處理的資料位元數為 64 bits。8GB 代表安裝的主記憶體（RAM）容量。",
    "tag": "電腦規格"
  },
  {
    "id": "quiz_ch3_13",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 13,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "高雄六龜區為了成立社區數位機會中心（digital opportunity center），打算將原社區教室的 電腦全數移轉至該中心。如果你是數位機會中心的電腦管理員，為了要提升這些電腦的執行 效能，下列何者最不可能是你優先考慮要更換的設備或元件？",
    "options": {
      "A": "CPU",
      "B": "主記憶體",
      "C": "顯示卡",
      "D": "鍵盤。"
    },
    "answer": "D",
    "explanation": "提升電腦運算與處理效能應升級 CPU、記憶體、固態硬碟或顯示卡；鍵盤只是輸入設備，更換鍵盤完全無法提升電腦執行效能。",
    "tag": "效能升級"
  },
  {
    "id": "quiz_ch3_14",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 14,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "電腦的基本架構可分為五大單元，其中輸出單元（output unit）的功用為？",
    "options": {
      "A": "接收使用者所輸入的資料",
      "B": "執行程式和處理資料",
      "C": "進行算術運算與邏輯運算",
      "D": "將資料輸出到顯示器或儲存媒體。"
    },
    "answer": "D",
    "explanation": "輸出單元：電腦輸出運算結果的管道。",
    "tag": "五大單元"
  },
  {
    "id": "quiz_ch3_15",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 15,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "聯想推出搭載Intel Core i7-1165G7 2.80GHz CPU的「變形筆電」，這種筆電的螢幕可以360度 翻轉，變身為平板電腦。請根據以上敘述判斷下列何者正確？",
    "options": {
      "A": "Intel為CPU的產品型號",
      "B": "Core i7-1165G7為CPU的製造廠商",
      "C": "CPU的時脈頻率為2.80GHz",
      "D": "石英振盪器每秒振盪2.80億次。"
    },
    "answer": "C",
    "explanation": "Intel 是品牌製造廠商，Core i7-1165G7 是產品型號，2.80GHz 是 CPU 的時脈頻率（Clock Speed），代表石英震盪器每秒振盪 28 億次（1 GHz = 10^9 Hz）。",
    "tag": "CPU規格"
  },
  {
    "id": "quiz_ch3_16",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 16,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "有關固態硬碟（solid state disk, SSD）與傳統機械硬碟（hard disk, HDD）的敘述，下列何者 正確？",
    "options": {
      "A": "HDD中的儲存元件是採用快閃記憶體",
      "B": "SSD採用低噪音馬達驅動讀寫頭並具抗震特點",
      "C": "HDD沒有旋轉及搜尋資料時間，僅須考量資料傳輸時間",
      "D": "SSD在經過長時間及多次使用致使內部儲存資料零散，仍可不須進行磁碟重組。"
    },
    "answer": "D",
    "explanation": "SSD（固態硬碟）使用快閃記憶體晶片，沒有機械讀寫頭與馬達，且由主控晶片平均抹寫（Wear Leveling），資料零散不會像機械硬碟那樣造成尋道延遲，因此「不須也不建議」進行磁碟重組（重組反而會消耗寫入壽命）。",
    "tag": "儲存裝置"
  },
  {
    "id": "quiz_ch3_17",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 17,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "為了減少對主記憶體的存取次 數，以提昇 電腦整體執行速度，個人 電腦的快取記憶體 （cache memory）通常以下列何者為材質？",
    "options": {
      "A": "DRAM",
      "B": "EPROM",
      "C": "ROM",
      "D": "SRAM。"
    },
    "answer": "D",
    "explanation": "個人電腦的快取記憶體（Cache Memory, L1/L2/L3）為了追求極致讀寫速度，皆採用 SRAM（靜態隨機存取記憶體）製作。",
    "tag": "快取記憶體"
  },
  {
    "id": "quiz_ch3_18",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 18,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "加、減、乘、除是程式中常需進行的算術運算，請問在電腦中負責這些運算處理的是哪一個 單元？",
    "options": {
      "A": "算術邏輯單元",
      "B": "控制單元",
      "C": "輸出單元",
      "D": "輸入單元。"
    },
    "answer": "A",
    "explanation": "加、減、乘、除為算術運算，負責執行這些運算的是算術邏輯單元（ALU）。",
    "tag": "五大單元"
  },
  {
    "id": "quiz_ch3_19",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 19,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "民眾只要持悠遊卡在台鐵剪票口刷卡，就可以進入月台搭車，且可隨時在全家超商等處利用 儲值設備進行悠遊卡的加值。請問悠遊卡最可能是利用下列哪一種元件來儲存資料？",
    "options": {
      "A": "DRAM",
      "B": "EEPROM",
      "C": "PROM",
      "D": "HDD。"
    },
    "answer": "B",
    "explanation": "悠遊卡票卡需要非揮發性（斷電不遺失）、可重複讀寫且可電氣抹除的晶片，故採用 EEPROM（電子可抹除可唯讀記憶體）。",
    "tag": "記憶體種類"
  },
  {
    "id": "quiz_ch3_20",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 20,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "大雄在光華數位新天地買了一部桌上型電腦，此機配備了如選項中的四種記憶或儲存裝置， 請問它們中何者之存取速度最快？",
    "options": {
      "A": "快取記憶體（cache）",
      "B": "輔助記憶體－固態硬碟 （SSD）",
      "C": "主記憶體（DRAM）",
      "D": "輔助記憶體－硬碟（HDD）。"
    },
    "answer": "A",
    "explanation": "存取速度排行：暫存器（Register）＞快取記憶體（Cache, SRAM）＞主記憶體（RAM, DRAM）＞固態硬碟（SSD）＞傳統硬碟（HDD）。故 Cache 最快。",
    "tag": "記憶體階層"
  },
  {
    "id": "quiz_ch3_21",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 21,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "MacBook Air採用固態硬碟大幅降低機身的厚度，機身最薄處僅0.3公分，請問該筆電採用的 固態硬碟與傳統硬碟，差異為何？",
    "options": {
      "A": "固態硬碟的體積較大",
      "B": "傳統硬碟的耐震度較佳",
      "C": "固態硬碟是使用快閃記憶體來作為儲存元件",
      "D": "傳統硬碟的儲存容量通常較小。"
    },
    "answer": "C",
    "explanation": "固態硬碟（SSD）與傳統機械硬碟（HDD）最大差異在於 SSD 使用「快閃記憶體晶片（Flash Memory）」儲存，體積小、重量輕、耐震抗摔、無噪音。",
    "tag": "儲存裝置"
  },
  {
    "id": "quiz_ch3_22",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 22,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "三星公司推出的某款Android智慧型手機，宣稱採用AMOLED技術，可使螢幕色彩更加鮮 豔，請問此款手機的螢幕最可能是採用下列哪一種材質所製成的？",
    "options": {
      "A": "陰極射線管",
      "B": "液晶",
      "C": "有機發光二極體",
      "D": "電漿。"
    },
    "answer": "C",
    "explanation": "AMOLED 代表主動矩陣有機發光二極體（Active-Matrix Organic Light-Emitting Diode），核心材質為有機發光二極體（OLED），具有自發光、高對比度、色彩飽滿特點。",
    "tag": "顯示螢幕"
  },
  {
    "id": "quiz_ch3_23",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 23,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "玫芳想要自己挑選一台印表機，如果她對列印品質的要求特別高，請問當她在購買時，應特 別考量下列哪一項印表機的規格？",
    "options": {
      "A": "解析度",
      "B": "外殼顏色",
      "C": "尺寸大小",
      "D": "重量。"
    },
    "answer": "A",
    "explanation": "印表機的列印品質決定於「解析度（Resolution）」，通常以 dpi（Dots Per Inch，每英吋點數）為單位；列印速度則看 ppm（Pages Per Minute）。",
    "tag": "印表機規格"
  },
  {
    "id": "quiz_ch3_24",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 24,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "裕書的筆記型電腦內建有Type C、HDMI、line out等連接埠，下列為他使用些連接埠的操 作，請問何者不正確？",
    "options": {
      "A": "利用line out連接埠來上網",
      "B": "利用Type C連接埠來為手機充電",
      "C": "利用Type C連接埠將手機中的資料傳送至電腦",
      "D": "利用HDMI連接埠將手機畫面傳送至電視播放。"
    },
    "answer": "A",
    "explanation": "Line-out 是音源輸出孔（連接喇叭或耳機），不能用來連網！連網應使用 RJ-45 網路埠或 Wi-Fi。",
    "tag": "連接介面"
  },
  {
    "id": "quiz_ch3_25",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "隨堂測驗卷 (第3回)",
    "q_num": 25,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "史記：「秦始皇三十四年，丞相李斯上言儒生是古非今，反對批評朝政、法令，因此建議除 了秦記、醫藥、卜筮、種樹等書外，一律燒毀」。請問，如果在秦朝即擁有現代的資訊科 技，則可利用下列哪一種設備，將書籍內容數位化，以便備份起來？",
    "options": {
      "A": "印表機",
      "B": "QLED液晶螢幕",
      "C": "滑鼠",
      "D": "掃描器。"
    },
    "answer": "D",
    "explanation": "要將實體紙本書籍數位化，需要使用「掃描器（Scanner）」將文字圖案輸入電腦轉換為數位影像。",
    "tag": "輸入設備"
  },
  {
    "id": "quiz_ch4_01",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 1,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列關於雲端資源的組成架構之敘述，何者正確？",
    "options": {
      "A": "單一公司通常難以同時提供IaaS、PaaS、SaaS等多項服務",
      "B": "Amazon、YouTube、Oracle Cloud皆屬於雲端資源組成架構中的SaaS",
      "C": "即使網路斷線也不會影響使用SaaS提供商所提供的應用軟體",
      "D": "若需要大量的儲存空間，可不必自行購置設備，向IaaS提供商租用雲端空間即可。"
    },
    "answer": "D",
    "explanation": "大型的網路公司常會同時提供IaaS、PaaS、SaaS等服務，例如Google公司在全球設有機房（IaaS）、",
    "tag": "雲端運算"
  },
  {
    "id": "quiz_ch4_02",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 2,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列何者不屬於應用軟體？",
    "options": {
      "A": "Firefox瀏覽器",
      "B": "PhotoImpact影像處理軟體",
      "C": "macOS作業系統",
      "D": "Word文書處理軟體。"
    },
    "answer": "C",
    "explanation": "macOS作業系統屬於系統軟體中的作業系統。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_03",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 3,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "「大臺北公車」是專為台北市民所開發的系統，用來線上查詢公車的行進狀況。請問這套系 統是屬於",
    "options": {
      "A": "作業系統",
      "B": "專案開發軟體",
      "C": "套裝軟體",
      "D": "公用程式。"
    },
    "answer": "B",
    "explanation": "「大臺北公車」是專門為了台北市民查詢公車動態而特定委託打造的軟體，屬於「專案開發軟體（客製化軟體）」。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_04",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 4,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "磁碟清理的主要功能是下列何者？",
    "options": {
      "A": "將磁碟還原至原廠設定",
      "B": "將電腦還原到先前運作正常的狀態",
      "C": "檢查磁碟中的磁區是否損毀",
      "D": "清除不需長期保存的檔案。"
    },
    "answer": "D",
    "explanation": "磁碟清理（Disk Cleanup）的主要功能是搜尋並清除系統中暫存檔、垃圾檔案等不需長期保存的檔案，以釋放硬碟空間。",
    "tag": "公用程式"
  },
  {
    "id": "quiz_ch4_05",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 5,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列關於電腦軟體的說明，何者錯誤？",
    "options": {
      "A": "校務行政、銀行存提款等系統應歸屬為系統軟體",
      "B": "扮演使用者與電腦硬體間的溝通橋樑，是作業系統的功能之一",
      "C": "專案開發軟體是為特定對象的需求所設計的軟體",
      "D": "重組並最佳化磁碟機屬於公用程式，可提升電腦讀寫資料的效能。"
    },
    "answer": "A",
    "explanation": "校務行政系統、銀行存提款系統是為了解決特定業務問題而設計的，屬於「應用軟體」中的「專案開發軟體」，並非系統軟體。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_06",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 6,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列哪些軟體是屬於系統軟體？ a.Office文書處理軟體 b.重組並最佳化磁碟機 c.作業系統 d.網路訂票系統",
    "options": {
      "A": "abc",
      "B": "bc",
      "C": "bcd",
      "D": "ad。"
    },
    "answer": "B",
    "explanation": "系統軟體包含作業系統、公用程式（如磁碟重組工具）、語言翻譯程式與驅動程式。故 (b)重組磁碟機 與 (c)作業系統 屬於系統軟體。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_07",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 7,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "OpenOffice、Microsoft Office、PhotoImpact等軟體，歸屬於下列哪一類軟體最恰當？",
    "options": {
      "A": "作業系統",
      "B": "公用程式",
      "C": "專案開發軟體",
      "D": "套裝軟體。"
    },
    "answer": "D",
    "explanation": "OpenOffice、Microsoft Office、PhotoImpact 等由廠商開發包裝好、提供給大眾普遍購買使用的軟體，稱為「套裝軟體（Off-the-shelf software）」。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_08",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 8,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列何者屬於應用軟體？",
    "options": {
      "A": "作業系統（Operating System）",
      "B": "語言編譯程式（Programming Language Translators）",
      "C": "公用服務程式（System Utilities）",
      "D": "文書處理軟體。"
    },
    "answer": "D",
    "explanation": "文書處理軟體（如 Word）是解決使用者文字排版需求的軟體，屬於應用軟體。作業系統、編譯程式、公用程式皆屬系統軟體。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_09",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 9,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列有關軟體的敘述，何者錯誤？",
    "options": {
      "A": "平板電腦iPad使用的iOS作業系統，屬於應用軟體",
      "B": "財政部提供的報稅軟體，屬於應用軟體",
      "C": "驅動程式是為了使作業系統能辨識及管理硬體設備，屬於系統軟體",
      "D": "Office 2019內含Word、PowerPoint及Excel軟體，屬於套裝軟體。"
    },
    "answer": "A",
    "explanation": "平板電腦iPad使用的iOS作業系統，屬於系統軟體。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_10",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 10,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列有關軟體的敘述，何者錯誤？",
    "options": {
      "A": "重組並最佳化磁碟機可提昇磁碟的運作效率，屬於專案開發軟體",
      "B": "Google文件可用來編輯文件、試算處理等，屬於應用軟體",
      "C": "Windows 11可作為使用者與電腦硬體間的溝通橋樑，屬於系統軟體",
      "D": "修復磁碟機屬於系統軟體。"
    },
    "answer": "A",
    "explanation": "磁碟重組工具可提昇磁碟的運作效率，屬於公用程式。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_11",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 11,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "Linux作業系統屬於下列哪一類軟體？",
    "options": {
      "A": "系統軟體",
      "B": "應用軟體",
      "C": "文書處理軟體",
      "D": "資料庫軟體。"
    },
    "answer": "A",
    "explanation": "Linux 是開源的「作業系統」，屬於「系統軟體」。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_12",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 12,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "Windows 11家用版允許單一使用者在同一時間內，處理多項操作，請問該作業系統屬於下列 何種類型？",
    "options": {
      "A": "單人單工",
      "B": "多人多工",
      "C": "單人多工",
      "D": "多人單工。"
    },
    "answer": "C",
    "explanation": "Windows 11 家用版提供單一使用者登入使用，但在背景可同時執行多個軟體工作（聽音樂、開網頁、打報告），故屬於「單人多工（Single-user, Multi-tasking）」作業系統。",
    "tag": "OS類型"
  },
  {
    "id": "quiz_ch4_13",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 13,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "網際網路上的網站伺服器，通常必須在同一時間內執行多項工作，以便處理多位瀏覽者瀏覽 網頁的需求。請問網站伺服器適合使用下列哪一種類型的作業系統？",
    "options": {
      "A": "單人單工作業系 統",
      "B": "多人多工作業系統",
      "C": "單人多工作業系統",
      "D": "多人單工作業系統。"
    },
    "answer": "B",
    "explanation": "網路伺服器必須同時讓多位連線使用者存取，且同時處理多項任務，因此必須採用「多人多工（Multi-user, Multi-tasking）」作業系統（如 Linux, UNIX, Windows Server）。",
    "tag": "OS類型"
  },
  {
    "id": "quiz_ch4_14",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 14,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "「開放格式」是公開文件檔案的格式及版權，以結合眾人的力量來維護與推廣這種格式。請 問下列何者的概念最接近開放格式？",
    "options": {
      "A": "開放原始碼",
      "B": "智慧財產權",
      "C": "綠色軟體",
      "D": "創用CC。"
    },
    "answer": "A",
    "explanation": "「開放格式（Open Format）」是指規格公開、無專利限制、大家都能自由實作的文件格式，其理念最接近「開放原始碼（Open Source）」。",
    "tag": "軟體授權"
  },
  {
    "id": "quiz_ch4_15",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 15,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列3種電腦網路，請依據其規模（涵蓋的範圍）由大到小排列順序 a.區域網路 b.網際網路 c.廣域網路",
    "options": {
      "A": "abc",
      "B": "bca",
      "C": "acb",
      "D": "cab。"
    },
    "answer": "B",
    "explanation": "依涵蓋規模由大到小：網際網路（Internet）＞廣域網路（WAN）＞都會網路（MAN）＞區域網路（LAN）＞個人網路（PAN）。故順序為 b > c > a。",
    "tag": "網路範圍"
  },
  {
    "id": "quiz_ch4_16",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 16,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "小明受命規劃公司內部的網路連線，假設公司的範圍涵蓋同一棟大樓，請問此種網路是屬於 下列哪一種？",
    "options": {
      "A": "區域網路",
      "B": "廣域網路",
      "C": "網際網路",
      "D": "衛星網路。"
    },
    "answer": "A",
    "explanation": "範圍涵蓋在同一棟大樓或辦公室內的網路，屬於「區域網路（Local Area Network, LAN）」。",
    "tag": "網路範圍"
  },
  {
    "id": "quiz_ch4_17",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 17,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "「WAN」是下列哪一種網路的英文簡稱？",
    "options": {
      "A": "廣域網路",
      "B": "整體服務數位網路",
      "C": "區域網路",
      "D": "加值型網路。"
    },
    "answer": "A",
    "explanation": "WAN 是 Wide Area Network 的縮寫，代表「廣域網路」（跨城市、跨國境）。",
    "tag": "網路範圍"
  },
  {
    "id": "quiz_ch4_18",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 18,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "LAN是哪一種網路的簡稱？",
    "options": {
      "A": "廣域網路",
      "B": "網際網路",
      "C": "區域網路",
      "D": "全球資訊網。"
    },
    "answer": "C",
    "explanation": "LAN 是 Local Area Network 的縮寫，代表「區域網路」。",
    "tag": "網路範圍"
  },
  {
    "id": "quiz_ch4_19",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 19,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列哪一種網路所涵蓋的範圍最小？",
    "options": {
      "A": "LAN",
      "B": "MAN",
      "C": "WAN",
      "D": "Internet。"
    },
    "answer": "A",
    "explanation": "LAN（區域網路，幾公尺~數百公尺）＜MAN（都會網路，城市範圍）＜WAN（廣域網路，跨國跨洲）＜Internet（全球互聯）。故 LAN 範圍最小。",
    "tag": "網路範圍"
  },
  {
    "id": "quiz_ch4_20",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 20,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列何者不屬於應用軟體？",
    "options": {
      "A": "磁碟清理工具",
      "B": "電腦遊戲",
      "C": "薪資系統",
      "D": "資料庫管理系統。"
    },
    "answer": "A",
    "explanation": "磁碟清理工具是維護電腦硬碟的公用程式，屬於「系統軟體」，不屬於應用軟體。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_21",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 21,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "請問適合用來進行文書處理的軟體「Word」是屬於下列哪一類軟體？",
    "options": {
      "A": "系統軟體",
      "B": "應用軟體",
      "C": "工具程式",
      "D": "作業系統。"
    },
    "answer": "B",
    "explanation": "Word 是用來處理公文、打報告的文書處理工具，屬於「應用軟體」中的「套裝軟體」。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_22",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 22,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列有關作業系統的敘述，何者不正確？",
    "options": {
      "A": "MS-DOS為單人單工作業系統",
      "B": "Windows為單人多工作業系統",
      "C": "Android為多人單工作業系統",
      "D": "Linux為多人多工作業系統。"
    },
    "answer": "C",
    "explanation": "Android 是智慧型手機作業系統，屬於「單人多工」系統（同一時間由一個持有者操作，但背景可執行多個App），不是多人單工。",
    "tag": "OS類型"
  },
  {
    "id": "quiz_ch4_23",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 23,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "遊戲橘子（Gamania）公司所代理的天堂、新楓之谷等線上遊戲，是屬於下列哪一種類型的 電腦軟體？",
    "options": {
      "A": "系統軟體",
      "B": "應用軟體",
      "C": "工具軟體",
      "D": "辦公室應用軟體。"
    },
    "answer": "B",
    "explanation": "線上遊戲是休閒娛樂軟體，屬於「應用軟體」。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_24",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 24,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "日本知名的迴轉壽司連鎖店－「藏壽司」，引進了一套全自動管理監視系統，餐廳的運作從 座位掌控、顧客點餐、送餐、結帳等程序，都是利用該套系統進行控管。請問該套專為「藏 壽司」所開發的軟體歸屬為下列哪一類軟體最恰當？",
    "options": {
      "A": "公用軟體",
      "B": "專案開發軟體",
      "C": "套裝軟體",
      "D": "系統軟體。"
    },
    "answer": "B",
    "explanation": "專門為「藏壽司」餐廳單一企業開發設計的監視與營運管理系統，屬於「專案開發軟體（客製化軟體）」。",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch4_25",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "隨堂測驗卷 (第4回)",
    "q_num": 25,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列敘述何者正確？",
    "options": {
      "A": "編譯器（Compiler）可編譯應用程式，故屬於應用軟體",
      "B": "會計系統輔助會計作業，屬於應用軟體",
      "C": "作業系統不能編譯程式，所以不是系統軟體",
      "D": "作業系統（Operation System）可以編譯程式，所以屬於系統軟體。"
    },
    "answer": "B",
    "explanation": "編譯器（Compiler）屬於系統軟體；作業系統是系統軟體；",
    "tag": "軟體分類"
  },
  {
    "id": "quiz_ch5_01",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 1,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "根據一般作業系統的概念，一個程序（process）可能的狀態包含了建立（new）、執行 （running）、就緒（ready）、結束（terminated），以及下列哪一項狀態？",
    "options": {
      "A": "忙碌（busy）",
      "B": "恢復（resumed）",
      "C": "排程（scheduling）",
      "D": "等待（waiting）。"
    },
    "answer": "D",
    "explanation": "作業系統中行程（Process）的五大狀態為：建立（New）、就緒（Ready）、執行（Running）、等待/阻塞（Waiting/Blocked）、結束（Terminated）。",
    "tag": "行程管理"
  },
  {
    "id": "quiz_ch5_02",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 2,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "人工智慧（Artificial Intelligence, AI）主要研究如何讓電腦模仿人類的思考模式，使電腦具 有學習、記憶、推理與處理問題的能力。關於涵蓋面的描述，下列哪一項正確？",
    "options": {
      "A": "人工智慧 > 機器學習 > 深度學習",
      "B": "機器學習 > 人工智慧 > 深度學習",
      "C": "深度學習 > 機器學習 > 人工智慧",
      "D": "人工智慧 > 深度學習 > 機器學習。"
    },
    "answer": "A",
    "explanation": "人工智慧涵蓋關係由大到小：人工智慧（AI）＞機器學習（Machine Learning）＞深度學習（Deep Learning）。深度學習是機器學習的分支，機器學習是AI的分支。",
    "tag": "AI層次"
  },
  {
    "id": "quiz_ch5_03",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 3,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "請問下列哪一項電腦狀況，無法透過工作管理員視窗來檢視？",
    "options": {
      "A": "處理程序",
      "B": "效能",
      "C": "應用程式歷程紀錄",
      "D": "瀏覽器瀏覽紀錄。"
    },
    "answer": "D",
    "explanation": "Windows 工作管理員可以檢視：處理程序（CPU/記憶體/硬碟使用量）、效能即時圖表、應用程式歷程記錄、開機啟動項目、使用者；但「無法」檢視瀏覽器的網頁瀏覽歷史紀錄（那是瀏覽器內部的隱私紀錄）。",
    "tag": "工作管理員"
  },
  {
    "id": "quiz_ch5_04",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 4,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "在作業系統中，管理每項工作的處理順序，稱之為？",
    "options": {
      "A": "程序管理",
      "B": "通訊管理",
      "C": "檔案管理",
      "D": "輸出∕輸入管理。"
    },
    "answer": "A",
    "explanation": "在作業系統中，安排多項工作被 CPU 處理的先後順序與調配，稱為「程序管理（Process/Job Scheduling Management）」。",
    "tag": "OS管理"
  },
  {
    "id": "quiz_ch5_05",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 5,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列為常見的系統平台： a.個人電腦 b.Instagram c.校務行政平台 請問其規模大小應如何排列？",
    "options": {
      "A": "a > b > c",
      "B": "b > c > a",
      "C": "b > a > c",
      "D": "c > b > a。"
    },
    "answer": "B",
    "explanation": "全球社交網路 Instagram 服務數十億用戶（超大型）＞校務行政平台服務全校師生（中型）＞個人電腦僅供個人使用（小型）。故規模排列為 b > c > a。",
    "tag": "系統平台規模"
  },
  {
    "id": "quiz_ch5_06",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 6,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "丹鳳使用印表機列印文件時，發現文件會依據她送出列印的先後依序列印，請問這是為作業 系統具有下列哪一項管理功能？",
    "options": {
      "A": "檔案管理",
      "B": "記憶體管理",
      "C": "輸出∕輸入管理",
      "D": "通訊管理。"
    },
    "answer": "C",
    "explanation": "多份列印文件排入佇列（Spooling/Buffer）並依序送至印表機列印，屬於作業系統的「輸出∕輸入管理（I/O Management）」。",
    "tag": "OS管理"
  },
  {
    "id": "quiz_ch5_07",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 7,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "不同的輔助儲存設備（如硬碟），其機械電子特性及存取方法等皆有所不同，請問作業系統 是包含了下列何種功能，讓使用者不須因為儲存設備的不同，而採用不同的方式來存取資料 呢？",
    "options": {
      "A": "記憶體管理系統",
      "B": "輸出入系統",
      "C": "自動偵測系統",
      "D": "檔案管理系統。"
    },
    "answer": "D",
    "explanation": "「檔案管理系統（File System）」將底層硬碟、隨身碟等不同儲存設備的物理特性抽象化，以統一的目錄與檔案結構提供使用者存取，讓使用者無須操心磁軌與磁區細節。",
    "tag": "OS管理"
  },
  {
    "id": "quiz_ch5_08",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 8,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列何者是系統平台中十分重要的一個項目，它除了作為使用者介面之外，也負責協調軟 體、硬體的運作？",
    "options": {
      "A": "雲端資源",
      "B": "作業系統",
      "C": "顯示卡",
      "D": "防毒軟體。"
    },
    "answer": "B",
    "explanation": "作業系統（OS）是系統平台最核心的靈魂，負責協調硬體與應用軟體，並提供圖形或命令列介面與使用者互動。",
    "tag": "系統平台核心"
  },
  {
    "id": "quiz_ch5_09",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 9,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "管理「使用者帳號」、「密碼」與「使用權限」等功能，是多工作業系統的哪一項功能？",
    "options": {
      "A": "輸入管理",
      "B": "效能監督",
      "C": "系統保護",
      "D": "記憶體管理。"
    },
    "answer": "C",
    "explanation": "控管使用者帳號、登入密碼與資料夾存取權限（如讀取、寫入、執行），屬於作業系統的「系統保護與安全性（System Protection & Security）」功能。",
    "tag": "OS管理"
  },
  {
    "id": "quiz_ch5_10",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 10,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "圖片辨識系統通常是先蒐集大量的圖片資料，並利用下列哪一項技術，訓練系統學會辨識圖 片中的特定物體或人臉身分？",
    "options": {
      "A": "人工智慧",
      "B": "擴增實境",
      "C": "虛擬實境",
      "D": "平行處理。"
    },
    "answer": "A",
    "explanation": "透過收集海量影像資料，訓練機器學習模型（特別是卷積神經網絡 CNN 深度學習）以識別圖像物件，屬於「人工智慧（AI）」的電腦視覺領域。",
    "tag": "AI技術"
  },
  {
    "id": "quiz_ch5_11",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 11,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列何者是常見的聊天機器人？",
    "options": {
      "A": "Midjourney",
      "B": "EMIEW3",
      "C": "DALL．E 2",
      "D": "ChatGPT。"
    },
    "answer": "D",
    "explanation": "ChatGPT 是由 OpenAI 開發的對話式語言模型（聊天機器人）。Midjourney 與 DALL-E 2 是文字生成圖片工具。",
    "tag": "生成式AI"
  },
  {
    "id": "quiz_ch5_12",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 12,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列有關系統平台運作流程3步驟的敘述，何者錯誤？",
    "options": {
      "A": "輸入是透過傳輸媒介，將資料輸入至系統中",
      "B": "處理是系統利用平台處理器來處理資料",
      "C": "輸出是透過傳輸媒介，將資料輸出至顯示器、儲存設備、雲端空間或系統平台的其他成員",
      "D": "輸入、處理、輸出的步驟都是在單一平台內完成。"
    },
    "answer": "D",
    "explanation": "輸入、處理、輸出三個步驟不一定侷限在單一平台內！例如 Google Maps 查路況，手機輸入、雲端伺服器運算處理、衛星基地台傳輸回傳，是由多個平台分散協同合作完成的。故(D)錯誤。",
    "tag": "平台運作"
  },
  {
    "id": "quiz_ch5_13",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "隨堂測驗卷 (第5回)",
    "q_num": 13,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "在Windows作業系統中，可以同時按Ctrl鍵加Alt鍵加下列哪一個鍵開啟工作管理員？",
    "options": {
      "A": "Enter",
      "B": "Delete",
      "C": "Backspace",
      "D": "Tab。"
    },
    "answer": "B",
    "explanation": "Windows 中可按 Ctrl + Alt + Delete 叫出安全選項畫面開啟工作管理員，或是直接按快捷鍵 Ctrl + Shift + Esc 直接開啟工作管理員。",
    "tag": "快捷鍵"
  },
  {
    "id": "ex_ch3_01",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 基本題)",
    "q_num": 1,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "請問電腦的五大單元，除了IU、OU之外，還包含哪些？",
    "options": {
      "A": "CU、ALU、MU",
      "B": "CPU、ALU、MU",
      "C": "CPU、MU、CU",
      "D": "ALU、CU、CPU。"
    },
    "answer": "A",
    "explanation": "電腦硬體五大單元包括：控制單元（CU）、算術邏輯單元（ALU）、記憶單元（MU）、輸入單元（IU）、輸出單元（OU）。其中 CU+ALU=CPU。",
    "tag": "五大單元"
  },
  {
    "id": "ex_ch3_02",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 基本題)",
    "q_num": 2,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "USB是電腦、手機、相機等3C產品普遍使用的連接埠，有關USB的敘 述，下列何者錯誤？",
    "options": {
      "A": "USB 3.0、USB4的插頭皆為Type-C規格",
      "B": "隨身碟上標示有 圖示，表示該隨身碟是使用USB與電腦連接",
      "C": "可作為週邊設備充電使用的連接埠",
      "D": "支援熱插拔。"
    },
    "answer": "A",
    "explanation": "USB 3.0的插頭為Type-A規格、USB4的插頭為Type-C規格。",
    "tag": "連接介面"
  },
  {
    "id": "ex_ch3_03",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 基本題)",
    "q_num": 3,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "CPU的組成不包含下列何者？",
    "options": {
      "A": "快取記憶體",
      "B": "輔助記憶體",
      "C": "控制單元",
      "D": "暫存器。"
    },
    "answer": "B",
    "explanation": "CPU 內部包含控制單元（CU）、算術邏輯單元（ALU）、暫存器（Register）以及內部快取記憶體（L1/L2 Cache）。輔助記憶體（如 HDD, SSD）是外部儲存裝置，不在 CPU 內部。",
    "tag": "CPU架構"
  },
  {
    "id": "ex_ch3_04",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 基本題)",
    "q_num": 4,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列有關暫存器的敘述，何者不正確？",
    "options": {
      "A": "累加器用來存放運算的結果",
      "B": "位址暫存器用來存放指令或資料的位址",
      "C": "指令暫存器用來存放下一個要執行的指令位址",
      "D": "旗標暫存器用來存放CPU運算後的各種狀態。"
    },
    "answer": "C",
    "explanation": "指令暫存器用來暫存正在執行中的指令。",
    "tag": "暫存器"
  },
  {
    "id": "ex_ch3_05",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 基本題)",
    "q_num": 5,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "個人電腦購買傳單上所標示的記憶體規格，通常是指下列哪一種記憶 體？",
    "options": {
      "A": "ROM",
      "B": "DRAM",
      "C": "SRAM",
      "D": "EEPROM。"
    },
    "answer": "B",
    "explanation": "電腦規格上標示的 RAM（例如 8GB、16GB RAM）指的是 DRAM（動態隨機存取記憶體，如 DDR4/DDR5）。",
    "tag": "主記憶體"
  },
  {
    "id": "ex_ch3_06",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 基本題)",
    "q_num": 6,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "我們比較RAM、cache、磁碟機（Hard Disk）等記憶體或儲存設備的存 取速度，由快至慢依序排列，正確的選項是：",
    "options": {
      "A": "RAM＞cache＞磁碟機",
      "B": "磁碟機＞RAM＞cache",
      "C": "cache＞RAM＞磁碟機",
      "D": "cache＞磁碟機＞RAM。"
    },
    "answer": "C",
    "explanation": "記憶體存取速度排序：快取記憶體 Cache（SRAM，奈秒級）＞主記憶體 RAM（DRAM，數十奈秒）＞磁碟機 Hard Disk（毫秒級）。故 cache ＞ RAM ＞ 磁碟機。",
    "tag": "存取速度"
  },
  {
    "id": "ex_ch3_07",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 基本題)",
    "q_num": 7,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列各項記憶體中，讀寫速度比ROM快的有幾項？ a. DRAM b. L2 cache c. HDD d. L3 cache e. Blu-ray Disc",
    "options": {
      "A": "4項",
      "B": "3項",
      "C": "2項",
      "D": "1項。 2]]] 9 數位科技概論（上）習作本"
    },
    "answer": "B",
    "explanation": "讀寫速度由快至慢：L2 cache＞L3 cache＞DRAM＞ROM＞HDD＞Blu-ray Disc。",
    "tag": "存取速度"
  },
  {
    "id": "ex_ch3_08",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 基本題)",
    "q_num": 8,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "請問固態硬碟與傳統硬碟差異為何？",
    "options": {
      "A": "固態硬碟的體積較大",
      "B": "傳統硬碟的耐震度較佳",
      "C": "固態硬碟是使用快閃記憶體來作為儲存元件",
      "D": "傳統硬碟的儲存容量通常較小。"
    },
    "answer": "C",
    "explanation": "SSD（固態硬碟）使用快閃記憶體晶片儲存，HDD（傳統硬碟）使用馬達驅動磁盤旋轉與讀寫頭。SSD 抗震、靜音、讀寫快。",
    "tag": "儲存裝置"
  },
  {
    "id": "ex_ch3_09",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 情境素養題)",
    "q_num": 9,
    "is_advanced": true,
    "is_scenario": true,
    "stem": "惠萍負責校刊社團的採購，由於校刊社團經常需要列印大量的文稿， 社團指導老師要求她購買一部列印速度較快的印表機來列印。惠萍連 上購物網站後，她應該依據下列哪一個單位來判斷印表機列印的速 度，以找到符合需求的印表機？",
    "options": {
      "A": "dpi",
      "B": "bps",
      "C": "pixel",
      "D": "ppm。"
    },
    "answer": "D",
    "explanation": "dpi：每英吋可列印的點數；bps：每秒可傳輸的位元數；pixel：像素；",
    "tag": "印表機規格"
  },
  {
    "id": "ex_ch3_10",
    "chapter": 3,
    "chapter_title": "第 3 章 系統平台的組成架構－硬體",
    "source": "習作本 (第3回 情境素養題)",
    "q_num": 10,
    "is_advanced": false,
    "is_scenario": true,
    "stem": "宜琳課業表現與操行表現良好，父親同意資助她買新手機，以茲獎 勵。宜琳喜歡最新款的iPhone手機，她連上Apple官方網站得知這是一 款極窄邊框的全屏手機，尺寸為6.7吋，請問這代表手機的何處為6.7 吋？",
    "options": {
      "A": "甲",
      "B": "乙",
      "C": "丙",
      "D": "丁。"
    },
    "answer": "B",
    "explanation": "螢幕尺寸 6.7 吋指的是螢幕面板的「對角線長度」（以英吋計算，1吋=2.54公分），圖中乙為對角線。",
    "tag": "螢幕規格"
  },
  {
    "id": "ex_ch4_01",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 基本題)",
    "q_num": 1,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "Garena傳說對決、英雄聯盟：激鬥峽谷等熱門的手機遊戲，是屬於下列 哪一種類型的軟體？",
    "options": {
      "A": "系統軟體",
      "B": "應用軟體",
      "C": "工具軟體",
      "D": "辦公室應用軟體。"
    },
    "answer": "B",
    "explanation": "手機遊戲（如傳說對決、激鬥峽谷）屬於娛樂性質的「應用軟體」。",
    "tag": "軟體分類"
  },
  {
    "id": "ex_ch4_02",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 基本題)",
    "q_num": 2,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "「Double Driver」是一套免費軟體，可用來備份硬體的驅動程式，以幫 助我們在重灌電腦後快速回復硬體的運作。請問Double Driver歸屬為下 列哪一類軟體最恰當？",
    "options": {
      "A": "公用程式",
      "B": "語言翻譯程式",
      "C": "應用軟體",
      "D": "自由軟體。"
    },
    "answer": "A",
    "explanation": "用來備份驅動程式、輔助電腦系統維護運作的工具軟體，歸類為「公用程式（Utility）」，屬於系統軟體的一種。",
    "tag": "公用程式"
  },
  {
    "id": "ex_ch4_03",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 基本題)",
    "q_num": 3,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列有關軟體的敘述，何者錯誤？",
    "options": {
      "A": "重組並最佳化磁碟機可提升磁碟的讀寫效率，屬於專案開發軟體",
      "B": "Google文件可用來編輯文件、試算處理等，屬於應用軟體",
      "C": "Windows可作為使用者與電腦硬體間的溝通橋樑，屬於系統軟體",
      "D": "語言翻譯程式屬於系統軟體。"
    },
    "answer": "A",
    "explanation": "重組並最佳化磁碟機屬於公用程式。",
    "tag": "軟體分類"
  },
  {
    "id": "ex_ch4_04",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 基本題)",
    "q_num": 4,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列作業系統中，何者不屬於多人多工作業系統？",
    "options": {
      "A": "iOS",
      "B": "UNIX",
      "C": "Linux",
      "D": "Windows Server。"
    },
    "answer": "A",
    "explanation": "iOS 是智慧型手機作業系統，屬於「單人多工」系統；UNIX、Linux、Windows Server 才是能允許多位使用者同時登入作業的「多人多工」系統。",
    "tag": "OS類型"
  },
  {
    "id": "ex_ch4_05",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 基本題)",
    "q_num": 5,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "Samsung公司推出具有2億超高畫素的新款智慧型手機，請問該款手機 最可能是使用下列哪一套作業系統？",
    "options": {
      "A": "Windows",
      "B": "Linux",
      "C": "iOS",
      "D": "Android。"
    },
    "answer": "D",
    "explanation": "Apple公司以外的手機大多採用Android作業系統。",
    "tag": "行動OS"
  },
  {
    "id": "ex_ch4_06",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 基本題)",
    "q_num": 6,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "iOS作業系統僅允許使用者透過其內建的「App Store」下載軟體使用， 不允許安裝其他來源的軟體，這類系統可稱為？",
    "options": {
      "A": "封閉系統",
      "B": "開放系統",
      "C": "開放原始碼",
      "D": "自由軟體。"
    },
    "answer": "A",
    "explanation": "iOS 只允許從 App Store 下載經過官方審核認證的應用軟體，原始碼未公開且封閉控管，這類系統稱為「封閉系統（Closed System）」。",
    "tag": "OS特性"
  },
  {
    "id": "ex_ch4_07",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 基本題)",
    "q_num": 7,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列哪一套作業系統，是由美國貝爾實驗室發展，採用C語言開發，常 應用在大型電腦上？",
    "options": {
      "A": "Linux",
      "B": "UNIX",
      "C": "W indows",
      "D": "macOS。"
    },
    "answer": "B",
    "explanation": "UNIX 是 1969 年在美國貝爾實驗室（Bell Labs）由肯·湯普遜與丹尼斯·里奇等人採用 C 語言重寫開發的多人多工作業系統，廣泛應用於大型伺服器與工作站。",
    "tag": "OS歷史"
  },
  {
    "id": "ex_ch4_08",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 基本題)",
    "q_num": 8,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "我們經常使用LINE通訊軟體與親友傳訊，在組成雲端資源的架構中， LINE是屬於",
    "options": {
      "A": "IaaS",
      "B": "PaaS",
      "C": "BaaS",
      "D": "SaaS。 7]]] 14 數位科技概論（上）習作本"
    },
    "answer": "D",
    "explanation": "LINE是軟體，屬於軟體即服務（Software as a Service, SaaS）。",
    "tag": "雲端服務"
  },
  {
    "id": "ex_ch4_09",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 情境素養題)",
    "q_num": 9,
    "is_advanced": false,
    "is_scenario": true,
    "stem": "語欣在課堂中學到Linux作業系統可以免費下載安裝，但她要下載Linux 時，發現Linux作業系統有許多版本，例如Ubuntu、 RedHat、 Fedora 等。請問Linux有這麼多版本，主要原因為何？",
    "options": {
      "A": "Linux是免費軟體",
      "B": "Linux支援多種語言",
      "C": "Linux開放原始碼",
      "D": "Linux支援多點觸控技術。"
    },
    "answer": "C",
    "explanation": "Linux 是由李納斯·托瓦茲（Linus Torvalds）發表且「開放原始碼（Open Source）」的作業系統，全世界的開發者與社群可以自由修改客製，因此誕生了 Ubuntu、RedHat、Fedora 等眾多發行版本。",
    "tag": "開源系統"
  },
  {
    "id": "ex_ch4_10",
    "chapter": 4,
    "chapter_title": "第 4 章 系統平台的組成架構－軟體與網路",
    "source": "習作本 (第4回 情境素養題)",
    "q_num": 10,
    "is_advanced": false,
    "is_scenario": true,
    "stem": "阿雄喜歡用手機拍照，他將拍攝的照片都備份一份到Google的雲端硬碟 中，長期累積下來已使用了20GB的容量。阿雄想知道他的照片實際是 儲存在何處，請問下列哪一個位置是正確的儲存位置？",
    "options": {
      "A": "存在阿雄的手機中",
      "B": "存在網際網路的路由器中",
      "C": "分散存放在使用Google服務的其他人手機中",
      "D": "存放在Google公司分散在各處的伺服器中。"
    },
    "answer": "D",
    "explanation": "Google 雲端硬碟的檔案是透過網路傳送到 Google 在世界各地設立的大型資料中心伺服器機房進行分散式多副本安全儲存。",
    "tag": "雲端儲存"
  },
  {
    "id": "ex_ch5_01",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 基本題)",
    "q_num": 1,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "在一個大型的系統平台中，何者較不可能做為輸入的設備？",
    "options": {
      "A": "智慧型手機",
      "B": "電腦",
      "C": "CPU",
      "D": "GPS晶片。"
    },
    "answer": "C",
    "explanation": "CPU屬於處理資料的設備。",
    "tag": "系統平台"
  },
  {
    "id": "ex_ch5_02",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 基本題)",
    "q_num": 2,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "系統平台運作的流程中，通常不包含下列何者？",
    "options": {
      "A": "偵錯",
      "B": "輸入",
      "C": "處理",
      "D": "輸出。"
    },
    "answer": "A",
    "explanation": "系統平台標準的基本運作流程為三步驟：「輸入（Input） -> 處理（Processing） -> 輸出（Output）」，不包含「偵錯（Debugging）」。",
    "tag": "平台運作"
  },
  {
    "id": "ex_ch5_03",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 基本題)",
    "q_num": 3,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "系統平台運作過程中，由誰負責安排每項工作的處理順序，並管理程 序的啟動與結束？",
    "options": {
      "A": "應用軟體",
      "B": "作業系統",
      "C": "雲端伺服器",
      "D": "網路硬碟。"
    },
    "answer": "B",
    "explanation": "在系統平台運作時，由「作業系統（Operating System）」負責排定工作先後順序、分配 CPU 資源並管理行程的生命週期。",
    "tag": "OS功能"
  },
  {
    "id": "ex_ch5_04",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 基本題)",
    "q_num": 4,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "在Windows作業系統中，透過按下列哪一組組合鍵，可開啟「工作管理 員」？",
    "options": {
      "A": "Shift + Enter",
      "B": "Ctrl + Alt + Delete",
      "C": "Ctrl + Shift + Delete",
      "D": "Enter + Delete。"
    },
    "answer": "B",
    "explanation": "在 Windows 中開啟工作管理員的黃金快捷組合鍵是 Ctrl + Shift + Esc（或按 Ctrl + Alt + Delete 選擇工作管理員）。",
    "tag": "快捷鍵"
  },
  {
    "id": "ex_ch5_05",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 基本題)",
    "q_num": 5,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "在系統平台中，透過印表機來列印文件，是屬於下列哪一種系統平台 的內部運作？",
    "options": {
      "A": "記憶體管理",
      "B": "工作排程",
      "C": "檔案管理",
      "D": "輸入∕輸出管理。"
    },
    "answer": "D",
    "explanation": "列印文件時，作業系統透過印表機驅動程式與列印佇列進行排存管理，屬於「輸出∕輸入管理（I/O Management）」。",
    "tag": "OS管理"
  },
  {
    "id": "ex_ch5_06",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 基本題)",
    "q_num": 6,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "作業系統會依照不同的資料處理需求，使用不同的排程演算法，請問 下列哪一種排程演算法最可能發生「飢餓」情況，造成低優先順序的 程序被長時間擱置？",
    "options": {
      "A": "後來先服務",
      "B": "最短工作優先",
      "C": "優先排程",
      "D": "先來先服務。"
    },
    "answer": "C",
    "explanation": "SJF（Shortest Job First，最短工作優先）排程中，如果一直有處理時間極短的新工作進來，耗時較長的工作將永遠得不到 CPU 服務，產生「飢餓現象（Starvation）」。",
    "tag": "排程演算法"
  },
  {
    "id": "ex_ch5_07",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 基本題)",
    "q_num": 7,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "一般來說，使用多核心CPU，每個核心同時工作，適合用來實現下列何 項技術？",
    "options": {
      "A": "分散處理",
      "B": "平行處理",
      "C": "單工處理",
      "D": "交談式處理。"
    },
    "answer": "B",
    "explanation": "多核心（Multi-core）CPU 在同一瞬間讓多個核心同時執行不同的運算工作，此技術稱為「平行處理（Parallel Processing）」。",
    "tag": "平行處理"
  },
  {
    "id": "ex_ch5_08",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 基本題)",
    "q_num": 8,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "資訊科技不停發展，下列何者較不可能是未來系統平台發展的趨勢？",
    "options": {
      "A": "消耗更多資源",
      "B": "使用更多人工智慧技術",
      "C": "硬體設備的體積愈來愈小",
      "D": "系統從實體移至雲端。 12]]] 19 數位科技概論（上）習作本"
    },
    "answer": "A",
    "explanation": "未來系統平台發展趨勢是走向節能環保（綠色運算 Green Computing）、邊緣運算與輕量化，而非「消耗更多資源」。",
    "tag": "未來趨勢"
  },
  {
    "id": "ex_ch5_09",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 情境素養題)",
    "q_num": 9,
    "is_advanced": true,
    "is_scenario": true,
    "stem": "薇薇使用電腦時，發現電腦運作速度愈來愈慢，她懷疑可能有惡意軟 體在偷偷佔用資源，請問薇薇可以透過Windows作業系統的哪一項功 能，來查看電腦中有哪些程序正在執行？",
    "options": {
      "A": "重組並最佳化磁碟機",
      "B": "磁碟檢查工具",
      "C": "檔案總管",
      "D": "工作管理員。"
    },
    "answer": "D",
    "explanation": "透過「工作管理員」可檢視執行中的程序。",
    "tag": "工作管理員"
  },
  {
    "id": "ex_ch5_10",
    "chapter": 5,
    "chapter_title": "第 5 章 系統平台的運作與未來發展",
    "source": "習作本 (第5回 情境素養題)",
    "q_num": 10,
    "is_advanced": false,
    "is_scenario": true,
    "stem": "大雄在Windows作業系統中，嘗試將檔案屬性設定成「隱藏」，結果就 找不到被隱藏的檔案了！請問要如何操作，才能讓大雄能看到被隱藏的 檔案呢？",
    "options": {
      "A": "在被隱藏的檔案上按右鍵，選『內容』並取消隱藏",
      "B": "按功能表列的『檢視』，即可設定顯示被隱藏的檔案",
      "C": "按功能表列的『檔案』，可開啟「資料夾選項」來顯示被隱藏的檔案",
      "D": "在任一檔案上按右鍵，選『內容』並取消隱藏。"
    },
    "answer": "B",
    "explanation": "若要找回被設定為隱藏的檔案，只要開啟檔案總管，在「檢視」功能表中的「顯示」選項勾選「隱藏的項目」，即可看見被隱藏的檔案。",
    "tag": "檔案管理"
  },
  {
    "id": "ex_ch6_01",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 基本題)",
    "q_num": 1,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列軟體中，何者的主要功能與Word不同？",
    "options": {
      "A": "Writer",
      "B": "Pages",
      "C": "Google文件",
      "D": "Keynote。"
    },
    "answer": "D",
    "explanation": "Word是文書處理軟體；Keynote是簡報軟體。",
    "tag": "辦公軟體"
  },
  {
    "id": "ex_ch6_02",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 基本題)",
    "q_num": 2,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "在行政院主計總處工作的志宏，要統計消費者物價基本分類指數，並 將統計結果製成圖表。請依照以上敘述，判斷志宏最可能使用下列哪 一套軟體來完成工作？",
    "options": {
      "A": "3dsMax",
      "B": "SketchUp",
      "C": "Word",
      "D": "Excel。"
    },
    "answer": "D",
    "explanation": "統計數字資料、計算物價指數並製作折線圖/長條圖，最適合使用「電子試算表軟體（如 Excel / Calc）」。",
    "tag": "辦公軟體"
  },
  {
    "id": "ex_ch6_03",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 基本題)",
    "q_num": 3,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "下列何者適合利用PowerPoint軟體來製作？",
    "options": {
      "A": "成果展簡報",
      "B": "室內設計圖",
      "C": "圖書管理系統",
      "D": "多媒體動畫。"
    },
    "answer": "A",
    "explanation": "PowerPoint 主要用於製作投影片與「成果展簡報」。室內設計圖通常用 CAD/SketchUp，海報用 Illustrator/Photoshop。",
    "tag": "辦公軟體"
  },
  {
    "id": "ex_ch6_04",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 基本題)",
    "q_num": 4,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "請問下列哪一項工作，最可能使用影像處理軟體（如PhotoImpact）來 達成？",
    "options": {
      "A": "為照片中的網紅加入對話",
      "B": "內政部統計各縣市全年總生 育率",
      "C": "剪輯行車紀錄器所拍攝的影片",
      "D": "撰寫一篇有關「攝影創作 與影像編修」的文章。"
    },
    "answer": "A",
    "explanation": "修補照片、美白修圖、去斑去雜質是點陣影像處理軟體（如 PhotoImpact, Photoshop）的核心強項。",
    "tag": "影像處理"
  },
  {
    "id": "ex_ch6_05",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 基本題)",
    "q_num": 5,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "網路上流傳許多合成的照片，例如：搞笑合成照片、假靈異照片等， 請問下列哪一套軟體較適合用來進行上述影像合成的處理？",
    "options": {
      "A": "Audacity",
      "B": "Photoshop",
      "C": "PowerPoint",
      "D": "Excel。"
    },
    "answer": "B",
    "explanation": "合成趣味照片、合成影像特效，最經典強大的專業軟體是 Adobe Photoshop（具備圖層管理、遮色片與合成筆刷）。",
    "tag": "影像處理"
  },
  {
    "id": "ex_ch6_06",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 基本題)",
    "q_num": 6,
    "is_advanced": true,
    "is_scenario": false,
    "stem": "下列各應用軟體之主要功用描述，何者正確？",
    "options": {
      "A": "威力導演為影像處理",
      "B": "Photoshop為預防電腦病毒",
      "C": "Excel為製作電子試算表",
      "D": "Windows Media Player為製作動畫。"
    },
    "answer": "C",
    "explanation": "威力導演為影片編輯軟體；Photoshop為影像處理軟體；",
    "tag": "多媒體軟體"
  },
  {
    "id": "ex_ch6_07",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 基本題)",
    "q_num": 7,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "玩具總動員、冰雪奇緣等立體的動畫電影，適合使用下列哪一種軟體 來製作？",
    "options": {
      "A": "威力導演",
      "B": "GIMP",
      "C": "3ds Max",
      "D": "PotPlayer。"
    },
    "answer": "C",
    "explanation": "製作皮克斯或迪士尼風格的 3D 立體動畫電影，使用的是專業 3D 動畫建模軟體（如 3ds Max, Maya, Blender）。",
    "tag": "3D動畫"
  },
  {
    "id": "ex_ch6_08",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 基本題)",
    "q_num": 8,
    "is_advanced": false,
    "is_scenario": false,
    "stem": "珮珮想要設計一個3D立體模型，並用3D印表機列印出來，請問她適合 使用下列哪一套軟體來設計3D模型？",
    "options": {
      "A": "PhotoImpact",
      "B": "SketchUp",
      "C": "Animate",
      "D": "Keynote。"
    },
    "answer": "B",
    "explanation": "要設計 3D 模型以便供 3D 印表機列印實體模型，適合使用 3D 建模設計軟體 SketchUp 或 Blender、Fusion 360。",
    "tag": "3D建模"
  },
  {
    "id": "ex_ch6_09",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 情境素養題)",
    "q_num": 9,
    "is_advanced": false,
    "is_scenario": true,
    "stem": "網紅阿D經常在YouTube分享自己唱歌的影片，這次他錄下自己的歌聲 後，想為自己的歌聲加入一些特效，請問他適合使用下列哪一種軟體 來「後製」聲音檔案呢？",
    "options": {
      "A": "Audacity",
      "B": "Animate",
      "C": "GOM Player",
      "D": "Impress。 16]]] 23 數位科技概論（上）習作本"
    },
    "answer": "A",
    "explanation": "為錄製的歌聲降噪、加殘響迴音、混音後製，最知名的免費開源音訊編輯軟體是 Audacity。",
    "tag": "音訊處理"
  },
  {
    "id": "ex_ch6_10",
    "chapter": 6,
    "chapter_title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "source": "習作本 (第6回 情境素養題)",
    "q_num": 10,
    "is_advanced": false,
    "is_scenario": true,
    "stem": "三天兩夜的畢業旅行，曉菁拍了許多照片，她想利用「甲」軟體來 編修美化照片，再透過「乙」軟體將合適的照片組合成一段短影音。 請問甲與乙應分別為下列何種軟體？",
    "options": {
      "A": "Audacity、Photoshop",
      "B": "PowerPoint、小畫家3D",
      "C": "Photoshop、會聲會影",
      "D": "Windows Media Player、威力導演。"
    },
    "answer": "C",
    "explanation": "甲（美化編修照片）適合使用 Photoshop，乙（將照片串接成動態短影音）適合使用會聲會影或威力導演。故選(C)。",
    "tag": "多媒體軟體"
  }
];

const NOTES_DATA = {
  "ch3": {
    "title": "第 3 章 系統平台的組成架構－硬體",
    "badge": "硬體核心",
    "desc": "涵蓋電腦五大單元、CPU機器週期、暫存器、SRAM vs DRAM、記憶階層、儲存裝置(SSD/HDD)、I/O連接埠與規格解讀。",
    "sections": [
      {
        "id": "ch3-sec1",
        "title": "一、 電腦五大單元 (馮紐曼架構 Von Neumann Architecture)",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">核心架構</span> 電腦五大單元職責劃分</div>\n  <p>現代電腦均採用馮紐曼架構（內存程式概念），由以下五大單元組成：</p>\n  <div class=\"grid-2\">\n    <div class=\"info-box\">\n      <strong>1. 控制單元 (Control Unit, CU)</strong>\n      <p>相當於電腦的大腦「神經中樞」或船長，負責從記憶體擷取指令、解碼指令，並指揮協調各單元運作。</p>\n    </div>\n    <div class=\"info-box\">\n      <strong>2. 算術邏輯單元 (Arithmetic & Logic Unit, ALU)</strong>\n      <p>負責所有數值算術運算（加、減、乘、除）與邏輯比較判斷（AND、OR、NOT、比大小）。</p>\n    </div>\n    <div class=\"info-box\">\n      <strong>3. 記憶單元 (Memory Unit, MU)</strong>\n      <p>負責儲存輸入待處理的資料、執行中的程式指令，以及運算完成的結果。</p>\n    </div>\n    <div class=\"info-box\">\n      <strong>4. 輸入/輸出單元 (I/O Units, IU & OU)</strong>\n      <p><strong>輸入單元 (IU)：</strong>接受使用者指令與資料（鍵盤、滑鼠、掃描器、麥克風）。<br>\n      <strong>輸出單元 (OU)：</strong>將運算結果輸出呈現（螢幕、印表機、喇叭）。兩者合稱「週邊設備」。</p>\n    </div>\n  </div>\n  <div class=\"tip-box\">\n    <strong>💡 必考公式與口訣：</strong><br>\n    • <strong>CPU (中央處理單元) = CU (控制單元) + ALU (算術邏輯單元) + 內部暫存器 (Register)</strong><br>\n    • 注意：輔助記憶體（如 HDD, SSD）<strong>不是</strong> CPU 的一部分！\n  </div>\n</div>\n"
      },
      {
        "id": "ch3-sec2",
        "title": "二、 CPU 運作與機器週期 (Machine Cycle)",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">指令流程</span> 機器週期的四大步驟</div>\n  <p>CPU 執行每一個基本指令的過程稱為「機器週期（Machine Cycle）」，分為兩個子週期：</p>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>子週期</th><th>步驟</th><th>英文</th><th>負責元件</th><th>具體工作內容</th></tr>\n    </thead>\n    <tbody>\n      <tr><td rowspan=\"2\" class=\"highlight\">指令週期 (I-Time)</td><td>1. 擷取</td><td>Fetch</td><td>CU / 記憶體</td><td>從記憶體中將下一個要執行的指令讀取至 CPU 內的指令暫存器 (IR)。</td></tr>\n      <tr><td>2. 解碼</td><td>Decode</td><td>CU (解碼器)</td><td>CU 解讀指令的操作碼，判斷該執行什麼動作，並準備運算元。</td></tr>\n      <tr><td rowspan=\"2\" class=\"highlight\">執行週期 (E-Time)</td><td>3. 執行</td><td>Execute</td><td>ALU</td><td>由 ALU 或相關線路執行實際的運算或傳輸操作。</td></tr>\n      <tr><td>4. 儲存</td><td>Store / Writeback</td><td>ALU / MU</td><td>將運算結果寫入暫存器 (累加器) 或儲存回主記憶體中。</td></tr>\n    </tbody>\n  </table>\n\n  <h4 class=\"sub-title\">常考重要暫存器 (Registers)</h4>\n  <ul class=\"styled-list\">\n    <li><strong>程式計數器 (Program Counter, PC)：</strong>存放「下一個」要執行指令在記憶體中的位址。</li>\n    <li><strong>指令暫存器 (Instruction Register, IR)：</strong>存放「目前正在執行」的指令本體。</li>\n    <li><strong>累加器 (Accumulator, AC)：</strong>暫存 ALU 算術邏輯運算的中間或最終數值結果。</li>\n    <li><strong>記憶體位址暫存器 (MAR)：</strong>存放 CPU 要讀寫記憶體時的位址。</li>\n    <li><strong>記憶體緩衝/資料暫存器 (MBR / MDR)：</strong>存放要寫入記憶體或從記憶體讀出的資料。</li>\n    <li><strong>旗標暫存器 (Flag Register, FR)：</strong>記錄運算後的狀態（如是否為零、負數、進位、溢位）。</li>\n  </ul>\n\n  <div class=\"tip-box\">\n    <strong>⚠️ 考前陷阱題警報：</strong><br>\n    • 「指令暫存器 IR」存的是正在執行的指令；「程式計數器 PC」才是存下一個指令的記憶體位址！請勿混淆！\n  </div>\n</div>\n"
      },
      {
        "id": "ch3-sec3",
        "title": "三、 記憶體體系 (SRAM vs DRAM vs ROM)",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">超高頻考點</span> SRAM 與 DRAM 終極對照表</div>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>比較項目</th><th>動態隨機存取記憶體 (DRAM)</th><th>靜態隨機存取記憶體 (SRAM)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>內部基本元件</strong></td><td>電容器 (Capacitor) + 電晶體</td><td>正反器 (Flip-Flop，多個電晶體組成)</td></tr>\n      <tr><td><strong>是否需充電 (Refresh)</strong></td><td><span class=\"badge danger\">是 (電容漏電，需週期性充電)</span></td><td><span class=\"badge success\">否 (只要通電就能永久保持資料)</span></td></tr>\n      <tr><td><strong>存取速度</strong></td><td>較慢 (約 30~60 ns)</td><td><span class=\"badge success\">極快 (約 1~5 ns)</span></td></tr>\n      <tr><td><strong>積體密度 / 面積儲存量</strong></td><td>大 (結構簡單，單顆晶片容量大)</td><td>小 (結構複雜，單顆晶片容量小)</td></tr>\n      <tr><td><strong>生產成本 / 售價</strong></td><td>便宜 (低成本，大容量)</td><td>昂貴</td></tr>\n      <tr><td><strong>實際應用定位</strong></td><td><strong>主記憶體 (PC RAM，如 DDR4/DDR5)</strong></td><td><strong>快取記憶體 (L1 / L2 / L3 Cache)</strong></td></tr>\n    </tbody>\n  </table>\n\n  <h4 class=\"sub-title\">唯讀記憶體 (ROM) 家族特性</h4>\n  <ul class=\"styled-list\">\n    <li><strong>ROM (唯讀記憶體)：</strong>非揮發性（斷電後資料不遺失），主要用來存放開機韌體 BIOS / UEFI。</li>\n    <li><strong>Mask ROM：</strong>出廠前由原廠寫入資料，之後無法修改。</li>\n    <li><strong>PROM：</strong>可程式化 ROM，使用者可用專用燒錄器寫入「一次」，寫入後無法抹除。</li>\n    <li><strong>EPROM：</strong>可用「紫外線」照射抹除內容後重複燒錄。</li>\n    <li><strong>EEPROM：</strong>可用「電子訊號 (高電壓)」抹除，如悠遊卡、門禁卡晶片！</li>\n    <li><strong>快閃記憶體 (Flash Memory)：</strong>EEPROM 的改良版，以區塊 (Block) 為單位高速抹除，廣泛應用於 SSD、隨身碟、SD記憶卡！</li>\n  </ul>\n</div>\n"
      },
      {
        "id": "ch3-sec4",
        "title": "四、 記憶階層與儲存設備 (HDD vs SSD)",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">速度與容量金字塔</span> 記憶階層架構 (Memory Hierarchy)</div>\n  <p><strong>速度由快到慢（單位成本由高到低，容量由小到大）：</strong></p>\n  <div class=\"hierarchy-tree\">\n    <div class=\"tier t1\">① 暫存器 (Register) —— 最快 (0.5ns)、容量最小、成本最高</div>\n    <div class=\"tier t2\">② 快取記憶體 (Cache, L1/L2/L3 SRAM) —— 奈秒級 (1~5ns)</div>\n    <div class=\"tier t3\">③ 主記憶體 (Main Memory, DRAM) —— 數十奈秒 (30~60ns)</div>\n    <div class=\"tier t4\">④ 固態硬碟 (SSD NVMe / SATA) —— 微秒級 (50~100μs)</div>\n    <div class=\"tier t5\">⑤ 傳統機械硬碟 (HDD) —— 毫秒級 (5~10ms，機械尋道)</div>\n    <div class=\"tier t6\">⑥ 光碟 (Blu-ray / DVD) / 磁帶 (Tape) —— 最慢、備份用途</div>\n  </div>\n\n  <h4 class=\"sub-title\">固態硬碟 (SSD) 與傳統機械硬碟 (HDD) 比較</h4>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>比較維度</th><th>固態硬碟 (SSD)</th><th>傳統硬碟 (HDD)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>儲存介質</strong></td><td>快閃記憶體 (NAND Flash) 晶片</td><td>磁性碟盤 (Platter) + 機械讀寫頭</td></tr>\n      <tr><td><strong>抗震與耐摔</strong></td><td><span class=\"badge success\">極佳 (無機械活動零件)</span></td><td>差 (碰撞可能造成讀寫頭刮傷磁盤)</td></tr>\n      <tr><td><strong>運作噪音與發熱</strong></td><td>零噪音、低發熱、省電</td><td>有馬達高速旋轉聲與讀寫聲</td></tr>\n      <tr><td><strong>讀寫速度</strong></td><td>極快 (500 MB/s ~ 7000 MB/s)</td><td>慢 (100 ~ 200 MB/s)</td></tr>\n      <tr><td><strong>磁碟重組必要性</strong></td><td><span class=\"badge danger\">嚴禁磁碟重組！(無尋道延遲，重組會損耗抹寫壽命)</span></td><td>需要定期重組 (將分散磁區連續存放減少尋道時間)</td></tr>\n    </tbody>\n  </table>\n</div>\n"
      },
      {
        "id": "ch3-sec5",
        "title": "五、 連接埠、匯流排與規格判讀",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">常考規格</span> 連接埠與週邊硬體識別</div>\n  <div class=\"grid-2\">\n    <div class=\"info-box\">\n      <strong>USB 規範</strong>\n      <p>• <strong>USB 3.0 / 3.1 / 3.2：</strong>傳統主要為藍色 Type-A 接口。<br>\n      • <strong>USB4：</strong>全面統一採用 <strong>Type-C</strong> 規格，支援正反盲插、高達 40Gbps 傳輸與大功率供電 (PD)。<br>\n      • <strong>熱插拔 (Hot-plug)：</strong>在電腦「開機通電」狀態下即可直接插拔週邊設備。</p>\n    </div>\n    <div class=\"info-box\">\n      <strong>影音與擴充介面</strong>\n      <p>• <strong>HDMI / DisplayPort：</strong>高畫質影音傳輸數位介面。<br>\n      • <strong>Line-out：</strong>音源輸出孔（接耳機/喇叭），<strong>不可</strong>用來連網！<br>\n      • <strong>M.2 插槽：</strong>安裝高速 NVMe SSD 或無線網卡。<br>\n      • <strong>PCI-E 插槽：</strong>安裝獨立顯示卡 (GPU) 等高速擴充卡。</p>\n    </div>\n  </div>\n\n  <h4 class=\"sub-title\">印表機與螢幕必考規格指標</h4>\n  <ul class=\"styled-list\">\n    <li><strong>印表機速度單位：</strong><code>ppm</code> (Pages Per Minute，每分鐘列印頁數)。</li>\n    <li><strong>印表機解析度單位：</strong><code>dpi</code> (Dots Per Inch，每英吋列印點數，數值越高越精細)。</li>\n    <li><strong>網路傳輸速度：</strong><code>bps</code> (Bits Per Second，每秒傳輸位元數)。</li>\n    <li><strong>螢幕尺寸：</strong>指螢幕可視區域的「對角線長度」（以英吋 Inch 為單位，1 吋 = 2.54 公分）。</li>\n    <li><strong>螢幕色彩技術：</strong>AMOLED 採用有機發光二極體，具自發光、色彩鮮豔、省電特點。</li>\n  </ul>\n</div>\n"
      }
    ]
  },
  "ch4": {
    "title": "第 4 章 系統平台的組成架構－軟體與網路",
    "badge": "軟體網路",
    "desc": "掌握系統軟體 vs 應用軟體、作業系統分類 (單人/多人/單工/多工)、開源與授權、網路範圍 (LAN/WAN) 與雲端服務三層模型 (IaaS/PaaS/SaaS)。",
    "sections": [
      {
        "id": "ch4-sec1",
        "title": "一、 電腦軟體大分類樹狀結構",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">核心架構</span> 軟體二分法：系統軟體 vs 應用軟體</div>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>大類</th><th>次分類</th><th>代表性例子</th><th>功能定義</th></tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td rowspan=\"4\" class=\"highlight\"><strong>系統軟體<br>(System Software)</strong><br>負責管理硬體、支援系統運作</td>\n        <td><strong>作業系統 (OS)</strong></td>\n        <td>Windows 11, macOS, Linux, UNIX, Android, iOS</td>\n        <td>使用者與硬體之間的溝通橋樑，分配與管理所有軟硬體資源。</td>\n      </tr>\n      <tr>\n        <td><strong>公用程式 (Utilities)</strong></td>\n        <td>磁碟清理、磁碟重組工具、防毒軟體、Double Driver 驅動備份</td>\n        <td>維護、修復與最佳化電腦系統效能與安全。</td>\n      </tr>\n      <tr>\n        <td><strong>語言翻譯程式</strong></td>\n        <td>編譯器 (Compiler), 直譯器 (Interpreter), 組譯器 (Assembler)</td>\n        <td>將人類編寫的高階語言程式碼轉換成電腦能執行的機器語言 (0與1)。</td>\n      </tr>\n      <tr>\n        <td><strong>驅動程式 (Driver)</strong></td>\n        <td>顯示卡驅動、印表機驅動程式</td>\n        <td>讓作業系統能夠辨識、驅動並控制各項外接硬體設備。</td>\n      </tr>\n      <tr>\n        <td rowspan=\"2\" class=\"highlight\"><strong>應用軟體<br>(Application Software)</strong><br>為了解決使用者特定需求而開發</td>\n        <td><strong>套裝軟體 (Commercial Off-The-Shelf)</strong></td>\n        <td>Microsoft Office (Word/Excel), Photoshop, PhotoImpact, 傳說對決遊戲</td>\n        <td>軟體公司為滿足大多數普遍使用者的共通需求所大量開發銷售的軟體。</td>\n      </tr>\n      <tr>\n        <td><strong>專案開發軟體 (Custom / Bespoke)</strong></td>\n        <td>藏壽司全自動管理系統、大臺北公車動態系統、國稅局報稅軟體、學校校務行政系統</td>\n        <td>為特定機關、企業或單位的專屬業務需求量身訂做客製化的軟體。</td>\n      </tr>\n    </tbody>\n  </table>\n</div>\n"
      },
      {
        "id": "ch4-sec2",
        "title": "二、 作業系統分類與常見 OS 家族",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">四大象限</span> 作業系統多工與多人分類</div>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>分類維度</th><th>定義</th><th>代表作業系統</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>單人單工 (Single-user, Single-tasking)</strong></td><td>同一時間僅允許一位使用者登入，且只能執行一項工作任務。</td><td>早期的 <strong>MS-DOS</strong></td></tr>\n      <tr><td><strong>單人多工 (Single-user, Multi-tasking)</strong></td><td>同一時間僅允許一位使用者登入，但背景可同時執行多項應用程式。</td><td><strong>Windows 10/11 家用版、macOS、Android、iOS</strong></td></tr>\n      <tr><td><strong>多人多工 (Multi-user, Multi-tasking)</strong></td><td>允許多位使用者透過網路同時登入，且各自執行多項任務。</td><td><strong>Linux (Ubuntu, RedHat)、UNIX、Windows Server</strong></td></tr>\n    </tbody>\n  </table>\n\n  <h4 class=\"sub-title\">六大主流作業系統特性比較</h4>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>作業系統</th><th>開發維護者</th><th>是否開源 (Open Source)</th><th>適用設備</th><th>核心特色</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Windows</strong></td><td>微軟 (Microsoft)</td><td>否 (商業閉源)</td><td>PC、筆電、平板</td><td>市佔率最高、相容性佳、圖形介面友善</td></tr>\n      <tr><td><strong>macOS</strong></td><td>蘋果 (Apple)</td><td>否 (閉源)</td><td>Mac 電腦、MacBook</td><td>Unix 為核心、注重多媒體影音與介面美感</td></tr>\n      <tr><td><strong>Linux</strong></td><td>Linus Torvalds / 社群</td><td><span class=\"badge success\">是 (自由開源)</span></td><td>伺服器、PC、嵌入式</td><td>衍生發行版極多 (Ubuntu, CentOS)，穩定免費</td></tr>\n      <tr><td><strong>UNIX</strong></td><td>美國貝爾實驗室 (Bell Labs)</td><td>否</td><td>大型主機、工作站</td><td>以 C 語言撰寫，多人多工先驅，極度穩定</td></tr>\n      <tr><td><strong>Android</strong></td><td>Google / 開放手機聯盟</td><td><span class=\"badge success\">是 (開放原始碼)</span></td><td>智慧型手機、平板</td><td>基於 Linux 核心、開源彈性、硬體品牌眾多</td></tr>\n      <tr><td><strong>iOS</strong></td><td>蘋果 (Apple)</td><td><span class=\"badge danger\">否 (封閉系統)</span></td><td>iPhone、iPad (iPadOS)</td><td>僅限自家硬體、僅能在 App Store 官方審核下載</td></tr>\n    </tbody>\n  </table>\n</div>\n"
      },
      {
        "id": "ch4-sec3",
        "title": "三、 電腦網路規模與涵蓋範圍",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">由小到大順序</span> 網路涵蓋地理範圍階層</div>\n  <p><strong>涵蓋範圍規模排序：</strong><br>\n  <code>個人網路 (PAN) &lt; 區域網路 (LAN) &lt; 都會網路 (MAN) &lt; 廣域網路 (WAN) &lt; 網際網路 (Internet)</code></p>\n  <div class=\"grid-2\">\n    <div class=\"info-box\">\n      <strong>1. 個人網路 (PAN, Personal Area Network)</strong>\n      <p>範圍：幾公尺內。以個人隨身裝置為主，如藍牙 (Bluetooth) 連接耳機、智慧手環。</p>\n    </div>\n    <div class=\"info-box\">\n      <strong>2. 區域網路 (LAN, Local Area Network)</strong>\n      <p>範圍：幾十公尺至同一棟大樓、校園、辦公室內部。如學校電腦教室、公司內網、家用 Wi-Fi。</p>\n    </div>\n    <div class=\"info-box\">\n      <strong>3. 都會網路 (MAN, Metropolitan Area Network)</strong>\n      <p>範圍：整個城市或市鎮行政區。如有線電視寬頻網路、城市公用 Wi-Fi。</p>\n    </div>\n    <div class=\"info-box\">\n      <strong>4. 廣域網路 (WAN, Wide Area Network)</strong>\n      <p>範圍：跨縣市、跨國家、跨大洲。利用海底電纜、衛星連接不同城市的區域網路。</p>\n    </div>\n  </div>\n</div>\n"
      },
      {
        "id": "ch4-sec4",
        "title": "四、 雲端運算三層架構模型 (IaaS vs PaaS vs SaaS)",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">經典披薩比喻</span> 雲端服務分工與責任劃分</div>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>雲端層級</th><th>全名</th><th>服務內容</th><th>典型代表實例</th><th>吃披薩比喻 (Pizza as a Service)</th></tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>IaaS</strong></td>\n        <td>基礎架構即服務<br>(Infrastructure as a Service)</td>\n        <td>出租伺服器運算能力、虛擬機、網路頻寬、大容量雲端硬碟儲存空間。使用者需自己裝 OS 與程式。</td>\n        <td>Amazon AWS EC2/S3、Google Cloud Compute Engine、微軟 Azure VM</td>\n        <td><strong>買冷凍披薩回家自己烤：</strong>供應商提供食材，你自己準備烤箱、餐桌與飲料。</td>\n      </tr>\n      <tr>\n        <td><strong>PaaS</strong></td>\n        <td>平台即服務<br>(Platform as a Service)</td>\n        <td>提供軟體開發、測試、部署的現成平台與環境 (含 OS、資料庫、中介軟體)，工程師只需專心寫程式碼。</td>\n        <td>Google App Engine、Oracle Cloud Platform、Heroku、Firebase</td>\n        <td><strong>外送披薩到家裡吃：</strong>店家把熱騰騰披薩做好送來，你只要準備餐桌和餐具即可開動。</td>\n      </tr>\n      <tr>\n        <td><strong>SaaS</strong></td>\n        <td>軟體即服務<br>(Software as a Service)</td>\n        <td>終端應用軟體全部架設在雲端，使用者透過瀏覽器或App直接使用功能，不需維護任何程式。</td>\n        <td>Google Docs、YouTube、LINE、Gmail、Office 365 網頁版、Dropbox</td>\n        <td><strong>直接去披薩餐廳吃：</strong>完全不用動手做，店家包辦全部廚房、座位、服務與收拾。</td>\n      </tr>\n    </tbody>\n  </table>\n  <div class=\"tip-box\">\n    <strong>💡 考前必備知識點：</strong><br>\n    大型雲端巨頭（如 Google、微軟、亞馬遜）具備雄厚實力，往往能夠<strong>同時</strong>提供 IaaS、PaaS 與 SaaS 全部三種層級的服務！\n  </div>\n</div>\n"
      }
    ]
  },
  "ch5": {
    "title": "第 5 章 系統平台的運作與未來發展",
    "badge": "運作與AI",
    "desc": "深入作業系統五大管理職能 (程序/記憶體/檔案/IO/保護)、行程五狀態、排程演算法 (FCFS/SJF/RR)、工作管理員與人工智慧 (AI/ML/DL)。",
    "sections": [
      {
        "id": "ch5-sec1",
        "title": "一、 系統平台基本流程與內部運作",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">運作核心</span> 系統平台三大步驟與跨平台協同</div>\n  <p>任何系統平台的基本運作流程皆為三步驟：<strong>輸入 (Input) ➔ 處理 (Processing) ➔ 輸出 (Output)</strong>。</p>\n  <div class=\"tip-box\">\n    <strong>⚠️ 關鍵考點：</strong>這三個步驟<strong>不一定</strong>在單一裝置內完成！<br>\n    例如以「手機查看 Google 地圖路況」為例：<br>\n    • <strong>輸入：</strong>GPS 衛星定位、基地台傳輸訊號至手機。<br>\n    • <strong>處理：</strong>由遠端 Google 雲端地圖伺服器進行大數據即時路況運算。<br>\n    • <strong>輸出：</strong>將紅黃綠路況路線傳回手機螢幕呈現。這是由多個平台<strong>分工合作</strong>完成的！\n  </div>\n\n  <h4 class=\"sub-title\">作業系統五大管理職責</h4>\n  <ul class=\"styled-list\">\n    <li><strong>程序管理 (Process Management)：</strong>安排多工任務的排程順序，監控程式啟動、執行與結束。</li>\n    <li><strong>記憶體管理 (Memory Management)：</strong>分配 RAM 空間，利用「虛擬記憶體 (Virtual Memory)」解決主記憶體不足問題。</li>\n    <li><strong>檔案管理 (File Management)：</strong>將底層儲存裝置抽象化為目錄樹與檔案，提供統一的讀寫刪除介面。</li>\n    <li><strong>輸出/輸入管理 (I/O Management)：</strong>利用佇列排存 (Spooling) 與緩衝區 (Buffer) 解決周邊設備與 CPU 速度差距。</li>\n    <li><strong>系統保護與安全 (Protection & Security)：</strong>帳號密碼認證、存取權限控制 (ACL)、防止未授權操作與惡意攻擊。</li>\n  </ul>\n</div>\n"
      },
      {
        "id": "ch5-sec2",
        "title": "二、 行程狀態轉換模型 (Process State Transition)",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">經典理論</span> 行程 (Process) 的五種狀態</div>\n  <p>當一個程式被載入記憶體準備執行時，就成為一個「行程 (Process)」。行程在生命週期中有五種狀態：</p>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>狀態名稱</th><th>英文</th><th>詳細說明</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>建立</strong></td><td>New</td><td>程式剛剛被載入，作業系統正在為其配置記憶體與資料結構。</td></tr>\n      <tr><td><strong>就緒</strong></td><td>Ready</td><td>行程已準備好，萬事俱備，正在「等待被分配到 CPU」來執行。</td></tr>\n      <tr><td><strong>執行</strong></td><td>Running</td><td>行程已經取得 CPU，指令正在被處理器實體執行中。</td></tr>\n      <tr><td><strong>等待 / 阻塞</strong></td><td>Waiting / Blocked</td><td>行程因為等待某個事件發生（如等待使用者按鍵輸入、讀取硬碟或印表機 I/O 完成）而主動暫停執行。</td></tr>\n      <tr><td><strong>結束</strong></td><td>Terminated</td><td>行程已完全執行完畢，作業系統回收其佔用的記憶體與資源。</td></tr>\n    </tbody>\n  </table>\n\n  <h4 class=\"sub-title\">常見工作排程演算法 (Scheduling Algorithms)</h4>\n  <ul class=\"styled-list\">\n    <li><strong>先到先服務 (FCFS, First-Come, First-Served)：</strong>先抵達就緒佇列的工作先取得 CPU 服務，公平簡單，但若前面有長工作會拖慢後面。</li>\n    <li><strong>最短工作優先 (SJF, Shortest Job First)：</strong>預估執行時間最短的工作優先執行，平均等待時間最短。<br>\n    <span class=\"badge danger\">⚠️ 致命缺點：可能發生「飢餓現象 (Starvation)」</span>——若一直有短工作插隊，長工作將永遠得不到 CPU 服務！</li>\n    <li><strong>輪轉法 (RR, Round Robin)：</strong>專為分時多工作業系統設計，為每個工作分配固定時間片 (Time Slice)。時間片一到立刻換下一個工作輪流執行。</li>\n  </ul>\n</div>\n"
      },
      {
        "id": "ch5-sec3",
        "title": "三、 Windows 工作管理員實戰解析",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">必考工具</span> 工作管理員 (Task Manager)</div>\n  <p>開啟工作管理員的黃金快捷鍵：<strong>Ctrl + Shift + Esc</strong> (或按 <strong>Ctrl + Alt + Delete</strong> 點選)。</p>\n  <div class=\"grid-2\">\n    <div class=\"info-box success-border\">\n      <strong>✅ 工作管理員能看到 / 做到的事：</strong>\n      <p>• 檢視當前所有「處理程序」的 CPU、記憶體、磁碟、網路使用量百分比。<br>\n      • 查看硬體即時「效能」圖表 (CPU頻率、記憶體負載、GPU使用率)。<br>\n      • 檢視「開機」啟動應用程式並進行停用。<br>\n      • 強制「結束工作」，關閉當機沒反應的惡意或卡死程式。</p>\n    </div>\n    <div class=\"info-box danger-border\">\n      <strong>❌ 工作管理員「絕對看不到」的事 (考題最愛考)：</strong>\n      <p>• <strong>瀏覽器網頁瀏覽紀錄 (Browsing History)</strong> —— 這是瀏覽器應用軟體自己內部的隱私資料，作業系統工作管理員無法調閱！</p>\n    </div>\n  </div>\n</div>\n"
      },
      {
        "id": "ch5-sec4",
        "title": "四、 人工智慧 (AI) 體系與生成式 AI 未來趨勢",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">涵蓋關係</span> 人工智慧 ➔ 機器學習 ➔ 深度學習</div>\n  <p><strong>三者包容階層關係：</strong><br>\n  <code>人工智慧 (AI) ＞ 機器學習 (Machine Learning) ＞ 深度學習 (Deep Learning)</code></p>\n  <div class=\"hierarchy-tree\">\n    <div class=\"tier t1\">① 人工智慧 (AI, 廣義概念)：研究如何讓電腦模擬人類的思考、學習、推理與問題解決能力。</div>\n    <div class=\"tier t3\">② 機器學習 (ML, 核心方法)：讓電腦透過大量數據統計分析，自動找出規律與演算法，不需人類寫死規則。</div>\n    <div class=\"tier t5\">③ 深度學習 (DL, 最前沿技術)：以多層類神經網路 (Neural Networks) 模擬人腦神經突觸，在圖像辨識、語音與生成領域取得巨大突破。</div>\n  </div>\n\n  <h4 class=\"sub-title\">熱門生成式 AI 工具分類</h4>\n  <ul class=\"styled-list\">\n    <li><strong>文字聊天機器人 (Conversational AI)：</strong>ChatGPT (OpenAI)、Claude、Gemini。</li>\n    <li><strong>AI 圖像生成工具 (Text-to-Image)：</strong>Midjourney、DALL-E 2 / 3、Stable Diffusion。</li>\n    <li><strong>未來趨勢：</strong>邊緣運算 (Edge AI，在終端設備離線推論)、綠色節能運算、智慧物聯網 (AIoT)、量子運算。</li>\n  </ul>\n</div>\n"
      }
    ]
  },
  "ch6": {
    "title": "第 6 章 辦公室軟體與影像∕影音軟體",
    "badge": "應用多媒體",
    "desc": "掌握辦公室四大套裝軟體系列對應表、點陣圖 (Bitmap) vs 向量圖 (Vector)、RGB vs CMYK 色彩模式，以及常用影音多媒體軟體分類。",
    "sections": [
      {
        "id": "ch6-sec1",
        "title": "一、 五大辦公室軟體套件跨品牌全能對照表",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">終極對照</span> 辦公室四大功能對照表</div>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>軟體家族</th><th>文書處理 (Word Processing)</th><th>電子試算表 (Spreadsheet)</th><th>簡報設計 (Presentation)</th><th>資料庫管理 (Database)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Microsoft Office</strong></td><td>Word</td><td>Excel</td><td>PowerPoint</td><td>Access</td></tr>\n      <tr><td><strong>LibreOffice (自由開源)</strong></td><td><span class=\"badge success\">Writer</span></td><td><span class=\"badge success\">Calc</span></td><td><span class=\"badge success\">Impress</span></td><td><span class=\"badge success\">Base</span></td></tr>\n      <tr><td><strong>OpenOffice (開源)</strong></td><td>Writer</td><td>Calc</td><td>Impress</td><td>Base</td></tr>\n      <tr><td><strong>Google 雲端文件</strong></td><td>Google 文件 (Docs)</td><td>Google 試算表 (Sheets)</td><td>Google 簡報 (Slides)</td><td>—</td></tr>\n      <tr><td><strong>Apple iWork (Mac/iOS)</strong></td><td>Pages</td><td>Numbers</td><td>Keynote</td><td>—</td></tr>\n    </tbody>\n  </table>\n  <div class=\"tip-box\">\n    <strong>💡 記憶秘訣：</strong><br>\n    LibreOffice / OpenOffice 的四天王必背：<strong>Writer (文) / Calc (算) / Impress (簡) / Base (資)</strong>！\n  </div>\n</div>\n"
      },
      {
        "id": "ch6-sec2",
        "title": "二、 點陣圖 vs 向量圖 & RGB vs CMYK",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">視覺基礎</span> 數位影像兩大類型深度比較</div>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>比較項目</th><th>點陣圖 (Bitmap / Raster Image)</th><th>向量圖 (Vector Graphic)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>組成原理</strong></td><td>由一個個有顏色的像素點 (Pixel) 網格排列組合而成。</td><td>由數學公式定義的點、線條、弧度、曲線與填色組成。</td></tr>\n      <tr><td><strong>放大縮小效果</strong></td><td><span class=\"badge danger\">放大後會產生鋸齒狀與模糊失真 (馬賽克現象)</span></td><td><span class=\"badge success\">無論放大縮小到任何倍率，始終保持絕對清晰平滑不失真</span></td></tr>\n      <tr><td><strong>色彩與層次感</strong></td><td>色彩層次豐富逼真，適合呈現細膩的真實世界照片。</td><td>色彩純度高、色塊分明，適合商標 Logo、字型、卡通圖標。</td></tr>\n      <tr><td><strong>常見副檔名</strong></td><td><code>.jpg</code>, <code>.png</code>, <code>.gif</code>, <code>.bmp</code>, <code>.webp</code></td><td><code>.svg</code>, <code>.ai</code>, <code>.cdr</code>, <code>.eps</code></td></tr>\n      <tr><td><strong>主流代表軟體</strong></td><td>Adobe Photoshop, PhotoImpact, GIMP</td><td>Adobe Illustrator, CorelDRAW, Inkscape</td></tr>\n    </tbody>\n  </table>\n\n  <h4 class=\"sub-title\">色彩模式比較：RGB vs CMYK</h4>\n  <div class=\"grid-2\">\n    <div class=\"info-box\">\n      <strong>RGB 色彩模式 (加法混色)</strong>\n      <p>• <strong>三原色：</strong>紅 (Red)、綠 (Green)、藍 (Blue)。<br>\n      • <strong>原理：</strong>光線疊加，數值越大顏色越亮，三色全部疊加為<strong>白色</strong>。<br>\n      • <strong>應用：</strong>發光顯示設備（手機螢幕、電腦液晶螢幕、電視投影機）。</p>\n    </div>\n    <div class=\"info-box\">\n      <strong>CMYK 色彩模式 (減法混色)</strong>\n      <p>• <strong>四色油墨：</strong>青 (Cyan)、洋紅 (Magenta)、黃 (Yellow)、黑 (blacK)。<br>\n      • <strong>原理：</strong>顏料吸光反射，四色全部混和疊加為<strong>黑色</strong>。<br>\n      • <strong>應用：</strong>紙張實體印刷品（彩色印表機、海報、書籍刊物）。</p>\n    </div>\n  </div>\n</div>\n"
      },
      {
        "id": "ch6-sec3",
        "title": "三、 常見多媒體軟體分類一覽表",
        "content": "\n<div class=\"concept-card\">\n  <div class=\"concept-header\"><span class=\"tag\">應用定位</span> 依用途選對工具軟體</div>\n  <table class=\"data-table\">\n    <thead>\n      <tr><th>功能領域</th><th>代表軟體</th><th>主要用途與特色</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>相片編修與影像處理</strong></td><td>Adobe Photoshop, PhotoImpact, GIMP</td><td>照片修瑕美白、去背、濾鏡調色、合成特效。</td></tr>\n      <tr><td><strong>向量繪圖與標誌設計</strong></td><td>Adobe Illustrator, CorelDRAW</td><td>LOGO 商標設計、海報排版、向量插畫。</td></tr>\n      <tr><td><strong>音訊錄音與後製剪輯</strong></td><td>Audacity, Adobe Audition</td><td>歌聲後製、降噪、剪輯音樂片段作為手機鈴聲。</td></tr>\n      <tr><td><strong>視訊剪輯與電影特效</strong></td><td>Adobe Premiere Pro, 威力導演, 會聲會影, 剪映</td><td>影片剪接、上字幕、短影音合成、視訊特效。</td></tr>\n      <tr><td><strong>2D / 3D 動畫與建模</strong></td><td>3ds Max, Maya, Blender, SketchUp, Adobe Animate</td><td>3D 立體模型製作、3D 列印模型輸出、立體動畫電影。</td></tr>\n      <tr><td><strong>多媒體影音播放器</strong></td><td>PotPlayer, VLC, GOM Player, Windows Media Player</td><td>純粹播放影音檔案，<strong>不具備</strong>專業修圖或建模功能。</td></tr>\n    </tbody>\n  </table>\n</div>\n"
      }
    ]
  }
};

const FLASHCARDS_DATA = [
  {
    "ch": 3,
    "q": "電腦硬體五大單元包含哪些？其中中央處理單元 (CPU) 由哪兩個單元合稱？",
    "a": "五大單元：控制單元 (CU)、算術邏輯單元 (ALU)、記憶單元 (MU)、輸入單元 (IU)、輸出單元 (OU)。\nCPU = CU + ALU（內部亦包含暫存器 Register）。",
    "tag": "五大單元"
  },
  {
    "ch": 3,
    "q": "SRAM 與 DRAM 的三大核心差別是什麼？各自的實際應用為何？",
    "a": "1. 元件：SRAM 為正反器；DRAM 為電容。\n2. 充電：SRAM 不需充電；DRAM 需週期性充電 (Refresh)。\n3. 速度與成本：SRAM 速度極快但成本昂貴；DRAM 成本便宜容量大。\n應用：SRAM 做為「快取 Cache」；DRAM 做為「主記憶體 RAM」。",
    "tag": "RAM分類"
  },
  {
    "ch": 3,
    "q": "CPU 機器週期 (Machine Cycle) 的四大步驟順序為何？",
    "a": "1. 擷取 (Fetch) ➔ 2. 解碼 (Decode) ➔ 3. 執行 (Execute) ➔ 4. 儲存 (Store / Writeback)。\n前兩步為指令週期 (I-Time)，後兩步為執行週期 (E-Time)。",
    "tag": "CPU運作"
  },
  {
    "ch": 3,
    "q": "程式計數器 (PC) 與指令暫存器 (IR) 各存放什麼？",
    "a": "• 程式計數器 (PC)：存放「下一個」即將執行的指令之記憶體位址。\n• 指令暫存器 (IR)：存放「目前正在執行」的指令本體。",
    "tag": "暫存器"
  },
  {
    "ch": 3,
    "q": "儲存設備速度由快到慢排序？(暫存器、SRAM、DRAM、SSD、HDD)",
    "a": "暫存器 (Register) ＞ 快取 (Cache / SRAM) ＞ 主記憶體 (DRAM) ＞ 固態硬碟 (SSD) ＞ 傳統硬碟 (HDD)。",
    "tag": "記憶階層"
  },
  {
    "ch": 3,
    "q": "為什麼固態硬碟 (SSD) 不需要也不建議進行「磁碟重組」？",
    "a": "SSD 是利用快閃記憶體晶片電子定址讀取，沒有機械手臂尋道延遲，資料零散完全不影響讀取速度！進行磁碟重組反而會增加大量不必要的抹寫次數，消耗晶片壽命。",
    "tag": "儲存裝置"
  },
  {
    "ch": 3,
    "q": "什麼是「熱插拔 (Hot-plug)」？舉出一個支援熱插拔的介面。",
    "a": "熱插拔是指設備在「主機開機通電運作中」即可直接安全插入或拔除，不需先將電腦關機。例如 USB 隨身碟、Thunderbolt。",
    "tag": "連接埠"
  },
  {
    "ch": 3,
    "q": "衡量 CPU 效能的指標 MIPS 代表什麼意思？",
    "a": "Million Instructions Per Second，代表 CPU 每秒鐘能執行的百萬指令數量（I 代表 Instruction）。",
    "tag": "效能指標"
  },
  {
    "ch": 3,
    "q": "「64 位元電腦」中的 64 位元代表什麼意思？",
    "a": "代表 CPU 內部的一般用途暫存器 (Register) 寬度或資料匯流排每次能同時處理 64 個位元 (bits) 的資料。",
    "tag": "電腦規格"
  },
  {
    "ch": 3,
    "q": "悠遊卡票卡最可能是利用哪一種記憶體晶片儲存資料？",
    "a": "EEPROM (電子抹除式可程式化唯讀記憶體)，具備非揮發性（斷電資料不遺失）且可透過電子訊號多次抹除寫入。",
    "tag": "記憶體種類"
  },
  {
    "ch": 3,
    "q": "印表機規格中 dpi 與 ppm 各代表什麼？",
    "a": "• dpi (Dots Per Inch)：每英吋列印點數，代表「列印解析度 / 精細度」。\n• ppm (Pages Per Minute)：每分鐘可列印頁數，代表「列印速度」。",
    "tag": "印表機"
  },
  {
    "ch": 3,
    "q": "智慧型手機尺寸標示 6.7 吋，指的是螢幕的哪一部分長度？",
    "a": "螢幕顯示面板的「對角線長度」（1 英吋 = 2.54 公分）。",
    "tag": "螢幕規格"
  },
  {
    "ch": 4,
    "q": "系統軟體與應用軟體的核心差別？各自包含哪些子類？",
    "a": "• 系統軟體：負責管理與支援硬體運作。包含作業系統 (OS)、公用程式 (Utilities)、語言翻譯程式、驅動程式。\n• 應用軟體：為了解決使用者特定工作或娛樂需求而設計。包含套裝軟體與專案開發軟體。",
    "tag": "軟體分類"
  },
  {
    "ch": 4,
    "q": "套裝軟體 vs 專案開發軟體的定義與實例？",
    "a": "• 套裝軟體：為廣大共通需求開發，市面公開銷售。如 MS Office, Photoshop。\n• 專案開發軟體：為特定機關組織量身客製。如藏壽司自動點餐系統、大臺北公車動態系統、國稅局報稅軟體、校務行政系統。",
    "tag": "軟體分類"
  },
  {
    "ch": 4,
    "q": "單人多工 vs 多人多工作業系統差別？各自代表 OS 為何？",
    "a": "• 單人多工：同一時間由一人操作，但可同時執行多個程式。如 Windows 11 家用版、macOS、Android、iOS。\n• 多人多工：允許多人同時連線登入各自執行多項任務。如 Linux、UNIX、Windows Server。",
    "tag": "OS分類"
  },
  {
    "ch": 4,
    "q": "Linux 為什麼會有 Ubuntu、RedHat、Fedora 等眾多版本？",
    "a": "因為 Linux 是「開放原始碼 (Open Source)」軟體，全球開發者皆可自由取得源碼、修改、客製並重新發行。",
    "tag": "開源軟體"
  },
  {
    "ch": 4,
    "q": "電腦網路地理涵蓋範圍由大到小的正確順序？",
    "a": "網際網路 (Internet) ＞ 廣域網路 (WAN) ＞ 都會網路 (MAN) ＞ 區域網路 (LAN) ＞ 個人網路 (PAN)。",
    "tag": "網路範圍"
  },
  {
    "ch": 4,
    "q": "辦公室或校園同一棟大樓內的網路屬於哪一種？",
    "a": "區域網路 (LAN, Local Area Network)。",
    "tag": "網路範圍"
  },
  {
    "ch": 4,
    "q": "雲端服務三層架構 IaaS、PaaS、SaaS 各自代表什麼與實例？",
    "a": "• IaaS (基礎架構即服務)：租用硬體主機與雲端硬碟 (AWS S3/EC2, GCP Compute)。\n• PaaS (平台即服務)：提供開發環境與平台 (Google App Engine, Heroku)。\n• SaaS (軟體即服務)：直接線上使用終端軟體 (Google Docs, LINE, YouTube)。",
    "tag": "雲端運算"
  },
  {
    "ch": 4,
    "q": "大型雲端巨頭（如 Google, 微軟, 亞馬遜）能否同時提供 IaaS、PaaS、SaaS？",
    "a": "能！大型雲端公司皆具備雄厚實力，通常能同時提供機房虛擬機 (IaaS)、開發平台 (PaaS) 與豐富的線上應用軟體 (SaaS)。",
    "tag": "雲端運算"
  },
  {
    "ch": 4,
    "q": "磁碟清理與磁碟重組工具歸屬於哪一類軟體？",
    "a": "屬於「系統軟體」中的「公用程式 (Utility)」。",
    "tag": "軟體分類"
  },
  {
    "ch": 4,
    "q": "編譯器 (Compiler) 屬於系統軟體還是應用軟體？",
    "a": "屬於「系統軟體」中的「語言翻譯程式」。",
    "tag": "軟體分類"
  },
  {
    "ch": 5,
    "q": "系統平台的基本運作流程包含哪三大步驟？是否必須在同一裝置內完成？",
    "a": "輸入 (Input) ➔ 處理 (Processing) ➔ 輸出 (Output)。\n不一定在單一裝置完成！常由多個終端與雲端伺服器跨平台協同完成 (如 Google Maps 查路況)。",
    "tag": "平台流程"
  },
  {
    "ch": 5,
    "q": "作業系統中行程 (Process) 的五種狀態是哪五個？",
    "a": "1. 建立 (New)\n2. 就緒 (Ready)\n3. 執行 (Running)\n4. 等待 / 阻塞 (Waiting / Blocked)\n5. 結束 (Terminated)",
    "tag": "行程狀態"
  },
  {
    "ch": 5,
    "q": "哪一種排程演算法最容易引發「飢餓現象 (Starvation)」？為什麼？",
    "a": "最短工作優先 (SJF, Shortest Job First)。\n因為若一直有執行時間極短的新工作插隊，耗時較長的工作將永遠輪不到 CPU 執行。",
    "tag": "排程演算法"
  },
  {
    "ch": 5,
    "q": "多工作業系統中的「輪轉法 (Round Robin)」如何運作？",
    "a": "系統為就緒佇列中的每個工作分配一個固定的「時間片 (Time Slice)」，各工作輪流使用 CPU，時間一到就被強制換下一位，兼顧公平與即時性。",
    "tag": "排程演算法"
  },
  {
    "ch": 5,
    "q": "Windows 工作管理員快捷鍵為何？不能用來查看什麼？",
    "a": "快捷鍵：Ctrl + Shift + Esc 或 Ctrl + Alt + Delete。\n能查看處理程序、效能、開機啟動等；「無法」檢視瀏覽器的網頁瀏覽歷史紀錄！",
    "tag": "工作管理員"
  },
  {
    "ch": 5,
    "q": "多份列印文件依送出先後依序排隊列印，是作業系統哪項管理功能？",
    "a": "輸出∕輸入管理 (I/O Management) 的排存佇列 (Spooling) 機制。",
    "tag": "OS管理"
  },
  {
    "ch": 5,
    "q": "人工智慧 (AI)、機器學習 (ML)、深度學習 (DL) 的涵蓋關係？",
    "a": "人工智慧 (AI) ＞ 機器學習 (ML) ＞ 深度學習 (DL)。深度學習是機器學習的分支，機器學習是人工智慧的核心分支。",
    "tag": "AI架構"
  },
  {
    "ch": 5,
    "q": "ChatGPT 與 Midjourney 各屬於哪一種生成式 AI 應用？",
    "a": "• ChatGPT：文字對話聊天機器人 (Conversational NLP)。\n• Midjourney：文字生成圖片工具 (Text-to-Image)。",
    "tag": "AI應用"
  },
  {
    "ch": 6,
    "q": "LibreOffice 的四套核心辦公軟體名稱與對應功能？",
    "a": "• Writer：文書處理軟體 (對應 Word)\n• Calc：電子試算表軟體 (對應 Excel)\n• Impress：簡報設計軟體 (對應 PowerPoint)\n• Base：資料庫管理軟體 (對應 Access)",
    "tag": "辦公軟體"
  },
  {
    "ch": 6,
    "q": "點陣圖 (Bitmap) 與向量圖 (Vector) 的本質差異與放大特點？",
    "a": "• 點陣圖：由像素點 (Pixel) 組成，色彩豐富逼真，但放大會產生鋸齒模糊 (失真)。如 JPG, PNG, GIF。\n• 向量圖：由數學公式幾何線條組成，放大縮小永不失真，適合 LOGO 與文字。如 SVG, AI。",
    "tag": "影像處理"
  },
  {
    "ch": 6,
    "q": "螢幕顯示與彩色印刷各自使用哪種色彩模式？混色原理為何？",
    "a": "• 螢幕顯示：RGB (紅綠藍)，加法混色，全部疊加為白色。\n• 彩色印刷：CMYK (青、洋紅、黃、黑)，減法混色，全部疊加為黑色。",
    "tag": "色彩模式"
  },
  {
    "ch": 6,
    "q": "Audacity 與 Photoshop 各自適合處理什麼媒體素材？",
    "a": "• Audacity：音訊剪輯、錄音、歌聲特效後製。\n• Photoshop：點陣圖相片編修、瑕疵美化、影像合成。",
    "tag": "多媒體軟體"
  },
  {
    "ch": 6,
    "q": "製作皮克斯 3D 立體動畫電影，適合使用哪一類軟體？舉兩款知名軟體。",
    "a": "3D 建模與動畫軟體。例如 3ds Max、Maya 或 Blender。",
    "tag": "3D動畫"
  }
];

const GLOSSARY_DATA = [
  {
    "term": "ALU",
    "en": "Arithmetic & Logic Unit",
    "ch": 3,
    "def": "算術邏輯單元，負責電腦中所有的四則運算（加減乘除）與邏輯比較判斷（AND、OR、比大小）。"
  },
  {
    "term": "CU",
    "en": "Control Unit",
    "ch": 3,
    "def": "控制單元，電腦的大腦中樞，負責從記憶體擷取指令、解碼並指揮協調各單元運作。"
  },
  {
    "term": "CPU",
    "en": "Central Processing Unit",
    "ch": 3,
    "def": "中央處理單元，由 CU、ALU 與內部暫存器組成，是執行程式碼的核心處理器。"
  },
  {
    "term": "SRAM",
    "en": "Static RAM",
    "ch": 3,
    "def": "靜態隨機存取記憶體，以正反器儲存，不需充電更新，速度極快但造價昂貴，常用於快取記憶體 (Cache)。"
  },
  {
    "term": "DRAM",
    "en": "Dynamic RAM",
    "ch": 3,
    "def": "動態隨機存取記憶體，以電容儲存，需週期性充電 (Refresh)，容量大且便宜，常用作主記憶體。"
  },
  {
    "term": "ROM",
    "en": "Read-Only Memory",
    "ch": 3,
    "def": "唯讀記憶體，具非揮發性，斷電後資料不遺失，用來存放開機韌體 BIOS/UEFI。"
  },
  {
    "term": "SSD",
    "en": "Solid State Disk",
    "ch": 3,
    "def": "固態硬碟，以快閃記憶體晶片儲存資料，抗震、零噪音且讀寫極快，嚴禁進行磁碟重組。"
  },
  {
    "term": "HDD",
    "en": "Hard Disk Drive",
    "ch": 3,
    "def": "傳統機械硬碟，靠馬達轉動磁盤與機械讀寫頭進行尋道讀寫。"
  },
  {
    "term": "MIPS",
    "en": "Million Instructions Per Second",
    "ch": 3,
    "def": "衡量 CPU 運算速度的指標，代表每秒鐘能執行多少百萬條指令。"
  },
  {
    "term": "熱插拔",
    "en": "Hot Swapping",
    "ch": 3,
    "def": "在電腦主機開機通電運作時，即可直接插入或拔除周邊設備而不需關機。"
  },
  {
    "term": "dpi",
    "en": "Dots Per Inch",
    "ch": 3,
    "def": "每英吋點數，用來衡量印表機或掃描器的輸出解析度與精緻度。"
  },
  {
    "term": "ppm",
    "en": "Pages Per Minute",
    "ch": 3,
    "def": "每分鐘列印頁數，用來衡量印表機列印的速度。"
  },
  {
    "term": "機器週期",
    "en": "Machine Cycle",
    "ch": 3,
    "def": "CPU 執行一條指令的四步驟流程：擷取 (Fetch) ➔ 解碼 (Decode) ➔ 執行 (Execute) ➔ 儲存 (Store)。"
  },
  {
    "term": "程式計數器",
    "en": "Program Counter (PC)",
    "ch": 3,
    "def": "CPU 內部暫存器，存放下一個即將被執行的指令之記憶體位址。"
  },
  {
    "term": "指令暫存器",
    "en": "Instruction Register (IR)",
    "ch": 3,
    "def": "CPU 內部暫存器，存放目前正在被解碼與執行的指令本體。"
  },
  {
    "term": "作業系統",
    "en": "Operating System (OS)",
    "ch": 4,
    "def": "最核心的系統軟體，作為使用者、應用程式與硬體之間的溝通橋樑，負責管理所有軟硬體資源。"
  },
  {
    "term": "公用程式",
    "en": "Utility Software",
    "ch": 4,
    "def": "輔助維護、管理與提升電腦效能的系統軟體，如磁碟清理、磁碟重組工具、防毒軟體。"
  },
  {
    "term": "套裝軟體",
    "en": "Commercial Off-The-Shelf",
    "ch": 4,
    "def": "針對廣大使用者共通需求設計並公開銷售的標準軟體，如 MS Office、Photoshop。"
  },
  {
    "term": "專案開發軟體",
    "en": "Custom Software",
    "ch": 4,
    "def": "針對特定企業或機構的專屬業務需求量身訂做客製化的軟體，如藏壽司點餐管理系統。"
  },
  {
    "term": "IaaS",
    "en": "Infrastructure as a Service",
    "ch": 4,
    "def": "基礎架構即服務，出租運算能力、伺服器主機與雲端硬碟儲存空間 (如 AWS S3, GCP Compute)。"
  },
  {
    "term": "PaaS",
    "en": "Platform as a Service",
    "ch": 4,
    "def": "平台即服務，提供完整的應用程式開發、測試與託管環境 (如 Google App Engine, Firebase)。"
  },
  {
    "term": "SaaS",
    "en": "Software as a Service",
    "ch": 4,
    "def": "軟體即服務，透過瀏覽器或App直接使用架設於雲端的應用軟體 (如 Google 文件, LINE)。"
  },
  {
    "term": "LAN",
    "en": "Local Area Network",
    "ch": 4,
    "def": "區域網路，涵蓋範圍在幾十公尺至同一棟大樓或校園內部的私有網路。"
  },
  {
    "term": "WAN",
    "en": "Wide Area Network",
    "ch": 4,
    "def": "廣域網路，涵蓋範圍跨越城市、國家或大洲的龐大網路，如跨國企業內部網路。"
  },
  {
    "term": "開源軟體",
    "en": "Open Source Software",
    "ch": 4,
    "def": "公開程式原始碼，允許全球使用者自由閱讀、修改、強化並散布的軟體 (如 Linux)。"
  },
  {
    "term": "行程",
    "en": "Process",
    "ch": 5,
    "def": "載入記憶體中正在執行或等待執行的程式實體，具有生命週期與狀態轉換。"
  },
  {
    "term": "FCFS",
    "en": "First-Come, First-Served",
    "ch": 5,
    "def": "先到先服務排程演算法，依照工作進入就緒佇列的先後順序依序指派 CPU。"
  },
  {
    "term": "SJF",
    "en": "Shortest Job First",
    "ch": 5,
    "def": "最短工作優先排程演算法，最快完成的工作優先執行，但耗時長的工作易發生飢餓現象。"
  },
  {
    "term": "飢餓現象",
    "en": "Starvation",
    "ch": 5,
    "def": "在排程中因低優先級或長工作持續被短工作插隊，導致長期無法取得 CPU 資源執行的現象。"
  },
  {
    "term": "輪轉法",
    "en": "Round Robin (RR)",
    "ch": 5,
    "def": "分時多工排程演算法，為每個行程配置固定的時間片 (Time Slice)，輪流分時執行。"
  },
  {
    "term": "工作管理員",
    "en": "Task Manager",
    "ch": 5,
    "def": "Windows 內建系統管理工具 (Ctrl+Shift+Esc)，可監控處理程序、效能與開機啟動，但無法看瀏覽紀錄。"
  },
  {
    "term": "機器學習",
    "en": "Machine Learning (ML)",
    "ch": 5,
    "def": "人工智慧的核心分支，透過大量數據讓演算法自主學習規律並進行預測與分類。"
  },
  {
    "term": "深度學習",
    "en": "Deep Learning (DL)",
    "ch": 5,
    "def": "機器學習的子領域，利用多層類神經網路模擬人腦，在電腦視覺與自然語言領域表現卓越。"
  },
  {
    "term": "點陣圖",
    "en": "Bitmap / Raster",
    "ch": 6,
    "def": "由像素 (Pixel) 陣列組成的影像，色彩層次豐富，但放大後會產生鋸齒與模糊失真。"
  },
  {
    "term": "向量圖",
    "en": "Vector Graphic",
    "ch": 6,
    "def": "由數學公式與幾何線條定義的圖形，無論放大縮小皆保持平滑清晰不失真，如 SVG。"
  },
  {
    "term": "RGB",
    "en": "Red Green Blue",
    "ch": 6,
    "def": "光的三原色加法混色模式，應用於電腦螢幕、手機螢幕等自發光顯示設備。"
  },
  {
    "term": "CMYK",
    "en": "Cyan Magenta Yellow Black",
    "ch": 6,
    "def": "四色印刷減法混色模式，應用於彩色印表機與實體紙本印刷品。"
  },
  {
    "term": "Audacity",
    "en": "Audacity",
    "ch": 6,
    "def": "知名的免費開源數位音訊錄製與編輯軟體，常用於人聲後製、降噪與剪輯手機鈴聲。"
  },
  {
    "term": "Photoshop",
    "en": "Adobe Photoshop",
    "ch": 6,
    "def": "業界標準專業點陣圖影像處理軟體，專精照片修飾、濾鏡調色與多圖層合成。"
  }
];

