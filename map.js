const Cesium = window.Cesium;
if (!Cesium) throw new Error("Cesium could not load. Check your internet connection.");

// STEP 1: paste your own Cesium ion token between the quotation marks.
const publicToken = window.DADAOCHENG_CESIUM_TOKEN;
if (!publicToken || publicToken === "YOUR_ACCESS_TOKEN") throw new Error("The map owner needs to configure the public Cesium token in config.js.");
Cesium.Ion.defaultAccessToken = publicToken;

// Optional: paste exported project data here for a published copy.
const EMBEDDED_PROJECT = window.DADAOCHENG_PROJECT || {};

const COLORS = {
  "Southern Fujian": "#ef5350", "Western Colonial": "#438fe5",
  "Baroque": "#eab54b", "Eclectic Chinese-Western": "#26c6b5",
  "Early Modernism": "#a78bfa", "Japanese-influenced": "#f28b45"
};
// Project categories are teaching categories, not exclusive heritage classifications.
const BUILDINGS = 
[
  {
    "id": "wang",
    "name": "Wang Tea Taipei",
    "chinese": "有記茶行（王有記茶行）",
    "styles": [
      "Southern Fujian"
    ],
    "address": "臺北市大同區重慶北路二段64巷26號",
    "kind": "Tea shop and refining factory",
    "date": "Business founded 1890; factory at this site from 1949",
    "history": "The family tea enterprise developed a refining and export business and later established its factory at this address. Its compound retains evidence of traditional shop-house planning and later adaptations.",
    "mix": "Minnan influence is strongest in the deep plan and courtyards; the front brick upper floor is Western-influenced.",
    "sources": [
      "https://wangtea.com.tw/introduction",
      "https://tcmb.culture.tw/zh-tw/detail?id=463821&indexCode=Culture_Place",
      "https://tcmb.culture.tw/zh-tw/detail?id=292636&indexCode=Culture_Object"
    ],
    "features": [
      {
        "name": "Traditional deep plan (長形街屋)",
        "detail": "Successive building sections extend from the entrance toward the rear."
      },
      {
        "name": "Courtyards (天井)",
        "detail": "Two open spaces between building sections admit air and light."
      },
      {
        "name": "Brick front building (磚造洋樓)",
        "detail": "The two-storey street-facing portion displays a Western-influenced brick composition."
      },
      {
        "name": "Timber doors and windows (木門窗)",
        "detail": "Look in the rear sections for surviving wooden joinery."
      },
      {
        "name": "Wooden staircase (木樓梯)",
        "detail": "The rear building preserves timber circulation elements."
      },
      {
        "name": "Mixed-use factory layout (住商工混合)",
        "detail": "The processing spaces reveal the adaptation of a domestic-commercial compound to tea production."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "lin",
    "name": "Linwuhu Main Building (Lin Family Ancestral House)",
    "chinese": "林五湖祖厝（林五湖古厝）",
    "styles": [
      "Southern Fujian"
    ],
    "address": "臺北市大同區迪化街一段156號",
    "kind": "Historic family shophouse and residence",
    "date": "1851 (traditional dating)",
    "history": "Lin Lantian established a group of early shophouses at this location. The traditional dwelling combined trade, family life and storage.",
    "mix": "A representative Minnan plan; do not assume a Western ornamental facade belongs to this house rather than its neighbor.",
    "sources": [
      "https://pwd.gov.taipei/news_content.aspx?n=5c3c29c78077c93e&s=75e1722ab7323206&sms=72544237bbe4c5f6",
      "https://tcmb.culture.tw/zh-tw/detail?id=20060517000003&indexCode=BOCH_CountryCulture_12"
    ],
    "features": [
      {
        "name": "Sloping tiled roof (斜瓦屋頂)",
        "detail": "The pitched roof sheds rain and recalls traditional Minnan construction."
      },
      {
        "name": "Three successive halls (三進)",
        "detail": "The front, middle and rear spaces historically served different household and commercial purposes."
      },
      {
        "name": "Two courtyards (兩院)",
        "detail": "Open-air spaces between halls improve ventilation and daylight."
      },
      {
        "name": "Double-height hall (樓井)",
        "detail": "The middle building incorporates a tall interior space for reception and family use."
      },
      {
        "name": "Rear storage section (後進倉庫)",
        "detail": "The rear accommodated goods and historically supported trade near the river."
      },
      {
        "name": "Traditional timber fabric (木構)",
        "detail": "Wooden construction and joinery are characteristic elements to inspect in the surviving interior."
      }
    ],
    "review": "",
    "coords": [
      121.5096729,
      25.0579048,
      30
    ]
  },
  {
    "id": "yeh",
    "name": "Yehjinfa Rice Story Museum",
    "chinese": "大稻埕葉晉發商號（葉晋發）",
    "styles": [
      "Southern Fujian"
    ],
    "address": "臺北市大同區迪化街一段296號",
    "kind": "Former rice shop, mill, warehouse and home; cultural venue",
    "date": "Early 1900s; acquired by Yeh family in 1923",
    "history": "The rice business developed here after the family acquired the property. The building has been adapted for cultural and visitor uses while preserving evidence of milling and domestic life.",
    "mix": "Chinese shophouse planning mixes with Japanese-period construction and a Western-style street frontage; the operator describes Chinese and Japanese influences.",
    "sources": [
      "https://www.yeh1923.com/%E9%97%9C%E6%96%BC%E8%91%89%E6%99%8B%E7%99%BC",
      "https://www.tcooc.gov.taipei/cp.aspx?n=A45E901BC1A8C1DD&s=C91AA619D7E40C46",
      "https://www.shoppingdesign.com.tw/post/view/1349"
    ],
    "features": [
      {
        "name": "Three-bay frontage (三開間)",
        "detail": "The broad front is divided into three bays."
      },
      {
        "name": "Two successive sections (二進)",
        "detail": "The building extends through two principal sections behind the frontage."
      },
      {
        "name": "Three-storey massing (三層樓)",
        "detail": "Vertical separation supports commercial and domestic activities."
      },
      {
        "name": "Rice milling space (土壟間)",
        "detail": "The former production zone illustrates the industrial function of the building."
      },
      {
        "name": "Warehouse and domestic rooms (倉庫與住家)",
        "detail": "Storage and living areas are arranged within the same property."
      },
      {
        "name": "Timber structure (木構)",
        "detail": "Surviving wood elements are part of the traditional building fabric."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "backer",
    "name": "Backer House",
    "chinese": "貝殼好室（迪化街155號店屋）",
    "styles": [
      "Southern Fujian"
    ],
    "address": "臺北市大同區迪化街一段155號",
    "kind": "Historic shophouse; cafe and curated retail space",
    "date": "Historic building; exact construction year not confirmed",
    "history": "The old shophouse has been rehabilitated through Taipei’s historic-building reuse program and adapted for a cafe and product exhibition space.",
    "mix": "The retained Minnan spatial form contrasts with the contemporary interior fit-out.",
    "sources": [
      "https://www.opentaipei.org/house/2025BackerHouse",
      "https://travel.taipei/zh-tw/news/details/36039"
    ],
    "features": [
      {
        "name": "Single-bay plan (一坎)",
        "detail": "A narrow street frontage leads into a long interior."
      },
      {
        "name": "Two building sections (二落)",
        "detail": "Two principal volumes form the deep shophouse."
      },
      {
        "name": "Two connecting passages (二過水)",
        "detail": "Covered transitions connect sections while maintaining the internal layout."
      },
      {
        "name": "Pitched tiled roof (斜瓦屋頂)",
        "detail": "Traditional clay tiles cover the sloping roof."
      },
      {
        "name": "Sheltered arcade (亭仔腳)",
        "detail": "The front eaves protect pedestrians and the entrance."
      },
      {
        "name": "Carved stair handrail (樓梯扶手)",
        "detail": "Decorative joinery on the stair demonstrates craft detail."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "watson",
    "name": "A.S. Watson Building",
    "chinese": "屈臣氏大藥房",
    "styles": [
      "Western Colonial"
    ],
    "address": "臺北市大同區迪化街一段34號",
    "kind": "Former Western-medicine trading shophouse; reused commercial building",
    "date": "Japanese colonial period",
    "history": "The historic pharmacy was associated with imported Western medicines. Its surviving decorative street facade is a major Dihua Street landmark.",
    "mix": "Your Western Colonial category overlaps with the documented Baroque-inspired facade and Chinese auspicious ornament.",
    "sources": [
      "https://www.travel.taipei/zh-tw/pictorial/article/46646",
      "https://trip.writers.idv.tw/2005/11/blog-post_07.html"
    ],
    "features": [
      {
        "name": "Decorative facade (牌樓立面)",
        "detail": "The tall street-facing screen is the main visual focus of the shophouse."
      },
      {
        "name": "Historic pharmacy lettering (屈臣氏)",
        "detail": "The Chinese business name is incorporated into the front ornament."
      },
      {
        "name": "Dragon motif (龍紋)",
        "detail": "The facade relief uses Chinese auspicious imagery."
      },
      {
        "name": "Qilin motif (麒麟紋)",
        "detail": "The mythical animal is another locally meaningful ornament."
      },
      {
        "name": "Tower emblem (塔形圖案)",
        "detail": "The historic trade emblem combines the tower with auspicious creatures."
      },
      {
        "name": "Vertical commercial frontage (高聳店面)",
        "detail": "The multilevel facade advertises a prosperous business in the street."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "chen",
    "name": "Chen Tian-lai Residence",
    "chinese": "陳天來故居（錦記茶行）",
    "styles": [
      "Baroque",
      "Western Colonial"
    ],
    "address": "臺北市大同區貴德街73號",
    "kind": "Former tea merchant residence, trading and reception house",
    "date": "1920s",
    "history": "Chen Tian-lai, a tea merchant, used the building for commerce, entertaining clients and family life. The large residence demonstrates Dadaocheng’s tea-trade prosperity.",
    "mix": "Baroque Revival is its primary map color; Western classical, Gothic and local Chinese garden traditions also occur. It appears in both requested filters.",
    "sources": [
      "https://tcmb.culture.tw/zh-tw/detail?id=20061215000001&indexCode=BOCH_CountryCulture_11",
      "https://web.customs.gov.tw/museum/singlehtml/732ae755aca44c75b229bdf971190b55?cntId=eea343efabc644888c889b3f768f8424",
      "https://www.feg.com.tw/tw/news/news_detail.aspx?id=10116",
      "https://culture.gov.taipei/News_Content.aspx?n=63F36AA6E434AD08&s=EF27F97A08924183&sms=78D644F2755ACCAA"
    ],
    "features": [
      {
        "name": "Central block and side towers (中央主體與衛塔)",
        "detail": "The balanced front composition creates a monumental appearance."
      },
      {
        "name": "Classical columns (古典柱式)",
        "detail": "The exterior borrows the vocabulary of European classical architecture."
      },
      {
        "name": "Large arched arcade (大拱廊)",
        "detail": "The front arches add depth and rhythm."
      },
      {
        "name": "Garlands and brackets (垂花與托架)",
        "detail": "Relief decoration emphasizes the Baroque-inspired frontage."
      },
      {
        "name": "Medallion ornaments (勳飾)",
        "detail": "Decorative emblems enhance the prestige of the residence."
      },
      {
        "name": "Chinese garden (漢式庭園)",
        "detail": "The historic rockery and pond reflect local garden and feng-shui traditions, unlike the European exterior."
      }
    ],
    "review": "",
    "coords": [
      121.5084909,
      25.0560091,
      33
    ]
  },
  {
    "id": "lee_mem",
    "name": "Lee Chun-sheng Memorial Church",
    "chinese": "李春生紀念基督長老教會（大稻埕郵便電信支局）",
    "styles": [
      "Western Colonial"
    ],
    "address": "臺北市大同區貴德街44號",
    "kind": "Presbyterian church; former post and telegraph office",
    "date": "Post office 1903–1923; substantially rebuilt 1980–1981",
    "history": "The former office was donated for religious use to commemorate Lee Chun-sheng, a major tea-trade figure. Later renovations altered substantial parts of the building.",
    "mix": "Western-derived institutional architecture and Christian worship space; distinguish original fabric from later remodeling.",
    "sources": [
      "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=356"
    ],
    "features": [
      {
        "name": "Paired oculus windows (牛眼窗)",
        "detail": "The front circular windows with acanthus ornament express a Western classical vocabulary."
      },
      {
        "name": "Segmental arches (弧拱窗)",
        "detail": "Former first-floor side openings were arched; they were closed during renovation."
      },
      {
        "name": "Flat-arched windows (平拱窗)",
        "detail": "Original upper side openings also survive as traces rather than necessarily open windows."
      },
      {
        "name": "Washed-stone finish (洗石子)",
        "detail": "The exterior was refaced in 1957, replacing the earlier exposed brick appearance."
      },
      {
        "name": "Diamond-shaped worship space (菱形禮拜堂)",
        "detail": "The later interior redesign departed from the conventional rectangular church plan."
      },
      {
        "name": "Cross and kite-shaped ceiling (十字架與風箏形天花板)",
        "detail": "These later religious design elements should not be confused with original post-office fabric."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "starbucks",
    "name": "Starbucks Bao-an Store",
    "chinese": "星巴克保安門市（葉金塗古宅／金泰亨商行）",
    "styles": [
      "Baroque"
    ],
    "address": "臺北市大同區保安街84號",
    "kind": "Cafe in the preserved frontage of a former merchant residence",
    "date": "1929 (historic residence)",
    "history": "The residence was associated with merchant Yeh Jin-tu and his pineapple-canning business. A later redevelopment preserved the Bao-an Street facade and adapted the site for modern use.",
    "mix": "Baroque-inspired historical frontage with modern construction behind it; do not describe the entire present building as original.",
    "sources": [
      "https://www.starbucks.com.tw/stores/special/stores_special_bao-an.jspx"
    ],
    "features": [
      {
        "name": "Red-brick frontage (紅磚立面)",
        "detail": "The preserved street-facing brickwork gives the historic facade its distinctive color."
      },
      {
        "name": "Three-storey facade (三層立面)",
        "detail": "The older frontage is visibly differentiated from the taller modern development."
      },
      {
        "name": "Arched openings (拱窗)",
        "detail": "Curved openings on the historic frontage contribute to its European-inspired rhythm; compare your photo."
      },
      {
        "name": "Decorative masonry (裝飾磚石)",
        "detail": "Observe ornamental bands and sculpted details on the street-facing elevation."
      },
      {
        "name": "Historic window details (木格窗)",
        "detail": "Inspect the traditional window frames and textured glazing in the cafe."
      },
      {
        "name": "Old and new junction (新舊交接)",
        "detail": "The retained historic facade meets a contemporary high-rise structure."
      }
    ],
    "review": "Facade details beyond the documented Baroque character should be checked against your own photograph.",
    "coords": null
  },
  {
    "id": "koo_salt",
    "name": "Koo Family Salt Hall",
    "chinese": "大稻埕辜宅（辜家鹽館）",
    "styles": [
      "Baroque"
    ],
    "address": "臺北市大同區歸綏街303巷9號",
    "kind": "Former salt business and merchant residence",
    "date": "Around 1920",
    "history": "The Koo family residence accommodated commercial activity and family life. Its scale and ornament reflect the wealth of an influential merchant household.",
    "mix": "Official heritage descriptions emphasize late Renaissance Revival and traditional Chinese layout, rather than pure Baroque. Your Baroque group is retained for comparison.",
    "sources": [
      "https://tcmb.culture.tw/zh-tw/detail?id=19981014000001&indexCode=BOCH_CountryCulture_11",
      "https://deh.csie.ncku.edu.tw/poi_detail/11001"
    ],
    "features": [
      {
        "name": "Front arcade (拱廊)",
        "detail": "The covered arched entrance forms a Western-style threshold."
      },
      {
        "name": "Symmetrical arched windows (對稱拱窗)",
        "detail": "The large openings on both sides create a balanced composition."
      },
      {
        "name": "Yellow facing tiles (黃色面磚)",
        "detail": "Light yellow tiles distinguish the exterior."
      },
      {
        "name": "Floral reliefs (花紋浮雕)",
        "detail": "Decorative panels occupy areas around and between openings."
      },
      {
        "name": "Medallion pediment (勳章山頭)",
        "detail": "The elaborate central crest at the roofline draws attention upward."
      },
      {
        "name": "Chinese spatial organization (漢式格局)",
        "detail": "The interior and open-space layout retain local traditional planning."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "sin",
    "name": "Sin Hong Choon Tea House",
    "chinese": "新芳春茶行",
    "styles": [
      "Baroque"
    ],
    "address": "臺北市大同區民生西路309號",
    "kind": "Former tea shop, factory, warehouse and residence; heritage exhibition space",
    "date": "1934",
    "history": "The Wang family developed a tea-export business in this multi-use compound. The building was restored and subsequently used for heritage exhibitions.",
    "mix": "A Chinese-Western mixed 1930s building with decorative facade elements; Baroque is your teaching group, not an exclusive official classification.",
    "sources": [
      "https://nchdb.boch.gov.tw/assets/advanceSearch/monument/20090929000001",
      "https://www.travel.taipei/zh-tw/pictorial/article/61398/",
      "https://art.ltn.com.tw/article/paper/940512"
    ],
    "features": [
      {
        "name": "Three-bay frontage (三開間)",
        "detail": "Three connected street-facing bays make the facade unusually wide."
      },
      {
        "name": "Three successive sections (三進)",
        "detail": "The deep plan continues the local shophouse tradition."
      },
      {
        "name": "Plaster relief (泥塑)",
        "detail": "The front decorative plasterwork is associated with craftsman Kuo San-chuan."
      },
      {
        "name": "Three-storey form (三層樓)",
        "detail": "Floors support a mixture of shop, manufacturing and domestic uses."
      },
      {
        "name": "Ancestral hall (祖廳)",
        "detail": "The third-floor front hall retains a Chinese ancestor-worship function."
      },
      {
        "name": "Wood carving and furnishings (木雕)",
        "detail": "Traditional interior craftsmanship contrasts with Western facade styling."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "kuo_books",
    "name": "Kuo’s Astral Bookshop",
    "chinese": "郭怡美書店（郭怡美商行）",
    "styles": [
      "Eclectic Chinese-Western"
    ],
    "address": "臺北市大同區迪化街一段129號",
    "kind": "Bookshop and cafe in a former wholesale shophouse",
    "date": "1922 (historic building)",
    "history": "The former Kuo trading business dealt in food and dry goods. Descendants later adapted the building as an independent bookshop.",
    "mix": "European Baroque/classical decorative frontage combines with Chinese motifs and a traditional long shophouse plan.",
    "sources": [
      "https://taipeiwalker.walkerland.com.tw/articles/view/3010",
      "https://www.cw.com.tw/article/5124935"
    ],
    "features": [
      {
        "name": "Red brick and washed stone (紅磚與洗石子)",
        "detail": "Contrasting masonry materials articulate the Western-influenced front."
      },
      {
        "name": "Decorated cornice and brackets (腰樓與托腳)",
        "detail": "Projecting horizontal bands and supports give the upper facade depth."
      },
      {
        "name": "Scroll-shaped shop sign (書卷式匾額)",
        "detail": "The Chinese business name sits within a decorative scroll."
      },
      {
        "name": "Chi-tiger reliefs (螭虎泥塑)",
        "detail": "Chinese mythical animal motifs flank the sign."
      },
      {
        "name": "Medallion and shell-like ornament (勳飾與龜殼紋)",
        "detail": "The middle upper facade combines decorative motifs."
      },
      {
        "name": "Internal lightwell (天井)",
        "detail": "An open space between interior sections retains traditional ventilation and daylighting."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "lee_cake",
    "name": "Lee Cake Shop",
    "chinese": "李亭香餅店",
    "styles": [
      "Eclectic Chinese-Western"
    ],
    "address": "臺北市大同區迪化街一段309號",
    "kind": "Taiwanese pastry shop and cafe",
    "date": "Business founded 1895; present facade renovated",
    "history": "The family bakery traces its business to the late Qing period and later developed its Dihua Street store. Modern renovations retain a retro streetscape appearance.",
    "mix": "The remodeled frontage is Baroque-inspired Taiwanese Western-style; current shop design is not proof of original building fabric.",
    "sources": [
      "https://lee-cake.com/locations",
      "https://travel.taipei/en/pictorial/article/18885",
      "https://j-media.tw/Article/Detail/17124",
      "https://www.styletc.com/amp/article/81754"
    ],
    "features": [
      {
        "name": "Baroque-inspired street elevation (仿巴洛克立面)",
        "detail": "The renovated shop presents Western-inspired decorative composition."
      },
      {
        "name": "Upper red-brick wall (紅磚外牆)",
        "detail": "Brick above the modern shopfront contrasts with the newer lighter entrance."
      },
      {
        "name": "Light-colored shopfront (淺色店面)",
        "detail": "The redesigned lower facade introduces a contemporary retail layer."
      },
      {
        "name": "Chinese business sign (中文招牌)",
        "detail": "The historic brand identity is expressed through Chinese lettering; distinguish it from original structure."
      },
      {
        "name": "Street-level retail opening (店面開口)",
        "detail": "The entrance and display area express the commercial function of a shophouse."
      },
      {
        "name": "Old/new material contrast (新舊材質對比)",
        "detail": "Compare the upper masonry with the renovated ground-floor finish."
      }
    ],
    "review": "Current facade details are observations from published descriptions; verify against your own photos.",
    "coords": null
  },
  {
    "id": "urs",
    "name": "URS 127 Design Gallery",
    "chinese": "URS127 公店（迪化街127號店屋）",
    "styles": [
      "Eclectic Chinese-Western"
    ],
    "address": "臺北市大同區迪化街一段127號",
    "kind": "Historic merchant shophouse; former public design and exhibition space",
    "date": "Exact construction date not confirmed",
    "history": "The former commercial property sold flour, dry goods and herbal products. It was donated for public use, and the historical interior retains elements of the original street-house arrangement.",
    "mix": "Traditional Minnan deep plan with Western-influenced brick frontage and columns. Current opening/operating status not assumed.",
    "sources": [
      "https://dadaochen.ylps.tp.edu.tw/content.php?output_menu=true&titlename=store",
      "https://art.ltn.com.tw/amp/article/breakingnews/5393465"
    ],
    "features": [
      {
        "name": "Four-column three-opening facade (四柱三窗)",
        "detail": "The upper front is divided into three openings by four vertical supports."
      },
      {
        "name": "Exposed brick (清水磚)",
        "detail": "The masonry front shows an imported Western-style compositional vocabulary."
      },
      {
        "name": "Round columns (圓柱)",
        "detail": "The upper level has rounded supports."
      },
      {
        "name": "Two-section plan (二進)",
        "detail": "The narrow and deep building follows traditional local planning."
      },
      {
        "name": "Lightwell (天井)",
        "detail": "Open space provides daylight and air to the deep interior."
      },
      {
        "name": "Timber roof and stair fabric (屋頂枕木與樓梯)",
        "detail": "Retained wooden elements demonstrate the older construction system."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "jin",
    "name": "Jin Vin Bakery",
    "chinese": "中文店名待確認",
    "styles": [
      "Eclectic Chinese-Western"
    ],
    "address": "",
    "kind": "Bakery (user-supplied identification)",
    "date": "Unconfirmed",
    "history": "The English name alone did not establish a reliable match to a specific Taipei property.",
    "mix": "Compare any Western facade elements with traditional Chinese signs and the interior plan after confirming identity.",
    "sources": [],
    "features": [
      {
        "name": "Facade composition (立面構成)",
        "detail": "Check the photograph for bays, symmetry and the street-facing elevation."
      },
      {
        "name": "Window and arch forms (窗與拱)",
        "detail": "Check whether arches or rectangular openings actually exist."
      },
      {
        "name": "Columns and capitals (柱與柱頭)",
        "detail": "Check whether any supports are classical or plain."
      },
      {
        "name": "Chinese ornament (中式裝飾)",
        "detail": "Record actual lettering, animal, plant or auspicious motifs if present."
      },
      {
        "name": "Materials and plan (材料與格局)",
        "detail": "Record brick, timber, tile and the shop-house layout only if visible."
      }
    ],
    "review": "Identity, Chinese name, address, architectural features and location require field confirmation. These five items are observation prompts, not verified features.",
    "coords": null
  },
  {
    "id": "sheng",
    "name": "Shengxiangfa Building",
    "chinese": "中文商號待確認",
    "styles": [
      "Early Modernism"
    ],
    "address": "",
    "kind": "Historic building (use unconfirmed)",
    "date": "Unconfirmed",
    "history": "No reliable exact match was established for the supplied Romanization.",
    "mix": "Early Modernism should be established through actual geometry, material and ornament rather than the name alone.",
    "sources": [],
    "features": [
      {
        "name": "Geometric facade (幾何立面)",
        "detail": "Check for rectangular or stepped forms."
      },
      {
        "name": "Horizontal bands (水平線腳)",
        "detail": "Check whether continuous horizontal bands simplify the elevation."
      },
      {
        "name": "Vertical composition (垂直構成)",
        "detail": "Check for repetitive pilasters or vertical strips."
      },
      {
        "name": "Window geometry (窗形)",
        "detail": "Record the actual window shapes and proportions."
      },
      {
        "name": "Surface finish (外牆材料)",
        "detail": "Identify tile, washed stone, brick or concrete only when visible."
      }
    ],
    "review": "Chinese name, address, date and five features need photo/address confirmation. Observation prompts only.",
    "coords": null
  },
  {
    "id": "wan",
    "name": "Wan Yi Shang Dian Building",
    "chinese": "萬益商店（暫譯，待確認）",
    "styles": [
      "Early Modernism"
    ],
    "address": "",
    "kind": "Commercial shop (user-supplied name)",
    "date": "Unconfirmed",
    "history": "The supplied name suggests a shop, but its historical identity and address could not be established reliably.",
    "mix": "Compare restrained modern composition with possible traditional shophouse elements once identified.",
    "sources": [],
    "features": [
      {
        "name": "Parapet silhouette (女兒牆)",
        "detail": "Check for flat or stepped roofline."
      },
      {
        "name": "Window rhythm (窗戶排列)",
        "detail": "Record repeated openings and spacing."
      },
      {
        "name": "Geometric decoration (幾何裝飾)",
        "detail": "Check for simplified shapes rather than floral reliefs."
      },
      {
        "name": "Facing materials (面材)",
        "detail": "Record glazed tile, brick or plaster if visible."
      },
      {
        "name": "Shop and upper-floor relationship (店住關係)",
        "detail": "Check whether the street-level shop differs from the upper floors."
      }
    ],
    "review": "Chinese characters are provisional, not a verified store name. Five field prompts, not claims.",
    "coords": null
  },
  {
    "id": "liu",
    "name": "Liu Heng Yu Hang Building",
    "chinese": "劉恆裕行（學藝埕）",
    "styles": [
      "Early Modernism"
    ],
    "address": "臺北市大同區迪化街一段167號",
    "kind": "Former dry-goods trading house; craft and design venue",
    "date": "Family business established 1934; building date not confirmed",
    "history": "The family traded dried foods and later other goods. The historic property at No. 167 was adapted as a craft-oriented commercial and cultural venue.",
    "mix": "Early Modernism is the project category; the three-section local shophouse plan remains important. Verify facade treatment with your photos.",
    "sources": [
      "https://sedaijin.com/tw/p/62/story-of-artyard167"
    ],
    "features": [
      {
        "name": "Three-part depth (三進)",
        "detail": "The three successive spaces are documented in the reuse account."
      },
      {
        "name": "Mixed residential-commercial plan (住商格局)",
        "detail": "The building was intended to accommodate family life and commercial needs."
      },
      {
        "name": "Facade lettering (商號石匾)",
        "detail": "Check the retained Liu Heng Yu business plaque against your field photograph."
      },
      {
        "name": "Geometric facade composition (幾何構成)",
        "detail": "Field check: record actual window spacing, horizontal bands and plain or ornamental surfaces."
      },
      {
        "name": "Surface materials (外牆材質)",
        "detail": "Field check: identify the actual tile, masonry or concrete finish from the photos."
      }
    ],
    "review": "The final two features are field-check prompts; facade style has not been verified in a heritage record.",
    "coords": null
  },
  {
    "id": "wu",
    "name": "Wu Family Glazed-Tile House & Post-war Shophouse",
    "chinese": "吳家釉面磚店屋與戰後店屋（暫譯）",
    "styles": [
      "Early Modernism"
    ],
    "address": "",
    "kind": "Family shophouse (exact property or properties unconfirmed)",
    "date": "Unconfirmed",
    "history": "The name may refer to a specific field-study label or two adjacent properties. No reliable exact match was established. No. 79 Dihua Street is a documented Wu-family modernist shophouse but cannot be assumed to be this property.",
    "mix": "Glazed facing tiles and postwar alterations need separate dating; avoid inferring a Japanese-period origin from tile alone.",
    "sources": [
      "https://tcmb.culture.tw/zh-tw/detail?id=20060217000001&indexCode=BOCH_CountryCulture_12"
    ],
    "features": [
      {
        "name": "Glazed facing tiles (釉面磚)",
        "detail": "Check the actual tile finish, color and joints."
      },
      {
        "name": "Window geometry (窗形)",
        "detail": "Check the shapes and spacing of openings."
      },
      {
        "name": "Parapet or roofline (女兒牆／屋頂線)",
        "detail": "Check if the roofline is flat, stepped or pitched."
      },
      {
        "name": "Horizontal and vertical bands (水平與垂直線腳)",
        "detail": "Check for restrained geometric composition."
      },
      {
        "name": "Postwar alterations (戰後改建)",
        "detail": "Compare the older facade with later additions only where evidence supports a distinction."
      }
    ],
    "review": "Chinese wording is a translation, not an official name. Address and identity need confirmation; these are field prompts. The linked No. 79 record is a candidate only.",
    "coords": null
  },
  {
    "id": "ziyang",
    "name": "Ziyang Douxianpu (Ziyang Wagashi)",
    "chinese": "滋養豆餡舖（滋養製菓）",
    "styles": [
      "Japanese-influenced"
    ],
    "address": "臺北市大同區迪化街一段247號",
    "kind": "Japanese-style wagashi confectionery in an old shophouse",
    "date": "Business founded 1953; building date unconfirmed",
    "history": "The confectionery makes Japanese-style sweets and occupies a historic-looking brick commercial building in Dadaocheng.",
    "mix": "Japanese influence is clearest in the confectionery culture and current interior. The red-brick Western-style shophouse should not automatically be called traditional Japanese architecture.",
    "sources": [
      "https://womany.net/articles/20199/amp",
      "https://ifoodie.tw/post/606e5a50baf6d335a2144c27",
      "https://www.lovecheshirecatmusic.com/post/%E8%80%81%E8%88%96%E6%96%B0%E9%A2%A8%E8%B2%8C%E3%80%8C%E6%BB%8B%E9%A4%8A%E8%B1%86%E9%A4%A1%E8%88%96%E3%80%8D%EF%BC%8C%E6%96%B0%E6%84%9F%E8%A6%BA%E5%8F%B0%E6%97%A5%E8%8F%93%E5%AD%90%E6%AD%A3%E5%A4%AF%EF%BC%81"
    ],
    "features": [
      {
        "name": "Corner brick building (轉角紅磚洋樓)",
        "detail": "The corner red-brick exterior expresses the historic street context."
      },
      {
        "name": "Japanese-inspired retail interior (日式店裝)",
        "detail": "The contemporary shop presents a Japanese confectionery atmosphere."
      },
      {
        "name": "Counter display (展示櫃台)",
        "detail": "The retail arrangement is organized around the presentation of sweets; this is fit-out, not structural evidence."
      },
      {
        "name": "Historic display objects (歷史器物)",
        "detail": "Old weighing and pastry-making equipment contributes to the period atmosphere, not the architecture itself."
      },
      {
        "name": "Facade openings (立面開口)",
        "detail": "Field check: compare the actual windows, doorway and framing to identify Western or local influences."
      }
    ],
    "review": "Architectural details and date of original fabric need your field photographs; interior fit-out is distinguished from historic structure.",
    "coords": null
  },
  {
    "id": "fire",
    "name": "Taipei City Fire Department Yanping Division",
    "chinese": "臺北市政府消防局延平分隊",
    "styles": [
      "Japanese-influenced"
    ],
    "address": "臺北市大同區鄭州路109號",
    "kind": "Active fire station",
    "date": "Construction date unconfirmed",
    "history": "The official fire department identifies the Yanping station at this address. Its current function is emergency response.",
    "mix": "The Japanese-influenced classification is not verified for this particular station. A public-service function alone does not establish a colonial date or style.",
    "sources": [
      "https://www.119.gov.taipei/News_Content.aspx?n=B560E007487264F0&s=CC7601CC4DA8BD07&sms=63C64EAD9579D601",
      "https://eoc.gov.taipei/Unit/Place"
    ],
    "features": [
      {
        "name": "Vehicle openings (車庫開口)",
        "detail": "Field check: identify the garage bays from the public street."
      },
      {
        "name": "Facade geometry (立面幾何)",
        "detail": "Field check: record shape and proportions."
      },
      {
        "name": "Window arrangement (窗戶排列)",
        "detail": "Field check: compare upper-floor window repetition and type."
      },
      {
        "name": "External material (外牆材質)",
        "detail": "Field check: identify actual facing materials."
      },
      {
        "name": "Entrance and signage (入口與標誌)",
        "detail": "Field check: separate current operational signage from any historic detail."
      }
    ],
    "review": "Address and fire-station use confirmed; architectural period and all five features require verification. Do not enter or photograph restricted operational areas.",
    "coords": null
  },
  {
    "id": "du",
    "name": "Du Jia A-Ma Building",
    "chinese": "杜甲 A-Ma 香料體驗概念店",
    "styles": [
      "Japanese-influenced"
    ],
    "address": "臺北市大同區迪化街一段159號",
    "kind": "Spice retail and experience store",
    "date": "Historic shophouse; construction date unconfirmed",
    "history": "The spice retailer adapted a long brick street-house interior with a retro mixed-style design. Its name commemorates the founder’s grandmother.",
    "mix": "Published descriptions emphasize Taiwanese and European retro design. Japanese architectural influence is not established; keep it as a project category pending photo review.",
    "sources": [
      "https://www.vogue.com.tw/lifestyle/article/%E6%9D%9C%E7%94%B2-ama-%E8%BF%AA%E5%8C%96%E8%A1%97-%E5%A4%A7%E7%A8%BB%E5%9F%95",
      "https://www.doga.com.tw/page/A-Ma"
    ],
    "features": [
      {
        "name": "Long attached brick shophouse (長條連棟紅磚街屋)",
        "detail": "The historic street-house form follows local commercial planning."
      },
      {
        "name": "Wooden entrance (木門)",
        "detail": "The front entrance uses timber detailing."
      },
      {
        "name": "Taiwanese decorative window grilles (台式復古窗花)",
        "detail": "The interior adopts local retro grille motifs."
      },
      {
        "name": "Green European-style tiles (歐風磁磚)",
        "detail": "The shop’s newer decorative tile treatment borrows a Western vocabulary."
      },
      {
        "name": "Symmetrical display composition (對稱陳列)",
        "detail": "The contemporary interior uses balanced lines and display fixtures."
      },
      {
        "name": "Train-inspired counter (列車造型櫃台)",
        "detail": "A modern thematic fit-out element, not proof of Japanese-era structure."
      }
    ],
    "review": "",
    "coords": null
  },
  {
    "id": "police",
    "name": "Former Taipei North Police Station",
    "chinese": "原臺北北警察署（臺灣新文化運動紀念館）",
    "styles": [
      "Japanese-influenced"
    ],
    "address": "臺北市大同區寧夏路87號",
    "kind": "Former police station; historical museum",
    "date": "1933",
    "history": "Built under the Japanese colonial administration, the former police station later became a museum interpreting Taiwan’s New Cultural Movement and the history of policing.",
    "mix": "Japanese colonial institutional architecture with Streamline Moderne massing and simplified Western classical details.",
    "sources": [
      "https://nchdb.boch.gov.tw/assets/overview/monument/19980325000005",
      "https://tcmb.culture.tw/zh-tw/detail?id=292364&indexCode=Culture_Object",
      "https://tncmmm.gov.taipei/cp.aspx?n=E0DBAA76A20DF1EC"
    ],
    "features": [
      {
        "name": "Rounded corner facade (圓弧立面)",
        "detail": "The street-corner entrance follows a curved, streamlined composition."
      },
      {
        "name": "Glazed grooved facing tiles (上釉溝面磚)",
        "detail": "The muted ochre tiles are characteristic of the period’s institutional fabric."
      },
      {
        "name": "Reinforced-concrete structure (鋼筋混凝土)",
        "detail": "The modern structural system supports the two-storey main volume."
      },
      {
        "name": "Washed-stone arch surround (洗石子拱飾帶)",
        "detail": "The entrance opening is framed by textured washed-stone detailing."
      },
      {
        "name": "Modified Western columns (變體西洋柱)",
        "detail": "A pair of simplified columns blends classical vocabulary with modern form."
      },
      {
        "name": "Fan-shaped detention rooms (扇形羈留室)",
        "detail": "The preserved interior plan reflects its historic police function."
      }
    ],
    "review": "",
    "coords": null
  }
];

// ===== MAP: same photorealistic city, no artificial buildings =====
const viewer = new Cesium.Viewer("cesiumContainer", {
  animation: false, timeline: false, baseLayerPicker: false,
  sceneModePicker: false, globe: false, infoBox: false,
  selectionIndicator: false, geocoder: Cesium.IonGeocodeProviderType.GOOGLE
});
if (viewer.scene.skyAtmosphere) viewer.scene.skyAtmosphere.show = true;
const tileset = await Cesium.createGooglePhotorealistic3DTileset({
  onlyUsingWithGoogleGeocoder: true
});
viewer.scene.primitives.add(tileset);
tileset.enableCollision = true;
const geocoder = new Cesium.IonGeocoderService({
  scene: viewer.scene, geocodeProviderType: Cesium.IonGeocodeProviderType.GOOGLE
});

// ==========================================
// THREE BUILDING UPDATES
// ==========================================

{
  // 1. Rename Shengxiangfa only.
  const xiang = BUILDINGS.find(
    b => b.id === "sheng"
  );

  xiang.name = "Xiangfaxing Building";
  xiang.chinese = "象發行（待實地照片確認）";


  // 2. Rename Yanping Division only.
  const command = BUILDINGS.find(
    b => b.id === "fire"
  );

  command.name = "Taipei City Reserved Command";
  command.chinese = "臺北市後備指揮部（專案名稱，待確認）";


  // 3. Completely replace Wu Family House.
  const oldIndex = BUILDINGS.findIndex(
    b => b.id === "wu"
  );

  BUILDINGS.splice(oldIndex, 1, {
    id: "post_office",

    name: "Taipei Dihua Street Post Office",

    chinese: "臺北迪化街郵局",

    styles: ["Early Modernism"],

    address: "臺北市大同區迪化街一段38號",

    kind: "Post office (public postal services)",

    date: "Postal branch founded in 1919; building date unconfirmed",

    coords: [121.510023, 25.054805, 30],

    history:
      "The branch began as the Eiraku-cho post office in 1919 during Japanese rule. It received its present name in 1994. The restored street facade preserves the historic commercial character of Dihua Street.",

    mix:
      "Restrained early-modern forms combine with Western classical detailing and a traditional Taiwanese covered arcade.",

    features: [
      {
        name: "Symmetrical facade (對稱式立面)",
        detail:
          "Balanced upper-floor windows create an orderly composition."
      },
      {
        name: "Vertical pilasters (壁柱)",
        detail:
          "Vertical strips divide the facade into regular bays."
      },
      {
        name: "Rectangular windows (矩形窗戶)",
        detail:
          "Repeated rectangular openings emphasize geometric order."
      },
      {
        name: "Horizontal cornice (水平簷口)",
        detail:
          "A projecting band separates the upper facade from the entrance."
      },
      {
        name: "Gray plaster facade (灰泥立面)",
        detail:
          "The restrained gray exterior emphasizes proportion over elaborate ornament."
      },
      {
        name: "Covered arcade (騎樓)",
        detail:
          "The sheltered pedestrian space continues the local shophouse tradition."
      }
    ],

    sources: [
      "https://www.post.gov.tw/post/internet/I_location/post.jsp?ID=1302&prsb_no=000110-1",
      "https://www.travel.taipei/zh-tw/media/audio-guide/details/217/",
      "https://www.travel.taipei/zh-tw/pictorial/article/13641/"
    ],

    review:
      "1919 is the branch founding date, not a verified construction date. Coordinates are the official postal reference; roof alignment and height require verification. Features describe the visible restored facade."
  });
}

// ==========================================
// END OF BUILDING UPDATES
// ==========================================

const byId = new Map(BUILDINGS.map(b => [b.id, b]));
const markers = new Map();
const locations = new Map(); // approximate address results; kept in this session only
const failures = new Set();
let active = null, filter = "All", admin = false, resolving = false;
let data = {}; // user-owned photos, photo annotations, independent field coordinates
let db = null, saveChain = Promise.resolve(), persistStatus = "Local backup recommended.";
const validPhoto = s => typeof s === "string" && /^photos\/(?:photos\/)?[a-z_]+-[0-9]{2}\.(jpg|png|webp)$/.test(s);
function validCoords(c) {
  return Array.isArray(c) && c.length === 3 && c.every(Number.isFinite) &&
    c[0] > 121.49 && c[0] < 121.54 && c[1] > 25.035 && c[1] < 25.085 && c[2] > -10 && c[2] < 200;
}
function cleanProject(input) {
  const out = {};
  for (const b of BUILDINGS) {
    const r = input?.[b.id]; if (!r || typeof r !== "object") continue;
    const photos = Array.isArray(r.photos) ? r.photos.filter(p => p && validPhoto(p.src)).slice(0,8).map(p => ({
      src: p.src, name: String(p.name || "Building photograph").slice(0,160),
      points: Array.isArray(p.points) ? p.points.filter(q => q && Number.isFinite(q.x) && Number.isFinite(q.y) && q.x>=0 && q.x<=1 && q.y>=0 && q.y<=1 && Number.isInteger(q.feature) && q.feature>=0 && q.feature<b.features.length).map(q=>({x:q.x,y:q.y,feature:q.feature})).slice(0,60) : []
    })) : [];
    out[b.id] = {photos};
    for (const k of ["chinese","address","fieldNotes"]) if (typeof r[k] === "string") out[b.id][k] = r[k].slice(0,3000);
    if (validCoords(r.coords)) out[b.id].coords = r.coords.slice();
  }
  return out;
}
function record(b) { return data[b.id] ||= {photos:[]}; }
function getAddress(b) {return data[b.id]?.address || b.address;}
function getChinese(b) {return data[b.id]?.chinese || b.chinese;}
function getCoords(b) {return data[b.id]?.coords || b.coords || locations.get(b.id);}
function matches(b) {return filter === "All" || b.styles.includes(filter);}
function markerColor(b) {return Cesium.Color.fromCssColorString(COLORS[filter !== "All" && b.styles.includes(filter) ? filter : b.styles[0]]);}
function openDB() {
  return new Promise((resolve,reject) => {
    const req = indexedDB.open("DadaochengHeritageProject_20261209",1);
    req.onupgradeneeded = () => req.result.createObjectStore("project");
    req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error("Database blocked"));
  });
}
function dbRead() {
  return new Promise((resolve,reject)=>{
    const tx=db.transaction("project","readonly"); const req=tx.objectStore("project").get("data");
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  });
}
function save() {
  if (!db) {persistStatus="Browser storage unavailable. Export a backup before reloading."; updateStatus(); return;}
  const snapshot=JSON.stringify(data);
  persistStatus="Saving locally…"; updateStatus();
  saveChain=saveChain.catch(()=>{}).then(()=>new Promise((resolve,reject)=>{
    const tx=db.transaction("project","readwrite"); tx.objectStore("project").put(snapshot,"data");
    tx.oncomplete=resolve; tx.onerror=()=>reject(tx.error); tx.onabort=()=>reject(tx.error);
  })).then(()=>{persistStatus="Saved in this browser. Export a backup too."; updateStatus();},()=>{persistStatus="Local save failed. Export a backup now."; updateStatus();});
}
data=cleanProject(EMBEDDED_PROJECT);
persistStatus="Published photo galleries · 大稻埕建築導覽";

function pos(c,h=c[2]) {return Cesium.Cartesian3.fromDegrees(c[0],c[1],h);}
function refreshMarkers() {
  for (const b of BUILDINGS) {
    const c=getCoords(b), old=markers.get(b.id);
    if (!c) {if(old){viewer.entities.remove(old);markers.delete(b.id);} continue;}
    const tint=markerColor(b), point=pos(c,c[2]+15);
    const entity=old || viewer.entities.add({id:`pin-${b.id}`,point:{pixelSize:12,outlineColor:Cesium.Color.WHITE,outlineWidth:2,disableDepthTestDistance:Number.POSITIVE_INFINITY},label:{font:"bold 13px sans-serif",showBackground:true,fillColor:Cesium.Color.BLACK,backgroundPadding:new Cesium.Cartesian2(7,4),pixelOffset:new Cesium.Cartesian2(0,-22),disableDepthTestDistance:Number.POSITIVE_INFINITY, distanceDisplayCondition:new Cesium.DistanceDisplayCondition(0,850)},polyline:{width:2,depthFailMaterial:tint}});
    entity.position=point; entity.point.color=tint; entity.point.pixelSize=active?.id===b.id?17:12;
    entity.label.text=b.name; entity.label.backgroundColor=tint.withAlpha(.95);
    entity.polyline.positions=[pos(c),point]; entity.polyline.material=tint; entity.polyline.depthFailMaterial=tint;
    entity.show=matches(b); markers.set(b.id,entity);
  }
}
function overviewCamera() {
  viewer.camera.cancelFlight();
  viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(Cesium.Cartesian3.fromDegrees(121.5108,25.0576,30),400),{
    duration:1.4,offset:new Cesium.HeadingPitchRange(Cesium.Math.toRadians(90),Cesium.Math.toRadians(-58),1050)
  });
}
function zoom(b) {
  const c=getCoords(b); if(!c) return;
  viewer.camera.cancelFlight(); viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(pos(c),8),{
    duration:1.4,offset:new Cesium.HeadingPitchRange(Cesium.Math.toRadians( b.id==='lin'?270:90),Cesium.Math.toRadians(-28),80)
  });
}
// Address geocoding is only an approximate marker reference, not a surveyed roof point.
// Unidentified addresses are never geocoded to a guessed nearby building.
async function resolveAddress(b) {
  if (getCoords(b) || !getAddress(b)) return;
  try {
    const hits=await geocoder.geocode(getAddress(b)+" Taiwan",Cesium.GeocodeType.SEARCH);
    for (const hit of hits || []) {
      const d=hit.destination; if(!d) continue;
      let carto;
      if (d instanceof Cesium.Rectangle) {
        // Do not use broad neighborhood/city results as a building location.
        if (Cesium.Math.toDegrees(d.width)>.012 || Cesium.Math.toDegrees(d.height)>.012) continue;
        carto=Cesium.Rectangle.center(d);
      } else carto=Cesium.Cartographic.fromCartesian(d);
      if(!carto) continue;
      const c=[Cesium.Math.toDegrees(carto.longitude),Cesium.Math.toDegrees(carto.latitude),32];
      if(!validCoords(c)) continue;
      locations.set(b.id,c); failures.delete(b.id); refreshMarkers(); return;
    }
    failures.add(b.id);
  } catch(e) {failures.add(b.id); console.warn("Address lookup failed:",b.name,e);}
}
async function resolveAll() {
  if(resolving) return; resolving=true; updateStatus();
  for (const b of BUILDINGS) {await resolveAddress(b); updateStatus();}
  resolving=false; if(!active) overview(false); else updateStatus();
}

// ===== COMPACT SIDEBAR: no building details unless selected =====
const css=document.createElement("style"); css.textContent=`
#heritageUI{position:absolute;top:12px;left:12px;width:min(340px,43%);max-height:calc(100% - 76px);overflow:auto;z-index:10;box-sizing:border-box;background:rgba(12,29,40,.95);color:#eef8f7;border:1px solid #557987;border-radius:12px;padding:14px;font:14px/1.45 Arial,sans-serif;box-shadow:0 5px 20px #0008}
#heritageUI *{box-sizing:border-box} #heritageUI h2{font-size:19px;margin:0 0 6px;color:white} #heritageUI h3{font-size:15px;margin:15px 0 6px;color:#89e4da} #heritageUI p{margin:6px 0 10px;overflow-wrap:anywhere}
#heritageUI button,#heritageUI select,#heritageUI input:not([type=file]),#heritageUI textarea{display:block;width:100%;margin:6px 0;padding:8px;border:1px solid #557987;border-radius:6px;background:#183844;color:#f3ffff;text-align:left;font:inherit} #heritageUI button,#heritageUI select{cursor:pointer} #heritageUI button:hover{background:#285263} #heritageUI button:disabled{opacity:.5;cursor:default}
#heritageUI .small{font-size:12px;color:#b5cbd2} #heritageUI a{color:#9be6df;display:block;margin:4px 0} #heritageUI .dot{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:7px} #heritageUI .status{padding:8px;border-left:3px solid #84d7cc;background:#132b36;font-size:12px} #heritageUI .warn{border-left-color:#eab54b;color:#ffe3a3} #heritageUI input[type=file]{width:100%;font-size:12px;color:#d3e5e9} #heritageUI summary{cursor:pointer;margin:8px 0;color:#9be6df} #heritageUI .list{max-height:230px;overflow:auto} #heritageUI .photoStage{position:relative;width:100%;line-height:0;margin:8px 0} #heritageUI .photoStage img{display:block;width:100%;height:auto;border-radius:6px;max-height:none} #heritageUI .photoStage button.hotspot{position:absolute;transform:translate(-50%,-50%);width:25px;height:25px;margin:0;padding:0;text-align:center;line-height:22px;font:bold 12px Arial;border-radius:50%;background:#25c5b5;color:#071b22;border:2px solid white;box-shadow:0 1px 5px #000} #heritageUI .photoNav{display:flex;gap:5px;align-items:center} #heritageUI .photoNav button{width:auto;flex:1;text-align:center} #heritageUI .feature{margin:8px 0;padding:8px;background:#142e38;border-radius:5px} #heritageUI .feature b{color:#b9f1e9} #heritageUI .legend{display:grid;grid-template-columns:1fr 1fr;gap:3px} #heritageUI textarea{resize:vertical} #heritageUI hr{border:0;border-top:1px solid #557987;margin:12px 0}
`;css.textContent += `
@media(max-width:640px){#heritageUI{width:min(300px,88%);max-height:46%;top:8px;left:8px;padding:10px}#heritageUI .list{max-height:110px}#heritageUI h2{font-size:17px}}
`;
document.head.appendChild(css);
const panel=document.createElement("aside");panel.id="heritageUI";viewer.container.appendChild(panel);
function el(tag,text,parent=panel,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;parent.appendChild(e);return e;}
function button(text,fn,parent=panel){const e=el("button",text,parent);e.type="button";e.onclick=fn;return e;}
function dot(parent,c){const d=el("span","",parent,"dot");d.style.background=c;}
function label(text,parent=panel){return el("p",text,parent,"small");}
function updateStatus(){const s=panel.querySelector("#projectStatus");if(s)s.textContent=`${markers.size}/${BUILDINGS.length} markers available${resolving?" · locating addresses…":""}. ${persistStatus}`;}
function statusLine(parent=panel){const s=el("div","",parent,"status");s.id="projectStatus";updateStatus();}
function download(name,body,type="application/json"){
  const url=URL.createObjectURL(new Blob([body],{type}));const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
function backup(){download("Dadaocheng_project_backup.json",JSON.stringify({version:1,data},null,2));}
function publishData(){download("Dadaocheng_photo_data.txt",`const EMBEDDED_PROJECT = ${JSON.stringify(data)};\n`,"text/plain");}
function importBox(parent){
  label("Import a previously exported backup (replaces the local gallery and edits).",parent);
  const input=el("input",undefined,parent);input.type="file";input.accept=".json,application/json";
  input.onchange=async()=>{
    try{const f=input.files[0];if(!f)return;if(f.size>150*1024*1024)throw Error("Backup too large");const parsed=JSON.parse(await f.text());if(parsed.version!==1||!parsed.data||typeof parsed.data!=="object")throw Error("Invalid project backup");if(!confirm("Replace your current local gallery and edits with this backup?"))return;data=cleanProject(parsed.data);locations.clear();failures.clear();save();refreshMarkers();overview(false);resolveAll();}catch(e){alert("Could not import backup: "+e.message);}
  };
}
function overview(fly=true){
  active=null;refreshMarkers();panel.replaceChildren();el("h2","Dadaocheng Architecture",panel);label("大稻埕建築導覽 · Explore & Identify");
  el("p","Select a marker or building name to see photographs and architecture.");
  const select=el("select");for(const key of ["All",...Object.keys(COLORS)]){const opt=el("option",key==="All"?"All architecture styles":key,select);opt.value=key;}select.value=filter;
  const list=el("div",undefined,panel,"list");
  function renderList(){list.replaceChildren();for(const b of BUILDINGS.filter(matches)){const c=button("",()=>selectBuilding(b),list);dot(c,COLORS[filter==="All"?b.styles[0]:filter]);c.append(document.createTextNode(b.name+(getCoords(b)?"":" · location pending")));}}
  select.onchange=()=>{filter=select.value;refreshMarkers();renderList();};renderList();
  el("h3","Architecture legend");for(const [k,c] of Object.entries(COLORS)){const r=el("div",undefined,panel,"small");dot(r,c);r.append(document.createTextNode(k));}
  button("Reset camera / overview",overviewCamera);
  if(admin){const d=el("details");el("summary","Backup and publishing",d);button("Export backup (photos + edits)",backup,d);button("Export photo data for published code",publishData,d);importBox(d);button("Retry unresolved addresses",()=>{failures.clear();resolveAll();},d);}
  statusLine();if(fly)overviewCamera();
}
function readImage(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onerror=()=>reject(Error("Could not read image"));r.onload=()=>{const img=new Image();img.onerror=()=>reject(Error("Unsupported image; use JPG, PNG or WebP"));img.onload=()=>{try{const scale=Math.min(1,1400/Math.max(img.width,img.height));const cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(img.width*scale));cv.height=Math.max(1,Math.round(img.height*scale));const ctx=cv.getContext("2d");ctx.fillStyle="white";ctx.fillRect(0,0,cv.width,cv.height);ctx.drawImage(img,0,0,cv.width,cv.height);resolve(cv.toDataURL("image/jpeg",.84));}catch(e){reject(e);}};img.src=r.result;};r.readAsDataURL(file);});}
function selectBuilding(b,fly=true){
  active=b;refreshMarkers();if(fly){ if(getCoords(b)) zoom(b); else if(getAddress(b)) resolveAddress(b).then(()=>{if(active?.id===b.id){selectBuilding(b,false);zoom(b);}}); } panel.replaceChildren();panel.scrollTop=0;
  button("← Back to all buildings",()=>overview(false));
  el("h2",b.name);el("p",getChinese(b));
  button("Copy link to this building",async()=>{
    const url=new URL(location.href);url.searchParams.set("building",b.id);url.hash="";
    try{await navigator.clipboard.writeText(url.href);alert("Building link copied.");}
    catch{prompt("Copy this building link:",url.href);}
  });
  for(const s of b.styles){const row=el("div",undefined,panel,"small");dot(row,COLORS[s]);row.append(document.createTextNode(s));}
  el("h3","Building type / 建築用途");el("p",b.kind);
  label((getAddress(b)||"Address not confirmed")+" · "+b.date);
  if(!getCoords(b))el("div","Map location not confirmed. The building photographs and information are still available here.",panel,"status warn");
  else label(data[b.id]?.coords?"Marker: user-supplied reference coordinates.":"Marker: approximate reference; roof height and alignment require field verification.");
  el("p",b.history);if(b.review)el("div",b.review,panel,"status warn");
  el("h3","Building photographs / 建築照片");
  const gallery=el("div");let index=0,pending=null;const rec=record(b);
  const featureStatus=el("div","Choose a feature below to learn more.",panel,"status");
  function showFeature(i){const f=b.features[i];featureStatus.replaceChildren();el("b",f.name,featureStatus);el("p",f.detail,featureStatus);}
  function renderGallery(){
    gallery.replaceChildren();const photos=rec.photos;index=Math.max(0,Math.min(index,photos.length-1));const p=photos[index];
    if(!p){label("No photograph available.",gallery);return;}
    const stage=el("div",undefined,gallery,"photoStage");const img=el("img",undefined,stage);img.src=p.src;img.alt=b.name+" — "+p.name;
    for(const q of p.points){const pin=button(String(q.feature+1),e=>{e?.stopPropagation();showFeature(q.feature);},stage);pin.className="hotspot";pin.style.left=(q.x*100)+"%";pin.style.top=(q.y*100)+"%";pin.title=b.features[q.feature].name;pin.setAttribute("aria-label",pin.title);}
    img.onclick=e=>{if(!admin||pending===null)return;const box=img.getBoundingClientRect();p.points=p.points.filter(q=>q.feature!==pending);p.points.push({x:(e.clientX-box.left)/box.width,y:(e.clientY-box.top)/box.height,feature:pending});showFeature(pending);pending=null;save();renderGallery();};
    if(admin&&pending!==null)img.style.cursor="crosshair";
    const nav=el("div",undefined,gallery,"photoNav");const prev=button("‹",()=>{index--;pending=null;renderGallery();},nav);prev.disabled=index===0;label(`${index+1} / ${photos.length}`,nav);const next=button("›",()=>{index++;pending=null;renderGallery();},nav);next.disabled=index===photos.length-1;
    label(p.name,gallery);
    if(admin){button("Remove this photo",()=>{if(confirm("Remove this photo and its pointers?")){photos.splice(index,1);pending=null;save();renderGallery();}},gallery);button("Clear pointers on this photo",()=>{p.points=[];pending=null;save();renderGallery();},gallery);}
  }
  renderGallery();
  // Same local file chooser as previous version, upgraded to a multi-photo gallery.
  // Viewer mode hides editing controls; editor mode exposes them.
  if(admin){
    const upload=el("input");upload.type="file";upload.accept="image/jpeg,image/png,image/webp";upload.multiple=true;
    label("Choose up to 8 JPG, PNG or WebP photos per building. Photos are resized for the gallery; keep your original files.");
    upload.onchange=async()=>{const files=Array.from(upload.files||[]).slice(0,Math.max(0,8-rec.photos.length));upload.disabled=true;const errors=[];let added=0;for(const f of files){try{if(f.size>30*1024*1024)throw Error("Image exceeds 30 MB");const src=await readImage(f);rec.photos.push({name:f.name,src,points:[]});added++;}catch(e){errors.push(f.name+": "+e.message);}}if(added){index=rec.photos.length-added;save();if(active?.id===b.id)renderGallery();}upload.value="";upload.disabled=false;if(errors.length)alert(errors.join("\n"));};
  }
  el("h3","Architectural features / 建築特色");
  for(const [i,f] of b.features.entries()){
    const row=el("div",undefined,panel,"feature");button(`${i+1}. ${f.name}`,()=>{showFeature(i);if(admin&&rec.photos.length){pending=i;renderGallery();featureStatus.append(document.createTextNode(" Click the corresponding part of the current photograph to place a pointer."));}},row);el("p",f.detail,row,"small");
  }
  el("h3","Mixed architectural influences / 混合風格");el("p",b.mix);
  if(rec.fieldNotes){el("h3","Field observations / 田野觀察");el("p",rec.fieldNotes);}
  if(b.sources.length){const refs=el("details");el("summary","Research sources / 參考資料",refs);b.sources.forEach((url,i)=>{const a=el("a",`Source ${i+1} · ${new URL(url).hostname} ↗`,refs);a.href=url;a.target="_blank";a.rel="noopener noreferrer";});}

  if(admin){
    const d=el("details");el("summary","Edit Chinese name, address and marker reference",d);
    label("Chinese name",d);const zh=el("input",undefined,d);zh.value=getChinese(b);
    label("Full verified address (Taipei)",d);const addr=el("input",undefined,d);addr.value=getAddress(b);
    label("Optional independent field coordinates: longitude, latitude, WGS84 ellipsoid height in meters. Leave all empty to use approximate address lookup.",d);
    const c=data[b.id]?.coords||b.coords;const inputs=["Longitude","Latitude","Height"].map((x,i)=>{const a=el("input",undefined,d);a.type="number";a.step="any";a.placeholder=x;if(c)a.value=c[i];return a;});
    label("Field notes / confirmed architectural observations",d);const note=el("textarea",undefined,d);note.rows=4;note.value=rec.fieldNotes||"";
    button("Save building edits",async()=>{const v=inputs.map(a=>a.value.trim());if(v.some(Boolean)&&(!v.every(Boolean)||!validCoords(v.map(Number)))){alert("Enter all three valid coordinates in the Dadaocheng area, or leave all blank.");return;}rec.chinese=zh.value.trim();rec.address=addr.value.trim();rec.fieldNotes=note.value.trim();if(v.every(Boolean))rec.coords=v.map(Number);else delete rec.coords;locations.delete(b.id);failures.delete(b.id);save();refreshMarkers();selectBuilding(b,false);await resolveAddress(b);if(active?.id===b.id)selectBuilding(b,false);},d);
    button("Export project backup",backup);button("Export photo data for published code",publishData);
  }
  statusLine();
}
viewer.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
viewer.screenSpaceEventHandler.setInputAction(click=>{
  for(const hit of viewer.scene.drillPick(click.position,12)){const id=hit.id?.id;if(typeof id!=="string"||!id.startsWith("pin-"))continue;const b=byId.get(id.slice(4));if(b&&matches(b)){selectBuilding(b);return;}}
  // Click empty map space to dismiss the information without moving the camera.
  if(active)overview(false);
},Cesium.ScreenSpaceEventType.LEFT_CLICK);
// Initialization moved below final marker corrections.
// =================================
// ROOFTOP MARKER HEIGHT CORRECTION
// =================================

const originalRefreshMarkers = refreshMarkers;

refreshMarkers = function () {
  originalRefreshMarkers();

  for (const b of BUILDINGS) {
    const c = getCoords(b);
    const marker = markers.get(b.id);

    if (!c || !marker) continue;

    marker.position = Cesium.Cartesian3.fromDegrees(
      c[0],
      c[1],
      2.5
    );

    marker.point.heightReference =
      Cesium.HeightReference.RELATIVE_TO_3D_TILE;

    marker.label.heightReference =
      Cesium.HeightReference.RELATIVE_TO_3D_TILE;

    marker.point.pixelSize = 12;

    if (marker.polyline) {
      marker.polyline.show = false;
    }

    marker.label.pixelOffset =
      new Cesium.Cartesian2(0, -22);
  }

  viewer.scene.requestRender();
};

refreshMarkers();

// ==========================================
// DADAOCHENG LOCATION AND ROOFTOP CORRECTION
// ==========================================

{
  // Published cultural heritage reference locations.
  // The third value is an estimated camera target height.
  const verifiedLocations = {
    wang:     [121.5131205, 25.0556719, 30],
    lin:      [121.5096729, 25.0579048, 30],
    yeh:      [121.5091991, 25.0613034, 30],
    backer:   [121.5097030, 25.0583820, 30],
    chen:     [121.5084909, 25.0560091, 33],
    lee_mem:  [121.5082520, 25.0551080, 30],
    koo_salt: [121.5085030, 25.0583499, 30],
    sin:      [121.5125267, 25.0570716, 30]
  };

  for (const b of BUILDINGS) {
    if (verifiedLocations[b.id]) {
      b.coords = verifiedLocations[b.id];
      locations.delete(b.id);
    }
  }

  // Replace the old marker placement function.
  refreshMarkers = function () {
    for (const b of BUILDINGS) {
      const c = getCoords(b);
      let marker = markers.get(b.id);

      if (!c) {
        if (marker) {
          viewer.entities.remove(marker);
          markers.delete(b.id);
        }
        continue;
      }

      const tint = markerColor(b);

      if (!marker) {
        marker = viewer.entities.add({
          id: `pin-${b.id}`,
          point: {},
          label: {}
        });

        markers.set(b.id, marker);
      }

      // Display marker relative to the 3D tile surface.
      marker.position =
        Cesium.Cartesian3.fromDegrees(
          c[0],
          c[1],
          3
        );

      marker.point.pixelSize =
        active?.id === b.id ? 16 : 11;

      marker.point.color = tint;
      marker.point.outlineColor = Cesium.Color.WHITE;
      marker.point.outlineWidth = 2;

      marker.point.heightReference =
        Cesium.HeightReference.RELATIVE_TO_3D_TILE;

      marker.point.disableDepthTestDistance = 0;

      marker.label.text =
        (data[b.id]?.coords ? "" : "~ ") +
        b.name;

      marker.label.font = "bold 13px sans-serif";
      marker.label.showBackground = true;
      marker.label.backgroundColor =
        tint.withAlpha(0.95);

      marker.label.fillColor = Cesium.Color.BLACK;

      marker.label.backgroundPadding =
        new Cesium.Cartesian2(7, 4);

      marker.label.pixelOffset =
        new Cesium.Cartesian2(0, -22);

      marker.label.heightReference =
        Cesium.HeightReference.RELATIVE_TO_3D_TILE;

      marker.label.disableDepthTestDistance = 0;

      marker.label.distanceDisplayCondition =
        new Cesium.DistanceDisplayCondition(0, 850);

      // Remove the old floating vertical line.
      if (marker.polyline) {
        marker.polyline.show = false;
      }

      marker.show = matches(b);
    }

    viewer.scene.requestRender();
  };

  // View buildings from a higher angle for easier identification.
  zoom = function (b) {
    const c = getCoords(b);
    if (!c) return;

    viewer.camera.cancelFlight();

    viewer.camera.flyToBoundingSphere(
      new Cesium.BoundingSphere(
        Cesium.Cartesian3.fromDegrees(
          c[0], c[1], c[2]
        ),
        8
      ),
      {
        duration: 1.5,
        offset: new Cesium.HeadingPitchRange(
          Cesium.Math.toRadians(90),
          Cesium.Math.toRadians(-60),
          100
        )
      }
    );
  };

  tileset.enableCollision = true;

  refreshMarkers();

  console.log("Building location correction applied.");
}

// Public startup: open overview or a building-specific chatbot link.
overview(false);overviewCamera();
const requestedId = new URLSearchParams(location.search).get("building");
if (requestedId && byId.has(requestedId)) selectBuilding(byId.get(requestedId));
resolveAll();
document.getElementById("loading").hidden = true;
