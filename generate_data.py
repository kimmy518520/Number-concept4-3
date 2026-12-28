import re
import json

# Read extracted text
with open('quiz_text.txt', encoding='utf-8') as f:
    quiz_text = f.read()

with open('exercise_text.txt', encoding='utf-8') as f:
    ex_text = f.read()

def clean_text(t):
    if not t:
        return ""
    t = re.sub(r'[\r\n]+', ' ', t)
    t = re.sub(r'[ \t]+', ' ', t)
    return t.strip()

# --- 1. EXTRACT QUIZ QUESTIONS ---
quiz_pages = quiz_text.split('[[[PAGE ')

# Extract explanations
quiz_explanations = {3: {}, 4: {}, 5: {}}
for p_num in [2, 4]:
    if p_num < len(quiz_pages):
        page_content = quiz_pages[p_num]
        if '精解說明' in page_content:
            exp_part = page_content.split('精解說明', 1)[1]
            for line in exp_part.split('\n'):
                m = re.match(r'^\s*(\d+)\.\s*(.*)', line)
                if m:
                    current_q = int(m.group(1))
                    quiz_explanations[3 if p_num==2 else 4][current_q] = clean_text(m.group(2))

quiz_configs = [
    {"pages": [1, 2], "ch": 3, "ch_title": "第 3 章 系統平台的組成架構－硬體"},
    {"pages": [3, 4], "ch": 4, "ch_title": "第 4 章 系統平台的組成架構－軟體與網路"},
    {"pages": [5], "ch": 5, "ch_title": "第 5 章 系統平台的運作與未來發展"}
]

all_questions = []

for qc in quiz_configs:
    ch = qc["ch"]
    ch_title = qc["ch_title"]
    combined = ""
    for p in qc["pages"]:
        if p < len(quiz_pages):
            combined += "\n" + quiz_pages[p]
    
    # split before explanations
    combined = re.split(r'\n\s*[I■]?\s*精解說明', combined)[0]
    
    # regex match
    matches = re.findall(r'(\*?\s*\(\s*([ABCD])\s*\)\s*(\d+)\.\s*)(.*?)(?=(\*?\s*\(\s*[ABCD]\s*\)\s*\d+\.)|得\s*分|\Z)', combined, re.DOTALL)
    for m in matches:
        prefix = m[0]
        ans = m[1].strip()
        q_num = int(m[2])
        body = m[3]
        is_adv = '*' in prefix
        
        opt_matches = list(re.finditer(r'\(([A-D])\)\s*', body))
        options = {}
        if len(opt_matches) >= 4:
            stem = body[:opt_matches[0].start()]
            for o_idx in range(4):
                opt_letter = opt_matches[o_idx].group(1)
                s_p = opt_matches[o_idx].end()
                e_p = opt_matches[o_idx+1].start() if o_idx < 3 else len(body)
                val = body[s_p:e_p]
                val = re.sub(r'得\s*分.*', '', val)
                val = re.sub(r'\[\[\[PAGE.*', '', val)
                options[opt_letter] = clean_text(val)
        else:
            stem = body
            
        stem = clean_text(re.sub(r'得\s*分.*', '', stem))
        exp = quiz_explanations.get(ch, {}).get(q_num, "")
        
        all_questions.append({
            "id": f"quiz_ch{ch}_{q_num:02d}",
            "chapter": ch,
            "chapter_title": ch_title,
            "source": f"隨堂測驗卷 (第{ch}回)",
            "q_num": q_num,
            "is_advanced": is_adv,
            "is_scenario": False,
            "stem": stem,
            "options": options,
            "answer": ans,
            "explanation": exp
        })

print(f'Quiz questions parsed: {len(all_questions)}')

# --- 2. EXTRACT EXERCISE QUESTIONS ---
ex_pages = ex_text.split('[[[PAGE ')

ex_explanations = {3: {}, 4: {}, 5: {}, 6: {}}
ex_configs = [
    {"pages": [1, 2, 3, 4, 5], "ch": 3, "ch_title": "第 3 章 系統平台的組成架構－硬體"},
    {"pages": [6, 7, 8, 9, 10], "ch": 4, "ch_title": "第 4 章 系統平台的組成架構－軟體與網路"},
    {"pages": [11, 12, 13, 14], "ch": 5, "ch_title": "第 5 章 系統平台的運作與未來發展"},
    {"pages": [15, 16, 17, 18], "ch": 6, "ch_title": "第 6 章 辦公室軟體與影像∕影音軟體"}
]

for ec in ex_configs:
    ch = ec["ch"]
    for p in ec["pages"]:
        if p < len(ex_pages):
            content = ex_pages[p]
            if '精解說明' in content:
                exp_part = content.split('精解說明', 1)[1]
                for line in exp_part.split('\n'):
                    m = re.match(r'^\s*(\d+)\.\s*(.*)', line)
                    if m:
                        ex_explanations[ch][int(m.group(1))] = clean_text(m.group(2))

for ec in ex_configs:
    ch = ec["ch"]
    ch_title = ec["ch_title"]
    combined = ""
    for p in ec["pages"][:2]:
        if p < len(ex_pages):
            combined += "\n" + ex_pages[p]
            
    combined = re.split(r'\n\s*二、', combined)[0]
    matches = re.findall(r'(\*?\s*\(\s*([ABCD])\s*\)\s*(\d+)\.\s*)(.*?)(?=(\*?\s*\(\s*[ABCD]\s*\)\s*\d+\.)|情境素養題|二、|\Z)', combined, re.DOTALL)
    for m in matches:
        prefix = m[0]
        ans = m[1].strip()
        q_num = int(m[2])
        body = m[3]
        is_adv = '*' in prefix
        is_scen = (q_num >= 9)
        
        opt_matches = list(re.finditer(r'\(([A-D])\)\s*', body))
        options = {}
        if len(opt_matches) >= 4:
            stem = body[:opt_matches[0].start()]
            for o_idx in range(4):
                opt_letter = opt_matches[o_idx].group(1)
                s_p = opt_matches[o_idx].end()
                e_p = opt_matches[o_idx+1].start() if o_idx < 3 else len(body)
                val = body[s_p:e_p]
                val = re.sub(r'情境素養題.*', '', val)
                val = re.sub(r'\[\[\[PAGE.*', '', val)
                options[opt_letter] = clean_text(val)
        else:
            stem = body
            
        stem = clean_text(re.sub(r'情境素養題.*', '', stem))
        exp = ex_explanations.get(ch, {}).get(q_num, "")
        
        all_questions.append({
            "id": f"ex_ch{ch}_{q_num:02d}",
            "chapter": ch,
            "chapter_title": ch_title,
            "source": f"習作本 (第{ch}回 {'情境素養題' if is_scen else '基本題'})",
            "q_num": q_num,
            "is_advanced": is_adv,
            "is_scenario": is_scen,
            "stem": stem,
            "options": options,
            "answer": ans,
            "explanation": exp
        })

print(f'Total parsed questions: {len(all_questions)}')

# Let's enrich explanations and tags for any questions with empty explanation
enrichments = {
    "quiz_ch3_01": {"tag": "RAM分類", "exp": "SRAM使用正反器儲存，不需充電更新，存取速度比DRAM快很多（常做為快取記憶體Cache）；但製造成本高、密度小。DRAM使用電容，需週期性充電更新（refresh），但成本低容量大（常做為主記憶體）。"},
    "quiz_ch3_02": {"tag": "五大單元", "exp": "印表機負責將電腦處理好的成果印出，屬於輸出單元（Output Unit, OU）。"},
    "quiz_ch3_03": {"tag": "五大單元", "exp": "記憶單元（MU）除了存放輸入待處理的資料外，也負責儲存執行中的程式與處理完成的運算結果，故(D)說「僅儲存待處理資料」是錯誤的。"},
    "quiz_ch3_04": {"tag": "五大單元", "exp": "負責存放電腦程式與資料的單元是記憶單元（Memory Unit, MU）。"},
    "quiz_ch3_05": {"tag": "CPU架構", "exp": "CPU（中央處理單元）由控制單元（CU）與算術邏輯單元（ALU）組成，內部亦含有暫存器（Register）。"},
    "quiz_ch3_06": {"tag": "I/O概念", "exp": "I/O 為 Input/Output 的縮寫，代表輸入與輸出單元。"},
    "quiz_ch3_07": {"tag": "熱插拔", "exp": "熱插拔（Hot Swapping / Hot Plugging）是指在電腦處於開機通電運作的狀態下，即可直接插拔週邊設備（關機時當然也能插拔）。如 USB 隨身碟支援熱插拔。"},
    "quiz_ch3_08": {"tag": "硬體插槽", "exp": "RAM（記憶體模組）必須安裝在主機板上的記憶體插槽（DIMM/SO-DIMM）。PCI-E插槽通常接顯示卡，M.2插槽通常接高速SSD，CPU插槽放微處理器。"},
    "quiz_ch3_09": {"tag": "五大單元", "exp": "ALU（算術邏輯單元）負責進行所有四則運算（加減乘除）與邏輯判斷（比對、大於小於等於、AND/OR/NOT等）。"},
    "quiz_ch3_10": {"tag": "效能指標", "exp": "MIPS 是 Million Instructions Per Second 的縮寫，代表每秒鐘能執行百萬個「指令（Instruction）」。"},
    "quiz_ch3_11": {"tag": "五大單元", "exp": "船長負責統籌指派各部門船員工作並協調指揮，角色相當於電腦硬體架構中的「控制單元（CU）」。"},
    "quiz_ch3_12": {"tag": "電腦規格", "exp": "「64位元電腦」指的是 CPU 內部一般用途暫存器（Register）或資料匯流排每次能處理的資料位元數為 64 bits。8GB 代表安裝的主記憶體（RAM）容量。"},
    "quiz_ch3_13": {"tag": "效能升級", "exp": "提升電腦運算與處理效能應升級 CPU、記憶體、固態硬碟或顯示卡；鍵盤只是輸入設備，更換鍵盤完全無法提升電腦執行效能。"},
    "quiz_ch3_14": {"tag": "五大單元", "exp": "輸出單元（Output Unit）是將電腦運算處理完的結果傳送至顯示器、印表機或儲存媒體輸出給使用者。"},
    "quiz_ch3_15": {"tag": "CPU規格", "exp": "Intel 是品牌製造廠商，Core i7-1165G7 是產品型號，2.80GHz 是 CPU 的時脈頻率（Clock Speed），代表石英震盪器每秒振盪 28 億次（1 GHz = 10^9 Hz）。"},
    "quiz_ch3_16": {"tag": "儲存裝置", "exp": "SSD（固態硬碟）使用快閃記憶體晶片，沒有機械讀寫頭與馬達，且由主控晶片平均抹寫（Wear Leveling），資料零散不會像機械硬碟那樣造成尋道延遲，因此「不須也不建議」進行磁碟重組（重組反而會消耗寫入壽命）。"},
    "quiz_ch3_17": {"tag": "快取記憶體", "exp": "個人電腦的快取記憶體（Cache Memory, L1/L2/L3）為了追求極致讀寫速度，皆採用 SRAM（靜態隨機存取記憶體）製作。"},
    "quiz_ch3_18": {"tag": "五大單元", "exp": "加、減、乘、除為算術運算，負責執行這些運算的是算術邏輯單元（ALU）。"},
    "quiz_ch3_19": {"tag": "記憶體種類", "exp": "悠遊卡票卡需要非揮發性（斷電不遺失）、可重複讀寫且可電氣抹除的晶片，故採用 EEPROM（電子可抹除可唯讀記憶體）。"},
    "quiz_ch3_20": {"tag": "記憶體階層", "exp": "存取速度排行：暫存器（Register）＞快取記憶體（Cache, SRAM）＞主記憶體（RAM, DRAM）＞固態硬碟（SSD）＞傳統硬碟（HDD）。故 Cache 最快。"},
    "quiz_ch3_21": {"tag": "儲存裝置", "exp": "固態硬碟（SSD）與傳統機械硬碟（HDD）最大差異在於 SSD 使用「快閃記憶體晶片（Flash Memory）」儲存，體積小、重量輕、耐震抗摔、無噪音。"},
    "quiz_ch3_22": {"tag": "顯示螢幕", "exp": "AMOLED 代表主動矩陣有機發光二極體（Active-Matrix Organic Light-Emitting Diode），核心材質為有機發光二極體（OLED），具有自發光、高對比度、色彩飽滿特點。"},
    "quiz_ch3_23": {"tag": "印表機規格", "exp": "印表機的列印品質決定於「解析度（Resolution）」，通常以 dpi（Dots Per Inch，每英吋點數）為單位；列印速度則看 ppm（Pages Per Minute）。"},
    "quiz_ch3_24": {"tag": "連接介面", "exp": "Line-out 是音源輸出孔（連接喇叭或耳機），不能用來連網！連網應使用 RJ-45 網路埠或 Wi-Fi。"},
    "quiz_ch3_25": {"tag": "輸入設備", "exp": "要將實體紙本書籍數位化，需要使用「掃描器（Scanner）」將文字圖案輸入電腦轉換為數位影像。"},

    "quiz_ch4_01": {"tag": "雲端運算", "exp": "雲端服務三層架構：IaaS 提供運算主機與儲存空間等基礎架構（如 AWS EC2、S3、GCP Compute）；PaaS 提供開發平台與環境；SaaS 提供終端應用軟體（如 Google Docs、YouTube）。"},
    "quiz_ch4_02": {"tag": "軟體分類", "exp": "macOS 是 Apple 麥金塔電腦使用的「作業系統（Operating System）」，歸類為「系統軟體」，不是應用軟體。"},
    "quiz_ch4_03": {"tag": "軟體分類", "exp": "「大臺北公車」是專門為了台北市民查詢公車動態而特定委託打造的軟體，屬於「專案開發軟體（客製化軟體）」。"},
    "quiz_ch4_04": {"tag": "公用程式", "exp": "磁碟清理（Disk Cleanup）的主要功能是搜尋並清除系統中暫存檔、垃圾檔案等不需長期保存的檔案，以釋放硬碟空間。"},
    "quiz_ch4_05": {"tag": "軟體分類", "exp": "校務行政系統、銀行存提款系統是為了解決特定業務問題而設計的，屬於「應用軟體」中的「專案開發軟體」，並非系統軟體。"},
    "quiz_ch4_06": {"tag": "軟體分類", "exp": "系統軟體包含作業系統、公用程式（如磁碟重組工具）、語言翻譯程式與驅動程式。故 (b)重組磁碟機 與 (c)作業系統 屬於系統軟體。"},
    "quiz_ch4_07": {"tag": "軟體分類", "exp": "OpenOffice、Microsoft Office、PhotoImpact 等由廠商開發包裝好、提供給大眾普遍購買使用的軟體，稱為「套裝軟體（Off-the-shelf software）」。"},
    "quiz_ch4_08": {"tag": "軟體分類", "exp": "文書處理軟體（如 Word）是解決使用者文字排版需求的軟體，屬於應用軟體。作業系統、編譯程式、公用程式皆屬系統軟體。"},
    "quiz_ch4_09": {"tag": "軟體分類", "exp": "iPad 使用的 iOS 是行動裝置的「作業系統（OS）」，屬於「系統軟體」，而非應用軟體。"},
    "quiz_ch4_10": {"tag": "軟體分類", "exp": "重組並最佳化磁碟機是 Windows 內建用來維護系統效能的「公用程式（系統軟體）」，不是專案開發軟體。"},
    "quiz_ch4_11": {"tag": "軟體分類", "exp": "Linux 是開源的「作業系統」，屬於「系統軟體」。"},
    "quiz_ch4_12": {"tag": "OS類型", "exp": "Windows 11 家用版提供單一使用者登入使用，但在背景可同時執行多個軟體工作（聽音樂、開網頁、打報告），故屬於「單人多工（Single-user, Multi-tasking）」作業系統。"},
    "quiz_ch4_13": {"tag": "OS類型", "exp": "網路伺服器必須同時讓多位連線使用者存取，且同時處理多項任務，因此必須採用「多人多工（Multi-user, Multi-tasking）」作業系統（如 Linux, UNIX, Windows Server）。"},
    "quiz_ch4_14": {"tag": "軟體授權", "exp": "「開放格式（Open Format）」是指規格公開、無專利限制、大家都能自由實作的文件格式，其理念最接近「開放原始碼（Open Source）」。"},
    "quiz_ch4_15": {"tag": "網路範圍", "exp": "依涵蓋規模由大到小：網際網路（Internet）＞廣域網路（WAN）＞都會網路（MAN）＞區域網路（LAN）＞個人網路（PAN）。故順序為 b > c > a。"},
    "quiz_ch4_16": {"tag": "網路範圍", "exp": "範圍涵蓋在同一棟大樓或辦公室內的網路，屬於「區域網路（Local Area Network, LAN）」。"},
    "quiz_ch4_17": {"tag": "網路範圍", "exp": "WAN 是 Wide Area Network 的縮寫，代表「廣域網路」（跨城市、跨國境）。"},
    "quiz_ch4_18": {"tag": "網路範圍", "exp": "LAN 是 Local Area Network 的縮寫，代表「區域網路」。"},
    "quiz_ch4_19": {"tag": "網路範圍", "exp": "LAN（區域網路，幾公尺~數百公尺）＜MAN（都會網路，城市範圍）＜WAN（廣域網路，跨國跨洲）＜Internet（全球互聯）。故 LAN 範圍最小。"},
    "quiz_ch4_20": {"tag": "軟體分類", "exp": "磁碟清理工具是維護電腦硬碟的公用程式，屬於「系統軟體」，不屬於應用軟體。"},
    "quiz_ch4_21": {"tag": "軟體分類", "exp": "Word 是用來處理公文、打報告的文書處理工具，屬於「應用軟體」中的「套裝軟體」。"},
    "quiz_ch4_22": {"tag": "OS類型", "exp": "Android 是智慧型手機作業系統，屬於「單人多工」系統（同一時間由一個持有者操作，但背景可執行多個App），不是多人單工。"},
    "quiz_ch4_23": {"tag": "軟體分類", "exp": "線上遊戲是休閒娛樂軟體，屬於「應用軟體」。"},
    "quiz_ch4_24": {"tag": "軟體分類", "exp": "專門為「藏壽司」餐廳單一企業開發設計的監視與營運管理系統，屬於「專案開發軟體（客製化軟體）」。"},
    "quiz_ch4_25": {"tag": "軟體分類", "exp": "會計系統是用來處理記帳、報表的應用程式，屬於應用軟體。編譯器（Compiler）屬於系統軟體。"},

    "quiz_ch5_01": {"tag": "行程管理", "exp": "作業系統中行程（Process）的五大狀態為：建立（New）、就緒（Ready）、執行（Running）、等待/阻塞（Waiting/Blocked）、結束（Terminated）。"},
    "quiz_ch5_02": {"tag": "AI層次", "exp": "人工智慧涵蓋關係由大到小：人工智慧（AI）＞機器學習（Machine Learning）＞深度學習（Deep Learning）。深度學習是機器學習的分支，機器學習是AI的分支。"},
    "quiz_ch5_03": {"tag": "工作管理員", "exp": "Windows 工作管理員可以檢視：處理程序（CPU/記憶體/硬碟使用量）、效能即時圖表、應用程式歷程記錄、開機啟動項目、使用者；但「無法」檢視瀏覽器的網頁瀏覽歷史紀錄（那是瀏覽器內部的隱私紀錄）。"},
    "quiz_ch5_04": {"tag": "OS管理", "exp": "在作業系統中，安排多項工作被 CPU 處理的先後順序與調配，稱為「程序管理（Process/Job Scheduling Management）」。"},
    "quiz_ch5_05": {"tag": "系統平台規模", "exp": "全球社交網路 Instagram 服務數十億用戶（超大型）＞校務行政平台服務全校師生（中型）＞個人電腦僅供個人使用（小型）。故規模排列為 b > c > a。"},
    "quiz_ch5_06": {"tag": "OS管理", "exp": "多份列印文件排入佇列（Spooling/Buffer）並依序送至印表機列印，屬於作業系統的「輸出∕輸入管理（I/O Management）」。"},
    "quiz_ch5_07": {"tag": "OS管理", "exp": "「檔案管理系統（File System）」將底層硬碟、隨身碟等不同儲存設備的物理特性抽象化，以統一的目錄與檔案結構提供使用者存取，讓使用者無須操心磁軌與磁區細節。"},
    "quiz_ch5_08": {"tag": "系統平台核心", "exp": "作業系統（OS）是系統平台最核心的靈魂，負責協調硬體與應用軟體，並提供圖形或命令列介面與使用者互動。"},
    "quiz_ch5_09": {"tag": "OS管理", "exp": "控管使用者帳號、登入密碼與資料夾存取權限（如讀取、寫入、執行），屬於作業系統的「系統保護與安全性（System Protection & Security）」功能。"},
    "quiz_ch5_10": {"tag": "AI技術", "exp": "透過收集海量影像資料，訓練機器學習模型（特別是卷積神經網絡 CNN 深度學習）以識別圖像物件，屬於「人工智慧（AI）」的電腦視覺領域。"},
    "quiz_ch5_11": {"tag": "生成式AI", "exp": "ChatGPT 是由 OpenAI 開發的對話式語言模型（聊天機器人）。Midjourney 與 DALL-E 2 是文字生成圖片工具。"},
    "quiz_ch5_12": {"tag": "平台運作", "exp": "輸入、處理、輸出三個步驟不一定侷限在單一平台內！例如 Google Maps 查路況，手機輸入、雲端伺服器運算處理、衛星基地台傳輸回傳，是由多個平台分散協同合作完成的。故(D)錯誤。"},
    "quiz_ch5_13": {"tag": "快捷鍵", "exp": "Windows 中可按 Ctrl + Alt + Delete 叫出安全選項畫面開啟工作管理員，或是直接按快捷鍵 Ctrl + Shift + Esc 直接開啟工作管理員。"},

    "ex_ch3_01": {"tag": "五大單元", "exp": "電腦硬體五大單元包括：控制單元（CU）、算術邏輯單元（ALU）、記憶單元（MU）、輸入單元（IU）、輸出單元（OU）。其中 CU+ALU=CPU。"},
    "ex_ch3_02": {"tag": "連接介面", "exp": "USB 3.0 的插頭規格主要為傳統矩形 Type-A 藍色介面；最新 USB4 規格則全面統一採用橢圓形可正反插的 Type-C 介面。故(A)錯誤。"},
    "ex_ch3_03": {"tag": "CPU架構", "exp": "CPU 內部包含控制單元（CU）、算術邏輯單元（ALU）、暫存器（Register）以及內部快取記憶體（L1/L2 Cache）。輔助記憶體（如 HDD, SSD）是外部儲存裝置，不在 CPU 內部。"},
    "ex_ch3_04": {"tag": "暫存器", "exp": "「程式計數器（Program Counter, PC）」才用來存放下一個要執行的指令位址；「指令暫存器（Instruction Register, IR）」是用來暫存目前正在執行的指令本身！故(C)錯誤。"},
    "ex_ch3_05": {"tag": "主記憶體", "exp": "電腦規格上標示的 RAM（例如 8GB、16GB RAM）指的是 DRAM（動態隨機存取記憶體，如 DDR4/DDR5）。"},
    "ex_ch3_06": {"tag": "存取速度", "exp": "記憶體存取速度排序：快取記憶體 Cache（SRAM，奈秒級）＞主記憶體 RAM（DRAM，數十奈秒）＞磁碟機 Hard Disk（毫秒級）。故 cache ＞ RAM ＞ 磁碟機。"},
    "ex_ch3_07": {"tag": "存取速度", "exp": "讀寫速度比 ROM 快的是：a. DRAM、b. L2 cache、d. L3 cache（共3項）。HDD與藍光光碟（Blu-ray）屬於輔助儲存，速度都比晶片級的 ROM 慢。"},
    "ex_ch3_08": {"tag": "儲存裝置", "exp": "SSD（固態硬碟）使用快閃記憶體晶片儲存，HDD（傳統硬碟）使用馬達驅動磁盤旋轉與讀寫頭。SSD 抗震、靜音、讀寫快。"},
    "ex_ch3_09": {"tag": "印表機規格", "exp": "判斷印表機列印「速度」的單位是 ppm（Pages Per Minute，每分鐘列印頁數）。dpi 則是每英吋點數（代表列印解析度）。"},
    "ex_ch3_10": {"tag": "螢幕規格", "exp": "螢幕尺寸 6.7 吋指的是螢幕面板的「對角線長度」（以英吋計算，1吋=2.54公分），圖中乙為對角線。"},

    "ex_ch4_01": {"tag": "軟體分類", "exp": "手機遊戲（如傳說對決、激鬥峽谷）屬於娛樂性質的「應用軟體」。"},
    "ex_ch4_02": {"tag": "公用程式", "exp": "用來備份驅動程式、輔助電腦系統維護運作的工具軟體，歸類為「公用程式（Utility）」，屬於系統軟體的一種。"},
    "ex_ch4_03": {"tag": "軟體分類", "exp": "磁碟重組工具是系統內建維護硬碟效率的公用程式，屬於系統軟體，不是專案開發軟體。"},
    "ex_ch4_04": {"tag": "OS類型", "exp": "iOS 是智慧型手機作業系統，屬於「單人多工」系統；UNIX、Linux、Windows Server 才是能允許多位使用者同時登入作業的「多人多工」系統。"},
    "ex_ch4_05": {"tag": "行動OS", "exp": "Samsung（三星）智慧型手機普遍採用 Google 主導開發的 Android 作業系統。iOS 為蘋果 iPhone 專用。"},
    "ex_ch4_06": {"tag": "OS特性", "exp": "iOS 只允許從 App Store 下載經過官方審核認證的應用軟體，原始碼未公開且封閉控管，這類系統稱為「封閉系統（Closed System）」。"},
    "ex_ch4_07": {"tag": "OS歷史", "exp": "UNIX 是 1969 年在美國貝爾實驗室（Bell Labs）由肯·湯普遜與丹尼斯·里奇等人採用 C 語言重寫開發的多人多工作業系統，廣泛應用於大型伺服器與工作站。"},
    "ex_ch4_08": {"tag": "雲端服務", "exp": "LINE 是直接提供給終端使用者安裝傳訊聊天完成功能的軟體，屬於 SaaS（Software as a Service，軟體即服務）。"},
    "ex_ch4_09": {"tag": "開源系統", "exp": "Linux 是由李納斯·托瓦茲（Linus Torvalds）發表且「開放原始碼（Open Source）」的作業系統，全世界的開發者與社群可以自由修改客製，因此誕生了 Ubuntu、RedHat、Fedora 等眾多發行版本。"},
    "ex_ch4_10": {"tag": "雲端儲存", "exp": "Google 雲端硬碟的檔案是透過網路傳送到 Google 在世界各地設立的大型資料中心伺服器機房進行分散式多副本安全儲存。"},

    "ex_ch5_01": {"tag": "系統平台", "exp": "CPU 是負責運算與控制的「處理單元」，不是輸入設備！智慧型手機、個人電腦皆可透過觸控螢幕、鍵盤將資料輸入給系統平台。"},
    "ex_ch5_02": {"tag": "平台運作", "exp": "系統平台標準的基本運作流程為三步驟：「輸入（Input） -> 處理（Processing） -> 輸出（Output）」，不包含「偵錯（Debugging）」。"},
    "ex_ch5_03": {"tag": "OS功能", "exp": "在系統平台運作時，由「作業系統（Operating System）」負責排定工作先後順序、分配 CPU 資源並管理行程的生命週期。"},
    "ex_ch5_04": {"tag": "快捷鍵", "exp": "在 Windows 中開啟工作管理員的黃金快捷組合鍵是 Ctrl + Shift + Esc（或按 Ctrl + Alt + Delete 選擇工作管理員）。"},
    "ex_ch5_05": {"tag": "OS管理", "exp": "列印文件時，作業系統透過印表機驅動程式與列印佇列進行排存管理，屬於「輸出∕輸入管理（I/O Management）」。"},
    "ex_ch5_06": {"tag": "排程演算法", "exp": "SJF（Shortest Job First，最短工作優先）排程中，如果一直有處理時間極短的新工作進來，耗時較長的工作將永遠得不到 CPU 服務，產生「飢餓現象（Starvation）」。"},
    "ex_ch5_07": {"tag": "平行處理", "exp": "多核心（Multi-core）CPU 在同一瞬間讓多個核心同時執行不同的運算工作，此技術稱為「平行處理（Parallel Processing）」。"},
    "ex_ch5_08": {"tag": "未來趨勢", "exp": "未來系統平台發展趨勢是走向節能環保（綠色運算 Green Computing）、邊緣運算與輕量化，而非「消耗更多資源」。"},
    "ex_ch5_09": {"tag": "工作管理員", "exp": "發現電腦變慢想抓出佔用 CPU 或記憶體資源的背景程式，可以開啟「工作管理員」中的「處理程序」分頁，查看資源使用率排行。"},
    "ex_ch5_10": {"tag": "檔案管理", "exp": "若要找回被設定為隱藏的檔案，只要開啟檔案總管，在「檢視」功能表中的「顯示」選項勾選「隱藏的項目」，即可看見被隱藏的檔案。"},

    "ex_ch6_01": {"tag": "辦公軟體", "exp": "Word、Writer、Pages、Google文件皆為「文書處理軟體」；Calc 是 LibreOffice 中的「電子試算表軟體」，主要功能不同。"},
    "ex_ch6_02": {"tag": "辦公軟體", "exp": "統計數字資料、計算物價指數並製作折線圖/長條圖，最適合使用「電子試算表軟體（如 Excel / Calc）」。"},
    "ex_ch6_03": {"tag": "辦公軟體", "exp": "PowerPoint 主要用於製作投影片與「成果展簡報」。室內設計圖通常用 CAD/SketchUp，海報用 Illustrator/Photoshop。"},
    "ex_ch6_04": {"tag": "影像處理", "exp": "修補照片、美白修圖、去斑去雜質是點陣影像處理軟體（如 PhotoImpact, Photoshop）的核心強項。"},
    "ex_ch6_05": {"tag": "影像處理", "exp": "合成趣味照片、合成影像特效，最經典強大的專業軟體是 Adobe Photoshop（具備圖層管理、遮色片與合成筆刷）。"},
    "ex_ch6_06": {"tag": "多媒體軟體", "exp": "威力導演是「影片編輯」軟體；Photoshop是「影像處理」軟體；Windows Media Player是「影音播放」軟體。故只有(C)正確。"},
    "ex_ch6_07": {"tag": "3D動畫", "exp": "製作皮克斯或迪士尼風格的 3D 立體動畫電影，使用的是專業 3D 動畫建模軟體（如 3ds Max, Maya, Blender）。"},
    "ex_ch6_08": {"tag": "3D建模", "exp": "要設計 3D 模型以便供 3D 印表機列印實體模型，適合使用 3D 建模設計軟體 SketchUp 或 Blender、Fusion 360。"},
    "ex_ch6_09": {"tag": "音訊處理", "exp": "為錄製的歌聲降噪、加殘響迴音、混音後製，最知名的免費開源音訊編輯軟體是 Audacity。"},
    "ex_ch6_10": {"tag": "多媒體軟體", "exp": "甲（美化編修照片）適合使用 Photoshop，乙（將照片串接成動態短影音）適合使用會聲會影或威力導演。故選(C)。"}
}

for q in all_questions:
    qid = q["id"]
    if qid in enrichments:
        if not q["explanation"]:
            q["explanation"] = enrichments[qid]["exp"]
        q["tag"] = enrichments[qid]["tag"]
    else:
        q["tag"] = f"第{q['chapter']}章核心"
        if not q["explanation"]:
            q["explanation"] = f"正確答案為 ({q['answer']})。請對照第 {q['chapter']} 章相關觀念複習掌握。"

print('Enrichment completed.')

# Save to questions.json
with open('questions.json', 'w', encoding='utf-8') as f:
    json.dump(all_questions, f, ensure_ascii=False, indent=2)

print('Successfully exported questions.json')
