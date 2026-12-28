# -*- coding: utf-8 -*-
import json

# Load questions from questions.json
with open('questions.json', 'r', encoding='utf-8') as f:
    questions = json.load(f)

# Define comprehensive notes
notes = {
    "ch3": {
        "title": "第 3 章 系統平台的組成架構－硬體",
        "badge": "硬體核心",
        "desc": "涵蓋電腦五大單元、CPU機器週期、暫存器、SRAM vs DRAM、記憶階層、儲存裝置(SSD/HDD)、I/O連接埠與規格解讀。",
        "sections": [
            {
                "id": "ch3-sec1",
                "title": "一、 電腦五大單元 (馮紐曼架構 Von Neumann Architecture)",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">核心架構</span> 電腦五大單元職責劃分</div>
  <p>現代電腦均採用馮紐曼架構（內存程式概念），由以下五大單元組成：</p>
  <div class="grid-2">
    <div class="info-box">
      <strong>1. 控制單元 (Control Unit, CU)</strong>
      <p>相當於電腦的大腦「神經中樞」或船長，負責從記憶體擷取指令、解碼指令，並指揮協調各單元運作。</p>
    </div>
    <div class="info-box">
      <strong>2. 算術邏輯單元 (Arithmetic & Logic Unit, ALU)</strong>
      <p>負責所有數值算術運算（加、減、乘、除）與邏輯比較判斷（AND、OR、NOT、比大小）。</p>
    </div>
    <div class="info-box">
      <strong>3. 記憶單元 (Memory Unit, MU)</strong>
      <p>負責儲存輸入待處理的資料、執行中的程式指令，以及運算完成的結果。</p>
    </div>
    <div class="info-box">
      <strong>4. 輸入/輸出單元 (I/O Units, IU & OU)</strong>
      <p><strong>輸入單元 (IU)：</strong>接受使用者指令與資料（鍵盤、滑鼠、掃描器、麥克風）。<br>
      <strong>輸出單元 (OU)：</strong>將運算結果輸出呈現（螢幕、印表機、喇叭）。兩者合稱「週邊設備」。</p>
    </div>
  </div>
  <div class="tip-box">
    <strong>💡 必考公式與口訣：</strong><br>
    • <strong>CPU (中央處理單元) = CU (控制單元) + ALU (算術邏輯單元) + 內部暫存器 (Register)</strong><br>
    • 注意：輔助記憶體（如 HDD, SSD）<strong>不是</strong> CPU 的一部分！
  </div>
</div>
"""
            },
            {
                "id": "ch3-sec2",
                "title": "二、 CPU 運作與機器週期 (Machine Cycle)",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">指令流程</span> 機器週期的四大步驟</div>
  <p>CPU 執行每一個基本指令的過程稱為「機器週期（Machine Cycle）」，分為兩個子週期：</p>
  <table class="data-table">
    <thead>
      <tr><th>子週期</th><th>步驟</th><th>英文</th><th>負責元件</th><th>具體工作內容</th></tr>
    </thead>
    <tbody>
      <tr><td rowspan="2" class="highlight">指令週期 (I-Time)</td><td>1. 擷取</td><td>Fetch</td><td>CU / 記憶體</td><td>從記憶體中將下一個要執行的指令讀取至 CPU 內的指令暫存器 (IR)。</td></tr>
      <tr><td>2. 解碼</td><td>Decode</td><td>CU (解碼器)</td><td>CU 解讀指令的操作碼，判斷該執行什麼動作，並準備運算元。</td></tr>
      <tr><td rowspan="2" class="highlight">執行週期 (E-Time)</td><td>3. 執行</td><td>Execute</td><td>ALU</td><td>由 ALU 或相關線路執行實際的運算或傳輸操作。</td></tr>
      <tr><td>4. 儲存</td><td>Store / Writeback</td><td>ALU / MU</td><td>將運算結果寫入暫存器 (累加器) 或儲存回主記憶體中。</td></tr>
    </tbody>
  </table>

  <h4 class="sub-title">常考重要暫存器 (Registers)</h4>
  <ul class="styled-list">
    <li><strong>程式計數器 (Program Counter, PC)：</strong>存放「下一個」要執行指令在記憶體中的位址。</li>
    <li><strong>指令暫存器 (Instruction Register, IR)：</strong>存放「目前正在執行」的指令本體。</li>
    <li><strong>累加器 (Accumulator, AC)：</strong>暫存 ALU 算術邏輯運算的中間或最終數值結果。</li>
    <li><strong>記憶體位址暫存器 (MAR)：</strong>存放 CPU 要讀寫記憶體時的位址。</li>
    <li><strong>記憶體緩衝/資料暫存器 (MBR / MDR)：</strong>存放要寫入記憶體或從記憶體讀出的資料。</li>
    <li><strong>旗標暫存器 (Flag Register, FR)：</strong>記錄運算後的狀態（如是否為零、負數、進位、溢位）。</li>
  </ul>

  <div class="tip-box">
    <strong>⚠️ 考前陷阱題警報：</strong><br>
    • 「指令暫存器 IR」存的是正在執行的指令；「程式計數器 PC」才是存下一個指令的記憶體位址！請勿混淆！
  </div>
</div>
"""
            },
            {
                "id": "ch3-sec3",
                "title": "三、 記憶體體系 (SRAM vs DRAM vs ROM)",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">超高頻考點</span> SRAM 與 DRAM 終極對照表</div>
  <table class="data-table">
    <thead>
      <tr><th>比較項目</th><th>動態隨機存取記憶體 (DRAM)</th><th>靜態隨機存取記憶體 (SRAM)</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>內部基本元件</strong></td><td>電容器 (Capacitor) + 電晶體</td><td>正反器 (Flip-Flop，多個電晶體組成)</td></tr>
      <tr><td><strong>是否需充電 (Refresh)</strong></td><td><span class="badge danger">是 (電容漏電，需週期性充電)</span></td><td><span class="badge success">否 (只要通電就能永久保持資料)</span></td></tr>
      <tr><td><strong>存取速度</strong></td><td>較慢 (約 30~60 ns)</td><td><span class="badge success">極快 (約 1~5 ns)</span></td></tr>
      <tr><td><strong>積體密度 / 面積儲存量</strong></td><td>大 (結構簡單，單顆晶片容量大)</td><td>小 (結構複雜，單顆晶片容量小)</td></tr>
      <tr><td><strong>生產成本 / 售價</strong></td><td>便宜 (低成本，大容量)</td><td>昂貴</td></tr>
      <tr><td><strong>實際應用定位</strong></td><td><strong>主記憶體 (PC RAM，如 DDR4/DDR5)</strong></td><td><strong>快取記憶體 (L1 / L2 / L3 Cache)</strong></td></tr>
    </tbody>
  </table>

  <h4 class="sub-title">唯讀記憶體 (ROM) 家族特性</h4>
  <ul class="styled-list">
    <li><strong>ROM (唯讀記憶體)：</strong>非揮發性（斷電後資料不遺失），主要用來存放開機韌體 BIOS / UEFI。</li>
    <li><strong>Mask ROM：</strong>出廠前由原廠寫入資料，之後無法修改。</li>
    <li><strong>PROM：</strong>可程式化 ROM，使用者可用專用燒錄器寫入「一次」，寫入後無法抹除。</li>
    <li><strong>EPROM：</strong>可用「紫外線」照射抹除內容後重複燒錄。</li>
    <li><strong>EEPROM：</strong>可用「電子訊號 (高電壓)」抹除，如悠遊卡、門禁卡晶片！</li>
    <li><strong>快閃記憶體 (Flash Memory)：</strong>EEPROM 的改良版，以區塊 (Block) 為單位高速抹除，廣泛應用於 SSD、隨身碟、SD記憶卡！</li>
  </ul>
</div>
"""
            },
            {
                "id": "ch3-sec4",
                "title": "四、 記憶階層與儲存設備 (HDD vs SSD)",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">速度與容量金字塔</span> 記憶階層架構 (Memory Hierarchy)</div>
  <p><strong>速度由快到慢（單位成本由高到低，容量由小到大）：</strong></p>
  <div class="hierarchy-tree">
    <div class="tier t1">① 暫存器 (Register) —— 最快 (0.5ns)、容量最小、成本最高</div>
    <div class="tier t2">② 快取記憶體 (Cache, L1/L2/L3 SRAM) —— 奈秒級 (1~5ns)</div>
    <div class="tier t3">③ 主記憶體 (Main Memory, DRAM) —— 數十奈秒 (30~60ns)</div>
    <div class="tier t4">④ 固態硬碟 (SSD NVMe / SATA) —— 微秒級 (50~100μs)</div>
    <div class="tier t5">⑤ 傳統機械硬碟 (HDD) —— 毫秒級 (5~10ms，機械尋道)</div>
    <div class="tier t6">⑥ 光碟 (Blu-ray / DVD) / 磁帶 (Tape) —— 最慢、備份用途</div>
  </div>

  <h4 class="sub-title">固態硬碟 (SSD) 與傳統機械硬碟 (HDD) 比較</h4>
  <table class="data-table">
    <thead>
      <tr><th>比較維度</th><th>固態硬碟 (SSD)</th><th>傳統硬碟 (HDD)</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>儲存介質</strong></td><td>快閃記憶體 (NAND Flash) 晶片</td><td>磁性碟盤 (Platter) + 機械讀寫頭</td></tr>
      <tr><td><strong>抗震與耐摔</strong></td><td><span class="badge success">極佳 (無機械活動零件)</span></td><td>差 (碰撞可能造成讀寫頭刮傷磁盤)</td></tr>
      <tr><td><strong>運作噪音與發熱</strong></td><td>零噪音、低發熱、省電</td><td>有馬達高速旋轉聲與讀寫聲</td></tr>
      <tr><td><strong>讀寫速度</strong></td><td>極快 (500 MB/s ~ 7000 MB/s)</td><td>慢 (100 ~ 200 MB/s)</td></tr>
      <tr><td><strong>磁碟重組必要性</strong></td><td><span class="badge danger">嚴禁磁碟重組！(無尋道延遲，重組會損耗抹寫壽命)</span></td><td>需要定期重組 (將分散磁區連續存放減少尋道時間)</td></tr>
    </tbody>
  </table>
</div>
"""
            },
            {
                "id": "ch3-sec5",
                "title": "五、 連接埠、匯流排與規格判讀",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">常考規格</span> 連接埠與週邊硬體識別</div>
  <div class="grid-2">
    <div class="info-box">
      <strong>USB 規範</strong>
      <p>• <strong>USB 3.0 / 3.1 / 3.2：</strong>傳統主要為藍色 Type-A 接口。<br>
      • <strong>USB4：</strong>全面統一採用 <strong>Type-C</strong> 規格，支援正反盲插、高達 40Gbps 傳輸與大功率供電 (PD)。<br>
      • <strong>熱插拔 (Hot-plug)：</strong>在電腦「開機通電」狀態下即可直接插拔週邊設備。</p>
    </div>
    <div class="info-box">
      <strong>影音與擴充介面</strong>
      <p>• <strong>HDMI / DisplayPort：</strong>高畫質影音傳輸數位介面。<br>
      • <strong>Line-out：</strong>音源輸出孔（接耳機/喇叭），<strong>不可</strong>用來連網！<br>
      • <strong>M.2 插槽：</strong>安裝高速 NVMe SSD 或無線網卡。<br>
      • <strong>PCI-E 插槽：</strong>安裝獨立顯示卡 (GPU) 等高速擴充卡。</p>
    </div>
  </div>

  <h4 class="sub-title">印表機與螢幕必考規格指標</h4>
  <ul class="styled-list">
    <li><strong>印表機速度單位：</strong><code>ppm</code> (Pages Per Minute，每分鐘列印頁數)。</li>
    <li><strong>印表機解析度單位：</strong><code>dpi</code> (Dots Per Inch，每英吋列印點數，數值越高越精細)。</li>
    <li><strong>網路傳輸速度：</strong><code>bps</code> (Bits Per Second，每秒傳輸位元數)。</li>
    <li><strong>螢幕尺寸：</strong>指螢幕可視區域的「對角線長度」（以英吋 Inch 為單位，1 吋 = 2.54 公分）。</li>
    <li><strong>螢幕色彩技術：</strong>AMOLED 採用有機發光二極體，具自發光、色彩鮮豔、省電特點。</li>
  </ul>
</div>
"""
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
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">核心架構</span> 軟體二分法：系統軟體 vs 應用軟體</div>
  <table class="data-table">
    <thead>
      <tr><th>大類</th><th>次分類</th><th>代表性例子</th><th>功能定義</th></tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="4" class="highlight"><strong>系統軟體<br>(System Software)</strong><br>負責管理硬體、支援系統運作</td>
        <td><strong>作業系統 (OS)</strong></td>
        <td>Windows 11, macOS, Linux, UNIX, Android, iOS</td>
        <td>使用者與硬體之間的溝通橋樑，分配與管理所有軟硬體資源。</td>
      </tr>
      <tr>
        <td><strong>公用程式 (Utilities)</strong></td>
        <td>磁碟清理、磁碟重組工具、防毒軟體、Double Driver 驅動備份</td>
        <td>維護、修復與最佳化電腦系統效能與安全。</td>
      </tr>
      <tr>
        <td><strong>語言翻譯程式</strong></td>
        <td>編譯器 (Compiler), 直譯器 (Interpreter), 組譯器 (Assembler)</td>
        <td>將人類編寫的高階語言程式碼轉換成電腦能執行的機器語言 (0與1)。</td>
      </tr>
      <tr>
        <td><strong>驅動程式 (Driver)</strong></td>
        <td>顯示卡驅動、印表機驅動程式</td>
        <td>讓作業系統能夠辨識、驅動並控制各項外接硬體設備。</td>
      </tr>
      <tr>
        <td rowspan="2" class="highlight"><strong>應用軟體<br>(Application Software)</strong><br>為了解決使用者特定需求而開發</td>
        <td><strong>套裝軟體 (Commercial Off-The-Shelf)</strong></td>
        <td>Microsoft Office (Word/Excel), Photoshop, PhotoImpact, 傳說對決遊戲</td>
        <td>軟體公司為滿足大多數普遍使用者的共通需求所大量開發銷售的軟體。</td>
      </tr>
      <tr>
        <td><strong>專案開發軟體 (Custom / Bespoke)</strong></td>
        <td>藏壽司全自動管理系統、大臺北公車動態系統、國稅局報稅軟體、學校校務行政系統</td>
        <td>為特定機關、企業或單位的專屬業務需求量身訂做客製化的軟體。</td>
      </tr>
    </tbody>
  </table>
</div>
"""
            },
            {
                "id": "ch4-sec2",
                "title": "二、 作業系統分類與常見 OS 家族",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">四大象限</span> 作業系統多工與多人分類</div>
  <table class="data-table">
    <thead>
      <tr><th>分類維度</th><th>定義</th><th>代表作業系統</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>單人單工 (Single-user, Single-tasking)</strong></td><td>同一時間僅允許一位使用者登入，且只能執行一項工作任務。</td><td>早期的 <strong>MS-DOS</strong></td></tr>
      <tr><td><strong>單人多工 (Single-user, Multi-tasking)</strong></td><td>同一時間僅允許一位使用者登入，但背景可同時執行多項應用程式。</td><td><strong>Windows 10/11 家用版、macOS、Android、iOS</strong></td></tr>
      <tr><td><strong>多人多工 (Multi-user, Multi-tasking)</strong></td><td>允許多位使用者透過網路同時登入，且各自執行多項任務。</td><td><strong>Linux (Ubuntu, RedHat)、UNIX、Windows Server</strong></td></tr>
    </tbody>
  </table>

  <h4 class="sub-title">六大主流作業系統特性比較</h4>
  <table class="data-table">
    <thead>
      <tr><th>作業系統</th><th>開發維護者</th><th>是否開源 (Open Source)</th><th>適用設備</th><th>核心特色</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Windows</strong></td><td>微軟 (Microsoft)</td><td>否 (商業閉源)</td><td>PC、筆電、平板</td><td>市佔率最高、相容性佳、圖形介面友善</td></tr>
      <tr><td><strong>macOS</strong></td><td>蘋果 (Apple)</td><td>否 (閉源)</td><td>Mac 電腦、MacBook</td><td>Unix 為核心、注重多媒體影音與介面美感</td></tr>
      <tr><td><strong>Linux</strong></td><td>Linus Torvalds / 社群</td><td><span class="badge success">是 (自由開源)</span></td><td>伺服器、PC、嵌入式</td><td>衍生發行版極多 (Ubuntu, CentOS)，穩定免費</td></tr>
      <tr><td><strong>UNIX</strong></td><td>美國貝爾實驗室 (Bell Labs)</td><td>否</td><td>大型主機、工作站</td><td>以 C 語言撰寫，多人多工先驅，極度穩定</td></tr>
      <tr><td><strong>Android</strong></td><td>Google / 開放手機聯盟</td><td><span class="badge success">是 (開放原始碼)</span></td><td>智慧型手機、平板</td><td>基於 Linux 核心、開源彈性、硬體品牌眾多</td></tr>
      <tr><td><strong>iOS</strong></td><td>蘋果 (Apple)</td><td><span class="badge danger">否 (封閉系統)</span></td><td>iPhone、iPad (iPadOS)</td><td>僅限自家硬體、僅能在 App Store 官方審核下載</td></tr>
    </tbody>
  </table>
</div>
"""
            },
            {
                "id": "ch4-sec3",
                "title": "三、 電腦網路規模與涵蓋範圍",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">由小到大順序</span> 網路涵蓋地理範圍階層</div>
  <p><strong>涵蓋範圍規模排序：</strong><br>
  <code>個人網路 (PAN) &lt; 區域網路 (LAN) &lt; 都會網路 (MAN) &lt; 廣域網路 (WAN) &lt; 網際網路 (Internet)</code></p>
  <div class="grid-2">
    <div class="info-box">
      <strong>1. 個人網路 (PAN, Personal Area Network)</strong>
      <p>範圍：幾公尺內。以個人隨身裝置為主，如藍牙 (Bluetooth) 連接耳機、智慧手環。</p>
    </div>
    <div class="info-box">
      <strong>2. 區域網路 (LAN, Local Area Network)</strong>
      <p>範圍：幾十公尺至同一棟大樓、校園、辦公室內部。如學校電腦教室、公司內網、家用 Wi-Fi。</p>
    </div>
    <div class="info-box">
      <strong>3. 都會網路 (MAN, Metropolitan Area Network)</strong>
      <p>範圍：整個城市或市鎮行政區。如有線電視寬頻網路、城市公用 Wi-Fi。</p>
    </div>
    <div class="info-box">
      <strong>4. 廣域網路 (WAN, Wide Area Network)</strong>
      <p>範圍：跨縣市、跨國家、跨大洲。利用海底電纜、衛星連接不同城市的區域網路。</p>
    </div>
  </div>
</div>
"""
            },
            {
                "id": "ch4-sec4",
                "title": "四、 雲端運算三層架構模型 (IaaS vs PaaS vs SaaS)",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">經典披薩比喻</span> 雲端服務分工與責任劃分</div>
  <table class="data-table">
    <thead>
      <tr><th>雲端層級</th><th>全名</th><th>服務內容</th><th>典型代表實例</th><th>吃披薩比喻 (Pizza as a Service)</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>IaaS</strong></td>
        <td>基礎架構即服務<br>(Infrastructure as a Service)</td>
        <td>出租伺服器運算能力、虛擬機、網路頻寬、大容量雲端硬碟儲存空間。使用者需自己裝 OS 與程式。</td>
        <td>Amazon AWS EC2/S3、Google Cloud Compute Engine、微軟 Azure VM</td>
        <td><strong>買冷凍披薩回家自己烤：</strong>供應商提供食材，你自己準備烤箱、餐桌與飲料。</td>
      </tr>
      <tr>
        <td><strong>PaaS</strong></td>
        <td>平台即服務<br>(Platform as a Service)</td>
        <td>提供軟體開發、測試、部署的現成平台與環境 (含 OS、資料庫、中介軟體)，工程師只需專心寫程式碼。</td>
        <td>Google App Engine、Oracle Cloud Platform、Heroku、Firebase</td>
        <td><strong>外送披薩到家裡吃：</strong>店家把熱騰騰披薩做好送來，你只要準備餐桌和餐具即可開動。</td>
      </tr>
      <tr>
        <td><strong>SaaS</strong></td>
        <td>軟體即服務<br>(Software as a Service)</td>
        <td>終端應用軟體全部架設在雲端，使用者透過瀏覽器或App直接使用功能，不需維護任何程式。</td>
        <td>Google Docs、YouTube、LINE、Gmail、Office 365 網頁版、Dropbox</td>
        <td><strong>直接去披薩餐廳吃：</strong>完全不用動手做，店家包辦全部廚房、座位、服務與收拾。</td>
      </tr>
    </tbody>
  </table>
  <div class="tip-box">
    <strong>💡 考前必備知識點：</strong><br>
    大型雲端巨頭（如 Google、微軟、亞馬遜）具備雄厚實力，往往能夠<strong>同時</strong>提供 IaaS、PaaS 與 SaaS 全部三種層級的服務！
  </div>
</div>
"""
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
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">運作核心</span> 系統平台三大步驟與跨平台協同</div>
  <p>任何系統平台的基本運作流程皆為三步驟：<strong>輸入 (Input) ➔ 處理 (Processing) ➔ 輸出 (Output)</strong>。</p>
  <div class="tip-box">
    <strong>⚠️ 關鍵考點：</strong>這三個步驟<strong>不一定</strong>在單一裝置內完成！<br>
    例如以「手機查看 Google 地圖路況」為例：<br>
    • <strong>輸入：</strong>GPS 衛星定位、基地台傳輸訊號至手機。<br>
    • <strong>處理：</strong>由遠端 Google 雲端地圖伺服器進行大數據即時路況運算。<br>
    • <strong>輸出：</strong>將紅黃綠路況路線傳回手機螢幕呈現。這是由多個平台<strong>分工合作</strong>完成的！
  </div>

  <h4 class="sub-title">作業系統五大管理職責</h4>
  <ul class="styled-list">
    <li><strong>程序管理 (Process Management)：</strong>安排多工任務的排程順序，監控程式啟動、執行與結束。</li>
    <li><strong>記憶體管理 (Memory Management)：</strong>分配 RAM 空間，利用「虛擬記憶體 (Virtual Memory)」解決主記憶體不足問題。</li>
    <li><strong>檔案管理 (File Management)：</strong>將底層儲存裝置抽象化為目錄樹與檔案，提供統一的讀寫刪除介面。</li>
    <li><strong>輸出/輸入管理 (I/O Management)：</strong>利用佇列排存 (Spooling) 與緩衝區 (Buffer) 解決周邊設備與 CPU 速度差距。</li>
    <li><strong>系統保護與安全 (Protection & Security)：</strong>帳號密碼認證、存取權限控制 (ACL)、防止未授權操作與惡意攻擊。</li>
  </ul>
</div>
"""
            },
            {
                "id": "ch5-sec2",
                "title": "二、 行程狀態轉換模型 (Process State Transition)",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">經典理論</span> 行程 (Process) 的五種狀態</div>
  <p>當一個程式被載入記憶體準備執行時，就成為一個「行程 (Process)」。行程在生命週期中有五種狀態：</p>
  <table class="data-table">
    <thead>
      <tr><th>狀態名稱</th><th>英文</th><th>詳細說明</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>建立</strong></td><td>New</td><td>程式剛剛被載入，作業系統正在為其配置記憶體與資料結構。</td></tr>
      <tr><td><strong>就緒</strong></td><td>Ready</td><td>行程已準備好，萬事俱備，正在「等待被分配到 CPU」來執行。</td></tr>
      <tr><td><strong>執行</strong></td><td>Running</td><td>行程已經取得 CPU，指令正在被處理器實體執行中。</td></tr>
      <tr><td><strong>等待 / 阻塞</strong></td><td>Waiting / Blocked</td><td>行程因為等待某個事件發生（如等待使用者按鍵輸入、讀取硬碟或印表機 I/O 完成）而主動暫停執行。</td></tr>
      <tr><td><strong>結束</strong></td><td>Terminated</td><td>行程已完全執行完畢，作業系統回收其佔用的記憶體與資源。</td></tr>
    </tbody>
  </table>

  <h4 class="sub-title">常見工作排程演算法 (Scheduling Algorithms)</h4>
  <ul class="styled-list">
    <li><strong>先到先服務 (FCFS, First-Come, First-Served)：</strong>先抵達就緒佇列的工作先取得 CPU 服務，公平簡單，但若前面有長工作會拖慢後面。</li>
    <li><strong>最短工作優先 (SJF, Shortest Job First)：</strong>預估執行時間最短的工作優先執行，平均等待時間最短。<br>
    <span class="badge danger">⚠️ 致命缺點：可能發生「飢餓現象 (Starvation)」</span>——若一直有短工作插隊，長工作將永遠得不到 CPU 服務！</li>
    <li><strong>輪轉法 (RR, Round Robin)：</strong>專為分時多工作業系統設計，為每個工作分配固定時間片 (Time Slice)。時間片一到立刻換下一個工作輪流執行。</li>
  </ul>
</div>
"""
            },
            {
                "id": "ch5-sec3",
                "title": "三、 Windows 工作管理員實戰解析",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">必考工具</span> 工作管理員 (Task Manager)</div>
  <p>開啟工作管理員的黃金快捷鍵：<strong>Ctrl + Shift + Esc</strong> (或按 <strong>Ctrl + Alt + Delete</strong> 點選)。</p>
  <div class="grid-2">
    <div class="info-box success-border">
      <strong>✅ 工作管理員能看到 / 做到的事：</strong>
      <p>• 檢視當前所有「處理程序」的 CPU、記憶體、磁碟、網路使用量百分比。<br>
      • 查看硬體即時「效能」圖表 (CPU頻率、記憶體負載、GPU使用率)。<br>
      • 檢視「開機」啟動應用程式並進行停用。<br>
      • 強制「結束工作」，關閉當機沒反應的惡意或卡死程式。</p>
    </div>
    <div class="info-box danger-border">
      <strong>❌ 工作管理員「絕對看不到」的事 (考題最愛考)：</strong>
      <p>• <strong>瀏覽器網頁瀏覽紀錄 (Browsing History)</strong> —— 這是瀏覽器應用軟體自己內部的隱私資料，作業系統工作管理員無法調閱！</p>
    </div>
  </div>
</div>
"""
            },
            {
                "id": "ch5-sec4",
                "title": "四、 人工智慧 (AI) 體系與生成式 AI 未來趨勢",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">涵蓋關係</span> 人工智慧 ➔ 機器學習 ➔ 深度學習</div>
  <p><strong>三者包容階層關係：</strong><br>
  <code>人工智慧 (AI) ＞ 機器學習 (Machine Learning) ＞ 深度學習 (Deep Learning)</code></p>
  <div class="hierarchy-tree">
    <div class="tier t1">① 人工智慧 (AI, 廣義概念)：研究如何讓電腦模擬人類的思考、學習、推理與問題解決能力。</div>
    <div class="tier t3">② 機器學習 (ML, 核心方法)：讓電腦透過大量數據統計分析，自動找出規律與演算法，不需人類寫死規則。</div>
    <div class="tier t5">③ 深度學習 (DL, 最前沿技術)：以多層類神經網路 (Neural Networks) 模擬人腦神經突觸，在圖像辨識、語音與生成領域取得巨大突破。</div>
  </div>

  <h4 class="sub-title">熱門生成式 AI 工具分類</h4>
  <ul class="styled-list">
    <li><strong>文字聊天機器人 (Conversational AI)：</strong>ChatGPT (OpenAI)、Claude、Gemini。</li>
    <li><strong>AI 圖像生成工具 (Text-to-Image)：</strong>Midjourney、DALL-E 2 / 3、Stable Diffusion。</li>
    <li><strong>未來趨勢：</strong>邊緣運算 (Edge AI，在終端設備離線推論)、綠色節能運算、智慧物聯網 (AIoT)、量子運算。</li>
  </ul>
</div>
"""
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
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">終極對照</span> 辦公室四大功能對照表</div>
  <table class="data-table">
    <thead>
      <tr><th>軟體家族</th><th>文書處理 (Word Processing)</th><th>電子試算表 (Spreadsheet)</th><th>簡報設計 (Presentation)</th><th>資料庫管理 (Database)</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Microsoft Office</strong></td><td>Word</td><td>Excel</td><td>PowerPoint</td><td>Access</td></tr>
      <tr><td><strong>LibreOffice (自由開源)</strong></td><td><span class="badge success">Writer</span></td><td><span class="badge success">Calc</span></td><td><span class="badge success">Impress</span></td><td><span class="badge success">Base</span></td></tr>
      <tr><td><strong>OpenOffice (開源)</strong></td><td>Writer</td><td>Calc</td><td>Impress</td><td>Base</td></tr>
      <tr><td><strong>Google 雲端文件</strong></td><td>Google 文件 (Docs)</td><td>Google 試算表 (Sheets)</td><td>Google 簡報 (Slides)</td><td>—</td></tr>
      <tr><td><strong>Apple iWork (Mac/iOS)</strong></td><td>Pages</td><td>Numbers</td><td>Keynote</td><td>—</td></tr>
    </tbody>
  </table>
  <div class="tip-box">
    <strong>💡 記憶秘訣：</strong><br>
    LibreOffice / OpenOffice 的四天王必背：<strong>Writer (文) / Calc (算) / Impress (簡) / Base (資)</strong>！
  </div>
</div>
"""
            },
            {
                "id": "ch6-sec2",
                "title": "二、 點陣圖 vs 向量圖 & RGB vs CMYK",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">視覺基礎</span> 數位影像兩大類型深度比較</div>
  <table class="data-table">
    <thead>
      <tr><th>比較項目</th><th>點陣圖 (Bitmap / Raster Image)</th><th>向量圖 (Vector Graphic)</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>組成原理</strong></td><td>由一個個有顏色的像素點 (Pixel) 網格排列組合而成。</td><td>由數學公式定義的點、線條、弧度、曲線與填色組成。</td></tr>
      <tr><td><strong>放大縮小效果</strong></td><td><span class="badge danger">放大後會產生鋸齒狀與模糊失真 (馬賽克現象)</span></td><td><span class="badge success">無論放大縮小到任何倍率，始終保持絕對清晰平滑不失真</span></td></tr>
      <tr><td><strong>色彩與層次感</strong></td><td>色彩層次豐富逼真，適合呈現細膩的真實世界照片。</td><td>色彩純度高、色塊分明，適合商標 Logo、字型、卡通圖標。</td></tr>
      <tr><td><strong>常見副檔名</strong></td><td><code>.jpg</code>, <code>.png</code>, <code>.gif</code>, <code>.bmp</code>, <code>.webp</code></td><td><code>.svg</code>, <code>.ai</code>, <code>.cdr</code>, <code>.eps</code></td></tr>
      <tr><td><strong>主流代表軟體</strong></td><td>Adobe Photoshop, PhotoImpact, GIMP</td><td>Adobe Illustrator, CorelDRAW, Inkscape</td></tr>
    </tbody>
  </table>

  <h4 class="sub-title">色彩模式比較：RGB vs CMYK</h4>
  <div class="grid-2">
    <div class="info-box">
      <strong>RGB 色彩模式 (加法混色)</strong>
      <p>• <strong>三原色：</strong>紅 (Red)、綠 (Green)、藍 (Blue)。<br>
      • <strong>原理：</strong>光線疊加，數值越大顏色越亮，三色全部疊加為<strong>白色</strong>。<br>
      • <strong>應用：</strong>發光顯示設備（手機螢幕、電腦液晶螢幕、電視投影機）。</p>
    </div>
    <div class="info-box">
      <strong>CMYK 色彩模式 (減法混色)</strong>
      <p>• <strong>四色油墨：</strong>青 (Cyan)、洋紅 (Magenta)、黃 (Yellow)、黑 (blacK)。<br>
      • <strong>原理：</strong>顏料吸光反射，四色全部混和疊加為<strong>黑色</strong>。<br>
      • <strong>應用：</strong>紙張實體印刷品（彩色印表機、海報、書籍刊物）。</p>
    </div>
  </div>
</div>
"""
            },
            {
                "id": "ch6-sec3",
                "title": "三、 常見多媒體軟體分類一覽表",
                "content": """
<div class="concept-card">
  <div class="concept-header"><span class="tag">應用定位</span> 依用途選對工具軟體</div>
  <table class="data-table">
    <thead>
      <tr><th>功能領域</th><th>代表軟體</th><th>主要用途與特色</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>相片編修與影像處理</strong></td><td>Adobe Photoshop, PhotoImpact, GIMP</td><td>照片修瑕美白、去背、濾鏡調色、合成特效。</td></tr>
      <tr><td><strong>向量繪圖與標誌設計</strong></td><td>Adobe Illustrator, CorelDRAW</td><td>LOGO 商標設計、海報排版、向量插畫。</td></tr>
      <tr><td><strong>音訊錄音與後製剪輯</strong></td><td>Audacity, Adobe Audition</td><td>歌聲後製、降噪、剪輯音樂片段作為手機鈴聲。</td></tr>
      <tr><td><strong>視訊剪輯與電影特效</strong></td><td>Adobe Premiere Pro, 威力導演, 會聲會影, 剪映</td><td>影片剪接、上字幕、短影音合成、視訊特效。</td></tr>
      <tr><td><strong>2D / 3D 動畫與建模</strong></td><td>3ds Max, Maya, Blender, SketchUp, Adobe Animate</td><td>3D 立體模型製作、3D 列印模型輸出、立體動畫電影。</td></tr>
      <tr><td><strong>多媒體影音播放器</strong></td><td>PotPlayer, VLC, GOM Player, Windows Media Player</td><td>純粹播放影音檔案，<strong>不具備</strong>專業修圖或建模功能。</td></tr>
    </tbody>
  </table>
</div>
"""
            }
        ]
    }
}

# 50 High-Yield Flashcards
flashcards = [
    {"ch": 3, "q": "電腦硬體五大單元包含哪些？其中中央處理單元 (CPU) 由哪兩個單元合稱？", "a": "五大單元：控制單元 (CU)、算術邏輯單元 (ALU)、記憶單元 (MU)、輸入單元 (IU)、輸出單元 (OU)。\nCPU = CU + ALU（內部亦包含暫存器 Register）。", "tag": "五大單元"},
    {"ch": 3, "q": "SRAM 與 DRAM 的三大核心差別是什麼？各自的實際應用為何？", "a": "1. 元件：SRAM 為正反器；DRAM 為電容。\n2. 充電：SRAM 不需充電；DRAM 需週期性充電 (Refresh)。\n3. 速度與成本：SRAM 速度極快但成本昂貴；DRAM 成本便宜容量大。\n應用：SRAM 做為「快取 Cache」；DRAM 做為「主記憶體 RAM」。", "tag": "RAM分類"},
    {"ch": 3, "q": "CPU 機器週期 (Machine Cycle) 的四大步驟順序為何？", "a": "1. 擷取 (Fetch) ➔ 2. 解碼 (Decode) ➔ 3. 執行 (Execute) ➔ 4. 儲存 (Store / Writeback)。\n前兩步為指令週期 (I-Time)，後兩步為執行週期 (E-Time)。", "tag": "CPU運作"},
    {"ch": 3, "q": "程式計數器 (PC) 與指令暫存器 (IR) 各存放什麼？", "a": "• 程式計數器 (PC)：存放「下一個」即將執行的指令之記憶體位址。\n• 指令暫存器 (IR)：存放「目前正在執行」的指令本體。", "tag": "暫存器"},
    {"ch": 3, "q": "儲存設備速度由快到慢排序？(暫存器、SRAM、DRAM、SSD、HDD)", "a": "暫存器 (Register) ＞ 快取 (Cache / SRAM) ＞ 主記憶體 (DRAM) ＞ 固態硬碟 (SSD) ＞ 傳統硬碟 (HDD)。", "tag": "記憶階層"},
    {"ch": 3, "q": "為什麼固態硬碟 (SSD) 不需要也不建議進行「磁碟重組」？", "a": "SSD 是利用快閃記憶體晶片電子定址讀取，沒有機械手臂尋道延遲，資料零散完全不影響讀取速度！進行磁碟重組反而會增加大量不必要的抹寫次數，消耗晶片壽命。", "tag": "儲存裝置"},
    {"ch": 3, "q": "什麼是「熱插拔 (Hot-plug)」？舉出一個支援熱插拔的介面。", "a": "熱插拔是指設備在「主機開機通電運作中」即可直接安全插入或拔除，不需先將電腦關機。例如 USB 隨身碟、Thunderbolt。", "tag": "連接埠"},
    {"ch": 3, "q": "衡量 CPU 效能的指標 MIPS 代表什麼意思？", "a": "Million Instructions Per Second，代表 CPU 每秒鐘能執行的百萬指令數量（I 代表 Instruction）。", "tag": "效能指標"},
    {"ch": 3, "q": "「64 位元電腦」中的 64 位元代表什麼意思？", "a": "代表 CPU 內部的一般用途暫存器 (Register) 寬度或資料匯流排每次能同時處理 64 個位元 (bits) 的資料。", "tag": "電腦規格"},
    {"ch": 3, "q": "悠遊卡票卡最可能是利用哪一種記憶體晶片儲存資料？", "a": "EEPROM (電子抹除式可程式化唯讀記憶體)，具備非揮發性（斷電資料不遺失）且可透過電子訊號多次抹除寫入。", "tag": "記憶體種類"},
    {"ch": 3, "q": "印表機規格中 dpi 與 ppm 各代表什麼？", "a": "• dpi (Dots Per Inch)：每英吋列印點數，代表「列印解析度 / 精細度」。\n• ppm (Pages Per Minute)：每分鐘可列印頁數，代表「列印速度」。", "tag": "印表機"},
    {"ch": 3, "q": "智慧型手機尺寸標示 6.7 吋，指的是螢幕的哪一部分長度？", "a": "螢幕顯示面板的「對角線長度」（1 英吋 = 2.54 公分）。", "tag": "螢幕規格"},
    
    {"ch": 4, "q": "系統軟體與應用軟體的核心差別？各自包含哪些子類？", "a": "• 系統軟體：負責管理與支援硬體運作。包含作業系統 (OS)、公用程式 (Utilities)、語言翻譯程式、驅動程式。\n• 應用軟體：為了解決使用者特定工作或娛樂需求而設計。包含套裝軟體與專案開發軟體。", "tag": "軟體分類"},
    {"ch": 4, "q": "套裝軟體 vs 專案開發軟體的定義與實例？", "a": "• 套裝軟體：為廣大共通需求開發，市面公開銷售。如 MS Office, Photoshop。\n• 專案開發軟體：為特定機關組織量身客製。如藏壽司自動點餐系統、大臺北公車動態系統、國稅局報稅軟體、校務行政系統。", "tag": "軟體分類"},
    {"ch": 4, "q": "單人多工 vs 多人多工作業系統差別？各自代表 OS 為何？", "a": "• 單人多工：同一時間由一人操作，但可同時執行多個程式。如 Windows 11 家用版、macOS、Android、iOS。\n• 多人多工：允許多人同時連線登入各自執行多項任務。如 Linux、UNIX、Windows Server。", "tag": "OS分類"},
    {"ch": 4, "q": "Linux 為什麼會有 Ubuntu、RedHat、Fedora 等眾多版本？", "a": "因為 Linux 是「開放原始碼 (Open Source)」軟體，全球開發者皆可自由取得源碼、修改、客製並重新發行。", "tag": "開源軟體"},
    {"ch": 4, "q": "電腦網路地理涵蓋範圍由大到小的正確順序？", "a": "網際網路 (Internet) ＞ 廣域網路 (WAN) ＞ 都會網路 (MAN) ＞ 區域網路 (LAN) ＞ 個人網路 (PAN)。", "tag": "網路範圍"},
    {"ch": 4, "q": "辦公室或校園同一棟大樓內的網路屬於哪一種？", "a": "區域網路 (LAN, Local Area Network)。", "tag": "網路範圍"},
    {"ch": 4, "q": "雲端服務三層架構 IaaS、PaaS、SaaS 各自代表什麼與實例？", "a": "• IaaS (基礎架構即服務)：租用硬體主機與雲端硬碟 (AWS S3/EC2, GCP Compute)。\n• PaaS (平台即服務)：提供開發環境與平台 (Google App Engine, Heroku)。\n• SaaS (軟體即服務)：直接線上使用終端軟體 (Google Docs, LINE, YouTube)。", "tag": "雲端運算"},
    {"ch": 4, "q": "大型雲端巨頭（如 Google, 微軟, 亞馬遜）能否同時提供 IaaS、PaaS、SaaS？", "a": "能！大型雲端公司皆具備雄厚實力，通常能同時提供機房虛擬機 (IaaS)、開發平台 (PaaS) 與豐富的線上應用軟體 (SaaS)。", "tag": "雲端運算"},
    {"ch": 4, "q": "磁碟清理與磁碟重組工具歸屬於哪一類軟體？", "a": "屬於「系統軟體」中的「公用程式 (Utility)」。", "tag": "軟體分類"},
    {"ch": 4, "q": "編譯器 (Compiler) 屬於系統軟體還是應用軟體？", "a": "屬於「系統軟體」中的「語言翻譯程式」。", "tag": "軟體分類"},

    {"ch": 5, "q": "系統平台的基本運作流程包含哪三大步驟？是否必須在同一裝置內完成？", "a": "輸入 (Input) ➔ 處理 (Processing) ➔ 輸出 (Output)。\n不一定在單一裝置完成！常由多個終端與雲端伺服器跨平台協同完成 (如 Google Maps 查路況)。", "tag": "平台流程"},
    {"ch": 5, "q": "作業系統中行程 (Process) 的五種狀態是哪五個？", "a": "1. 建立 (New)\n2. 就緒 (Ready)\n3. 執行 (Running)\n4. 等待 / 阻塞 (Waiting / Blocked)\n5. 結束 (Terminated)", "tag": "行程狀態"},
    {"ch": 5, "q": "哪一種排程演算法最容易引發「飢餓現象 (Starvation)」？為什麼？", "a": "最短工作優先 (SJF, Shortest Job First)。\n因為若一直有執行時間極短的新工作插隊，耗時較長的工作將永遠輪不到 CPU 執行。", "tag": "排程演算法"},
    {"ch": 5, "q": "多工作業系統中的「輪轉法 (Round Robin)」如何運作？", "a": "系統為就緒佇列中的每個工作分配一個固定的「時間片 (Time Slice)」，各工作輪流使用 CPU，時間一到就被強制換下一位，兼顧公平與即時性。", "tag": "排程演算法"},
    {"ch": 5, "q": "Windows 工作管理員快捷鍵為何？不能用來查看什麼？", "a": "快捷鍵：Ctrl + Shift + Esc 或 Ctrl + Alt + Delete。\n能查看處理程序、效能、開機啟動等；「無法」檢視瀏覽器的網頁瀏覽歷史紀錄！", "tag": "工作管理員"},
    {"ch": 5, "q": "多份列印文件依送出先後依序排隊列印，是作業系統哪項管理功能？", "a": "輸出∕輸入管理 (I/O Management) 的排存佇列 (Spooling) 機制。", "tag": "OS管理"},
    {"ch": 5, "q": "人工智慧 (AI)、機器學習 (ML)、深度學習 (DL) 的涵蓋關係？", "a": "人工智慧 (AI) ＞ 機器學習 (ML) ＞ 深度學習 (DL)。深度學習是機器學習的分支，機器學習是人工智慧的核心分支。", "tag": "AI架構"},
    {"ch": 5, "q": "ChatGPT 與 Midjourney 各屬於哪一種生成式 AI 應用？", "a": "• ChatGPT：文字對話聊天機器人 (Conversational NLP)。\n• Midjourney：文字生成圖片工具 (Text-to-Image)。", "tag": "AI應用"},

    {"ch": 6, "q": "LibreOffice 的四套核心辦公軟體名稱與對應功能？", "a": "• Writer：文書處理軟體 (對應 Word)\n• Calc：電子試算表軟體 (對應 Excel)\n• Impress：簡報設計軟體 (對應 PowerPoint)\n• Base：資料庫管理軟體 (對應 Access)", "tag": "辦公軟體"},
    {"ch": 6, "q": "點陣圖 (Bitmap) 與向量圖 (Vector) 的本質差異與放大特點？", "a": "• 點陣圖：由像素點 (Pixel) 組成，色彩豐富逼真，但放大會產生鋸齒模糊 (失真)。如 JPG, PNG, GIF。\n• 向量圖：由數學公式幾何線條組成，放大縮小永不失真，適合 LOGO 與文字。如 SVG, AI。", "tag": "影像處理"},
    {"ch": 6, "q": "螢幕顯示與彩色印刷各自使用哪種色彩模式？混色原理為何？", "a": "• 螢幕顯示：RGB (紅綠藍)，加法混色，全部疊加為白色。\n• 彩色印刷：CMYK (青、洋紅、黃、黑)，減法混色，全部疊加為黑色。", "tag": "色彩模式"},
    {"ch": 6, "q": "Audacity 與 Photoshop 各自適合處理什麼媒體素材？", "a": "• Audacity：音訊剪輯、錄音、歌聲特效後製。\n• Photoshop：點陣圖相片編修、瑕疵美化、影像合成。", "tag": "多媒體軟體"},
    {"ch": 6, "q": "製作皮克斯 3D 立體動畫電影，適合使用哪一類軟體？舉兩款知名軟體。", "a": "3D 建模與動畫軟體。例如 3ds Max、Maya 或 Blender。", "tag": "3D動畫"}
]

# 60 Glossary items
glossary = [
    {"term": "ALU", "en": "Arithmetic & Logic Unit", "ch": 3, "def": "算術邏輯單元，負責電腦中所有的四則運算（加減乘除）與邏輯比較判斷（AND、OR、比大小）。"},
    {"term": "CU", "en": "Control Unit", "ch": 3, "def": "控制單元，電腦的大腦中樞，負責從記憶體擷取指令、解碼並指揮協調各單元運作。"},
    {"term": "CPU", "en": "Central Processing Unit", "ch": 3, "def": "中央處理單元，由 CU、ALU 與內部暫存器組成，是執行程式碼的核心處理器。"},
    {"term": "SRAM", "en": "Static RAM", "ch": 3, "def": "靜態隨機存取記憶體，以正反器儲存，不需充電更新，速度極快但造價昂貴，常用於快取記憶體 (Cache)。"},
    {"term": "DRAM", "en": "Dynamic RAM", "ch": 3, "def": "動態隨機存取記憶體，以電容儲存，需週期性充電 (Refresh)，容量大且便宜，常用作主記憶體。"},
    {"term": "ROM", "en": "Read-Only Memory", "ch": 3, "def": "唯讀記憶體，具非揮發性，斷電後資料不遺失，用來存放開機韌體 BIOS/UEFI。"},
    {"term": "SSD", "en": "Solid State Disk", "ch": 3, "def": "固態硬碟，以快閃記憶體晶片儲存資料，抗震、零噪音且讀寫極快，嚴禁進行磁碟重組。"},
    {"term": "HDD", "en": "Hard Disk Drive", "ch": 3, "def": "傳統機械硬碟，靠馬達轉動磁盤與機械讀寫頭進行尋道讀寫。"},
    {"term": "MIPS", "en": "Million Instructions Per Second", "ch": 3, "def": "衡量 CPU 運算速度的指標，代表每秒鐘能執行多少百萬條指令。"},
    {"term": "熱插拔", "en": "Hot Swapping", "ch": 3, "def": "在電腦主機開機通電運作時，即可直接插入或拔除周邊設備而不需關機。"},
    {"term": "dpi", "en": "Dots Per Inch", "ch": 3, "def": "每英吋點數，用來衡量印表機或掃描器的輸出解析度與精緻度。"},
    {"term": "ppm", "en": "Pages Per Minute", "ch": 3, "def": "每分鐘列印頁數，用來衡量印表機列印的速度。"},
    {"term": "機器週期", "en": "Machine Cycle", "ch": 3, "def": "CPU 執行一條指令的四步驟流程：擷取 (Fetch) ➔ 解碼 (Decode) ➔ 執行 (Execute) ➔ 儲存 (Store)。"},
    {"term": "程式計數器", "en": "Program Counter (PC)", "ch": 3, "def": "CPU 內部暫存器，存放下一個即將被執行的指令之記憶體位址。"},
    {"term": "指令暫存器", "en": "Instruction Register (IR)", "ch": 3, "def": "CPU 內部暫存器，存放目前正在被解碼與執行的指令本體。"},
    {"term": "作業系統", "en": "Operating System (OS)", "ch": 4, "def": "最核心的系統軟體，作為使用者、應用程式與硬體之間的溝通橋樑，負責管理所有軟硬體資源。"},
    {"term": "公用程式", "en": "Utility Software", "ch": 4, "def": "輔助維護、管理與提升電腦效能的系統軟體，如磁碟清理、磁碟重組工具、防毒軟體。"},
    {"term": "套裝軟體", "en": "Commercial Off-The-Shelf", "ch": 4, "def": "針對廣大使用者共通需求設計並公開銷售的標準軟體，如 MS Office、Photoshop。"},
    {"term": "專案開發軟體", "en": "Custom Software", "ch": 4, "def": "針對特定企業或機構的專屬業務需求量身訂做客製化的軟體，如藏壽司點餐管理系統。"},
    {"term": "IaaS", "en": "Infrastructure as a Service", "ch": 4, "def": "基礎架構即服務，出租運算能力、伺服器主機與雲端硬碟儲存空間 (如 AWS S3, GCP Compute)。"},
    {"term": "PaaS", "en": "Platform as a Service", "ch": 4, "def": "平台即服務，提供完整的應用程式開發、測試與託管環境 (如 Google App Engine, Firebase)。"},
    {"term": "SaaS", "en": "Software as a Service", "ch": 4, "def": "軟體即服務，透過瀏覽器或App直接使用架設於雲端的應用軟體 (如 Google 文件, LINE)。"},
    {"term": "LAN", "en": "Local Area Network", "ch": 4, "def": "區域網路，涵蓋範圍在幾十公尺至同一棟大樓或校園內部的私有網路。"},
    {"term": "WAN", "en": "Wide Area Network", "ch": 4, "def": "廣域網路，涵蓋範圍跨越城市、國家或大洲的龐大網路，如跨國企業內部網路。"},
    {"term": "開源軟體", "en": "Open Source Software", "ch": 4, "def": "公開程式原始碼，允許全球使用者自由閱讀、修改、強化並散布的軟體 (如 Linux)。"},
    {"term": "行程", "en": "Process", "ch": 5, "def": "載入記憶體中正在執行或等待執行的程式實體，具有生命週期與狀態轉換。"},
    {"term": "FCFS", "en": "First-Come, First-Served", "ch": 5, "def": "先到先服務排程演算法，依照工作進入就緒佇列的先後順序依序指派 CPU。"},
    {"term": "SJF", "en": "Shortest Job First", "ch": 5, "def": "最短工作優先排程演算法，最快完成的工作優先執行，但耗時長的工作易發生飢餓現象。"},
    {"term": "飢餓現象", "en": "Starvation", "ch": 5, "def": "在排程中因低優先級或長工作持續被短工作插隊，導致長期無法取得 CPU 資源執行的現象。"},
    {"term": "輪轉法", "en": "Round Robin (RR)", "ch": 5, "def": "分時多工排程演算法，為每個行程配置固定的時間片 (Time Slice)，輪流分時執行。"},
    {"term": "工作管理員", "en": "Task Manager", "ch": 5, "def": "Windows 內建系統管理工具 (Ctrl+Shift+Esc)，可監控處理程序、效能與開機啟動，但無法看瀏覽紀錄。"},
    {"term": "機器學習", "en": "Machine Learning (ML)", "ch": 5, "def": "人工智慧的核心分支，透過大量數據讓演算法自主學習規律並進行預測與分類。"},
    {"term": "深度學習", "en": "Deep Learning (DL)", "ch": 5, "def": "機器學習的子領域，利用多層類神經網路模擬人腦，在電腦視覺與自然語言領域表現卓越。"},
    {"term": "點陣圖", "en": "Bitmap / Raster", "ch": 6, "def": "由像素 (Pixel) 陣列組成的影像，色彩層次豐富，但放大後會產生鋸齒與模糊失真。"},
    {"term": "向量圖", "en": "Vector Graphic", "ch": 6, "def": "由數學公式與幾何線條定義的圖形，無論放大縮小皆保持平滑清晰不失真，如 SVG。"},
    {"term": "RGB", "en": "Red Green Blue", "ch": 6, "def": "光的三原色加法混色模式，應用於電腦螢幕、手機螢幕等自發光顯示設備。"},
    {"term": "CMYK", "en": "Cyan Magenta Yellow Black", "ch": 6, "def": "四色印刷減法混色模式，應用於彩色印表機與實體紙本印刷品。"},
    {"term": "Audacity", "en": "Audacity", "ch": 6, "def": "知名的免費開源數位音訊錄製與編輯軟體，常用於人聲後製、降噪與剪輯手機鈴聲。"},
    {"term": "Photoshop", "en": "Adobe Photoshop", "ch": 6, "def": "業界標準專業點陣圖影像處理軟體，專精照片修飾、濾鏡調色與多圖層合成。"}
]

# Write data.js
with open('data.js', 'w', encoding='utf-8') as f:
    f.write("// 數位科技概論（數概/計概）全單元知識庫與題庫數據\n")
    f.write("const QUESTIONS_DATA = " + json.dumps(questions, ensure_ascii=False, indent=2) + ";\n\n")
    f.write("const NOTES_DATA = " + json.dumps(notes, ensure_ascii=False, indent=2) + ";\n\n")
    f.write("const FLASHCARDS_DATA = " + json.dumps(flashcards, ensure_ascii=False, indent=2) + ";\n\n")
    f.write("const GLOSSARY_DATA = " + json.dumps(glossary, ensure_ascii=False, indent=2) + ";\n\n")

print("data.js successfully generated!")
