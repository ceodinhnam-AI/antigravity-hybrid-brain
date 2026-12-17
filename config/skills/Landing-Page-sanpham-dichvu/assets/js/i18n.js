(function (global) {
  'use strict';

  var STORAGE_KEY = 'npm_site_lang';
  var SUPPORTED = ['vi', 'en', 'zh'];
  var DICT = {
  "Phát Triển Kinh Doanh Bằng A.I | Khóa Huấn Luyện Doanh Nghiệp - New Plus Media": [
    "Business Growth with A.I | Corporate Training Program - New Plus Media",
    "用 A.I 赋能企业增长 | 企业实战培训课程 - New Plus Media"
  ],
  "Bỏ qua đến nội dung chính": [
    "Skip to main content",
    "跳至主要内容"
  ],
  "Đối tượng": [
    "Audience",
    "适用对象"
  ],
  "Kết quả": [
    "Outcomes",
    "课程成果"
  ],
  "Lộ trình 13 phần": [
    "13 Modules",
    "13门模块"
  ],
  "12 Sản phẩm": [
    "12 Deliverables",
    "12项产出"
  ],
  "Giảng viên": [
    "Instructor",
    "主讲导师"
  ],
  "Hình ảnh": [
    "Gallery",
    "课堂实景"
  ],
  "Đăng ký tư vấn": [
    "Book Consultation",
    "预约咨询"
  ],
  "Đối tượng tham gia": [
    "Target Audience",
    "适用对象与痛点"
  ],
  "Kết quả & Phương pháp": [
    "Outcomes & Methodology",
    "学习成果与方法"
  ],
  "Lộ trình 04 buổi - 13 phần": [
    "4 Sessions - 13 Modules",
    "4场课程 - 13个模块"
  ],
  "Bộ 12 sản phẩm đầu ra": [
    "12 Practical Deliverables",
    "12项实战成果产出"
  ],
  "Giảng viên Nguyễn Đình Nam": [
    "Instructor Nguyen Dinh Nam",
    "主讲导师 阮廷南 (Nguyen Dinh Nam)"
  ],
  "Hình ảnh huấn luyện thực tế": [
    "Real Training Gallery",
    "企业内训实景照片"
  ],
  "Câu hỏi thường gặp": [
    "Frequently Asked Questions",
    "常见问题解答"
  ],
  "Đăng ký tư vấn & giữ chỗ": [
    "Book Consultation & Reserve Seat",
    "预约咨询并锁定名额"
  ],
  "Gọi ngay: 0913 898 286": [
    "Call Now: 0913 898 286",
    "立即致电：0913 898 286"
  ],
  "KHÓA HUẤN LUYỆN DOANH NGHIỆP - 04 BUỔI / 12 GIỜ": [
    "CORPORATE TRAINING PROGRAM - 04 SESSIONS / 12 HOURS",
    "企业实战培训课程 - 04场 / 共12小时"
  ],
  "PHÁT TRIỂN KINH DOANH": [
    "BUSINESS GROWTH",
    "用 A.I 驱动"
  ],
  "BẰNG A.I": [
    "WITH A.I",
    "企业业绩增长"
  ],
  "Xây dựng hệ thống Marketing - Bán hàng - Chăm sóc khách hàng vận hành hiệu quả bằng A.I": [
    "Build a high-performing Marketing, Sales, and Customer Care system powered by A.I",
    "打造由 A.I 驱动的高效营销、销售与客户服务一体化增长系统"
  ],
  "Khóa huấn luyện giúp doanh nghiệp ứng dụng A.I xuyên suốt hành trình khách hàng: từ nghiên cứu thị trường, phân tích sản phẩm, xây dựng chiến lược, sáng tạo nội dung, sản xuất hình ảnh và video đến hỗ trợ bán hàng, chăm sóc khách hàng và phân tích hiệu quả kinh doanh.": [
    "A hands-on program enabling businesses to apply A.I across the entire customer journey: from market research, product positioning, strategy, content, ad visuals, and video to sales enablement, customer care, and business performance analytics.",
    "本课程帮助企业将 A.I 贯穿客户全生命周期：从市场调研、产品卖点分析、营销战略、多渠道内容与视觉视频创作，到智能销售赋能、客户维护及经营数据分析。"
  ],
  "Xem lộ trình 13 học phần": [
    "Explore 13 Modules",
    "查看13个实战模块"
  ],
  "04 buổi x 03 giờ": [
    "04 Sessions x 03 Hrs",
    "04场 x 03小时"
  ],
  "Tổng": [
    "Total",
    "共"
  ],
  "giờ thực chiến": [
    "hands-on hours",
    "小时实战演练"
  ],
  "học phần": [
    "modules",
    "个实战模块"
  ],
  "Xuyên suốt hành trình": [
    "End-to-end journey",
    "覆盖全链路增长"
  ],
  "bộ sản phẩm": [
    "deliverables",
    "套实战产出"
  ],
  "Xây trực tiếp trên DN": [
    "Built on your business",
    "基于企业真实业务打造"
  ],
  "Linh hoạt": [
    "Flexible Format",
    "灵活授课"
  ],
  "In-house / Online / Hybrid": [
    "In-house / Online / Hybrid",
    "企业内训 / 线上 / 混合"
  ],
  "Thực hành trực tiếp trên sản phẩm và dữ liệu của doanh nghiệp": [
    "Hands-on practice directly on your real products and business data",
    "直接基于企业真实产品与业务数据进行课堂实战演练"
  ],
  "100% Thực chiến": [
    "100% Hands-on",
    "100% 实战落地"
  ],
  "CEO New Plus Media - GĐ Marketing IBSS Việt Nam": [
    "CEO of New Plus Media - Marketing Director, IBSS Vietnam",
    "New Plus Media 首席执行官 - IBSS 越南市场总监"
  ],
  "Năm": [
    "Years",
    "年"
  ],
  "Kinh nghiệm": [
    "Experience",
    "实战经验"
  ],
  "Lãnh đạo": [
    "Leaders",
    "企业高管"
  ],
  "100% THỰC HÀNH CÓ SẢN PHẨM BÀN GIAO NGAY TẠI LỚP": [
    "100% HANDS-ON WITH READY-TO-USE DELIVERABLES IN CLASS",
    "100% 课堂实操，当场交付可落地成果"
  ],
  "LÀM CHỦ 12 CÔNG CỤ": [
    "MASTER 12 PRACTICAL",
    "全面掌握 12 套"
  ],
  "MARKETING & BÁN HÀNG A.I": [
    "A.I MARKETING & SALES TOOLS",
    "A.I 营销与销售实战工具"
  ],
  "Đóng gói trọn bộ tài sản tăng trưởng từ chiến lược, Content, Video A.I đến Trợ lý bán hàng và CEO A.I": [
    "Package complete growth assets from strategy, Content, and A.I Video to Sales Assistants and CEO A.I",
    "一站式产出从营销战略、内容与 A.I 视频，到销售助手与 CEO A.I 的完整增长资产"
  ],
  "Không học lý thuyết rời rạc. Học viên trực tiếp thực hành, kiểm tra và hoàn thiện kế hoạch Content 30-90 ngày, bộ Sale-kit, Landing Page bán hàng, App/Chatbot CSKH và Dashboard KPI ngay trên bài toán doanh nghiệp.": [
    "No fragmented theory. Participants build, test, and refine a 30-90 day Content Plan, Sale-kit, Sales Landing Page, CSKH App/Chatbot, and KPI Dashboard directly on real company scenarios.",
    "拒绝空泛理论。学员围绕企业真实业务，在课堂上亲手搭建、校验并完善 30-90 天内容计划、销售工具包、转化落地页、客服机器人及 KPI 数据看板。"
  ],
  "Khám phá 12 sản phẩm đầu ra": [
    "Explore 12 Deliverables",
    "查看12项实战产出"
  ],
  "Nhận đề cương chi tiết": [
    "Get Full Syllabus",
    "获取详细课程大纲"
  ],
  "Chiến lược & Content 30-90 ngày": [
    "30-90 Day Strategy & Content",
    "30-90天战略与内容规划"
  ],
  "Sale-kit, Landing Page & Trợ lý A.I": [
    "Sale-kit, Landing Page & A.I Assistant",
    "销售工具包、落地页与 A.I 助手"
  ],
  "Dashboard KPI & CEO A.I điều hành": [
    "KPI Dashboard & Executive CEO A.I",
    "KPI 数据看板与 CEO A.I 参谋"
  ],
  "Hệ sinh thái 12 sản phẩm A.I bàn giao thực tế cho doanh nghiệp": [
    "Complete 12-asset A.I ecosystem built directly for your business",
    "为企业量身打造的 12 项 A.I 实战交付成果生态"
  ],
  "04 Buổi thực hành": [
    "04 Workshop Sessions",
    "04 场实战工作坊"
  ],
  "Buổi 01 - 02": [
    "Sessions 01 - 02",
    "第 01 - 02 场"
  ],
  "Phễu chiến lược, Content & Video A.I": [
    "Strategy Funnel, Content & A.I Video",
    "战略漏斗、内容与 A.I 视频"
  ],
  "Buổi 03 - 04": [
    "Sessions 03 - 04",
    "第 03 - 04 场"
  ],
  "ĐỒNG HÀNH CÙNG NGÂN HÀNG, TẬP ĐOÀN & TỔ CHỨC QUỐC TẾ": [
    "TRUSTED BY BANKS, CORPORATIONS & INTERNATIONAL ORGANIZATIONS",
    "深受银行、大型集团及国际机构信赖"
  ],
  "HƠN 5.000 LÃNH ĐẠO": [
    "TRUSTED BY 5,000+",
    "超 5,000 位企业高管"
  ],
  "DOANH NGHIỆP TIN CHỌN": [
    "LEADERS & ENTERPRISES",
    "与标杆企业共同信赖"
  ],
  "Giảng viên Nguyễn Đình Nam - CEO New Plus Media trực tiếp cầm tay chỉ việc theo từng ngành nghề": [
    "Led directly by Instructor Nguyen Dinh Nam (CEO, New Plus Media) with tailored hands-on coaching per industry",
    "由 New Plus Media CEO 阮廷南导师亲授，针对不同行业提供一对一实操辅导"
  ],
  "Hơn 20 năm kinh nghiệm thực chiến về Marketing, bán hàng và chuyển đổi số; triển khai thành công tại BIDV, Techcombank, PVcomBank, VNPT, FPT Telecom, VJCC - JICA cùng hàng trăm doanh nghiệp trên toàn quốc.": [
    "Over 20 years of hands-on leadership in Marketing, sales, and digital transformation; delivered for BIDV, Techcombank, PVcomBank, VNPT, FPT Telecom, VJCC - JICA, and hundreds of enterprises nationwide.",
    "拥有20余年市场营销、销售与数字化转型实战经验，已成功为 BIDV、Techcombank、PVcomBank、VNPT、FPT Telecom、VJCC-JICA 及全国数百家企业开展深度培训。"
  ],
  "Đặt lịch đào tạo doanh nghiệp": [
    "Schedule Corporate Training",
    "预约企业专属内训"
  ],
  "Xem hình ảnh lớp học thực tế": [
    "View Training Gallery",
    "查看真实课堂照片"
  ],
  "Huấn luyện trực tiếp cho đội ngũ lãnh đạo & kinh doanh toàn quốc": [
    "Direct coaching for executive and commercial teams nationwide",
    "面向全国企业管理层与营销销售团队的实战训练"
  ],
  "20+ Năm kinh nghiệm": [
    "20+ Years Experience",
    "20+ 年实战经验"
  ],
  "Ngân hàng BIDV": [
    "BIDV Bank",
    "越南投资发展银行 (BIDV)"
  ],
  "Huấn luyện A.I kinh doanh trực tiếp": [
    "In-person Business A.I Training",
    "企业 A.I 商业增长面授内训"
  ],
  "100% thực hành trên laptop tại lớp": [
    "100% Hands-on Laptop Practice",
    "100% 课堂电脑实操演练"
  ],
  "Khóa học 04 buổi": [
    "4-Session Program",
    "04场实战课程"
  ],
  "Hệ thống Marketing - Bán hàng A.I": [
    "A.I Marketing & Sales System",
    "A.I 营销与销售系统"
  ],
  "12 sản phẩm đầu ra": [
    "12 Deliverables",
    "12项实战成果"
  ],
  "Sale-kit, Landing Page, Trợ lý A.I": [
    "Sale-kit, Landing Page, A.I Bot",
    "销售包、落地页与 A.I 助手"
  ],
  "5.000+ Lãnh đạo": [
    "5,000+ Leaders",
    "5,000+ 企业高管"
  ],
  "BIDV, PVcomBank, VNPT, FPT, JICA": [
    "BIDV, PVcomBank, VNPT, FPT, JICA",
    "BIDV、PVcomBank、VNPT、FPT、JICA"
  ],
  "Các tổ chức, ngân hàng & doanh nghiệp tiêu biểu đã đồng hành đào tạo": [
    "Leading organizations, banks & enterprises trained by our program",
    "已合作开展培训的代表性银行、集团与机构"
  ],
  "Tạm dừng": [
    "Pause",
    "暂停"
  ],
  "Tổng Công ty Tân Cảng": [
    "Saigon Newport Corp",
    "西贡新港总公司"
  ],
  "Vạn Hạnh Mall": [
    "Van Hanh Mall",
    "万行购物中心"
  ],
  "Đất Xanh": [
    "Dat Xanh Group",
    "绿地集团 (Dat Xanh)"
  ],
  "IBSS Đan Mạch": [
    "IBSS Denmark",
    "丹麦 IBSS 商学院"
  ],
  "01 - CHẨN ĐOÁN HIỆN TRẠNG & ĐỐI TƯỢNG THAM GIA": [
    "01 - BUSINESS DIAGNOSTICS & TARGET AUDIENCE",
    "01 - 企业现状诊断与适用对象"
  ],
  "Giải quyết 06 điểm nghẽn kinh doanh và chuẩn hóa năng lực cho 06 nhóm vai trò": [
    "Solve 06 core growth bottlenecks and upskill 06 key business roles",
    "破解 06 大业务增长瓶颈，全面升级 06 类核心岗位能力"
  ],
  "Sau khóa học, mỗi học viên xây dựng được bộ công cụ Marketing và Bán hàng bằng A.I dựa trên chính sản phẩm, dịch vụ và dữ liệu phù hợp của doanh nghiệp.": [
    "By the end of the program, every participant builds a tailored A.I Marketing & Sales toolkit grounded in their own company's products, services, and approved business data.",
    "课程结束后，每位学员都能基于本企业的真实产品、服务与合规数据，搭建一套专属的 A.I 营销与销售实战工具体系。"
  ],
  "CHẨN ĐOÁN DOANH NGHIỆP": [
    "ENTERPRISE DIAGNOSTICS",
    "企业痛点诊断"
  ],
  "Khóa học đặc biệt phù hợp khi doanh nghiệp đang gặp 06 tình trạng": [
    "Especially effective when your business faces these 06 challenges",
    "若您的企业正面临以下 06 种困境，本课程将带来立竿见影的突破"
  ],
  "Không dừng ở việc thử nghiệm công cụ rời rạc, chương trình xử lý đồng bộ toàn chuỗi Marketing - Bán hàng - CSKH.": [
    "Beyond isolated tool demos, this program aligns your entire Marketing, Sales, and Customer Care pipeline.",
    "不再停留在零散工具尝鲜，而是系统打通“营销获客 - 销售转化 - 客户维护”全链路。"
  ],
  "Quảng cáo chưa tiếp cận đúng khách hàng mục tiêu, tốn ngân sách thử nghiệm.": [
    "Ads miss ideal customer segments, wasting budget on trial and error.",
    "广告投放难以精准触达目标客户，试错成本居高不下。"
  ],
  "Nội dung truyền thông thiếu định hướng rõ ràng, rời rạc giữa các kênh.": [
    "Marketing content lacks clear direction and consistency across channels.",
    "传播内容缺乏清晰主线，各渠道信息零散、难以形成合力。"
  ],
  "Sale-kit chưa đồng bộ, tài liệu tư vấn và xử lý phản đối còn phụ thuộc cá nhân.": [
    "Unstandardized Sale-kits leave consultation quality overly dependent on individual reps.",
    "销售工具包未标准化，咨询话术与异议处理高度依赖个人经验。"
  ],
  "Phản hồi khách hàng chậm, chưa chuẩn hóa quy trình tư vấn và chăm sóc sau mua.": [
    "Slow customer responses with inconsistent pre-sales and post-purchase follow-ups.",
    "客户响应速度慢，售前咨询与售后复购跟进缺乏标准流程。"
  ],
  "Dữ liệu khách hàng và chiến dịch phân tán giữa các bộ phận, khó tổng hợp.": [
    "Customer and campaign data remain siloed across teams, making reporting slow.",
    "客户与营销活动数据分散在各部门，难以统一汇总分析。"
  ],
  "Chưa có hệ thống KPI và Dashboard đo lường chính xác hiệu quả tạo doanh thu.": [
    "Lack of clear KPIs and dashboards to accurately measure revenue impact.",
    "缺乏精准的 KPI 指标体系与数据看板，难以衡量真实创收效率。"
  ],
  "CEO, Chủ doanh nghiệp": [
    "CEOs & Business Owners",
    "企业 CEO 与创始人"
  ],
  "Muốn xây dựng hệ thống Marketing và bán hàng tinh gọn, nâng cao hiệu suất và giảm công việc thủ công.": [
    "Aiming to build a lean Marketing & Sales engine, boost team output, and cut manual overhead.",
    "希望打造精益高效的营销与销售体系，全面提升团队人效、减少重复手工工作。"
  ],
  "Giám đốc / Trưởng phòng Marketing": [
    "Marketing Directors & Managers",
    "市场总监 / 市场部经理"
  ],
  "Cần nghiên cứu thị trường, xây dựng chiến lược, kế hoạch Content và quản lý chiến dịch bằng dữ liệu.": [
    "Need data-driven market research, strategy, structured Content plans, and campaign governance.",
    "需要以数据驱动市场调研、营销战略、内容规划与全渠道投放管理。"
  ],
  "Giám đốc / Trưởng phòng Kinh doanh": [
    "Sales Directors & Managers",
    "销售总监 / 销售经理"
  ],
  "Muốn chuẩn hóa Sale-kit, kịch bản tư vấn, quy trình bán hàng và quản lý khách hàng tiềm năng.": [
    "Want standardized Sale-kits, consultation scripts, sales workflows, and lead pipeline control.",
    "希望标准化销售工具包、成交话术、销售流程及潜在客户线索管理。"
  ],
  "Nhân viên Marketing, Content, Social Media": [
    "Marketing, Content & Social Specialists",
    "市场、内容与新媒体专员"
  ],
  "Muốn tăng tốc sản xuất bài viết, hình ảnh, video và nội dung đa nền tảng đồng nhất thương hiệu.": [
    "Want to accelerate brand-consistent copywriting, ad creatives, and short-form A.I videos.",
    "希望大幅提升图文、广告视觉与短视频等多平台品牌一致性内容的产出效率。"
  ],
  "Nhân viên Kinh doanh, Tư vấn viên": [
    "Sales Executives & Consultants",
    "销售顾问与业务骨干"
  ],
  "Cần cá nhân hóa tư vấn, xử lý phản đối, theo dõi báo giá và chăm sóc khách hàng hiệu quả.": [
    "Need personalized pitching, objection handling, quote follow-up, and high-touch care.",
    "需要高效开展个性化方案咨询、异议化解、报价跟进与客户关系维护。"
  ],
  "CSKH, Phát triển thị trường & Vận hành": [
    "Customer Care, BD & Operations",
    "客服、市场拓展与运营团队"
  ],
  "Muốn xây dựng quy trình phản hồi, thu thập nhu cầu và phối hợp dữ liệu khách hàng xuyên suốt.": [
    "Want streamlined response workflows, lead qualification, and seamless customer data sharing.",
    "希望建立快速响应机制、客户需求采集及跨部门客户数据协同流程。"
  ],
  "02 - KẾT QUẢ ĐẠT ĐƯỢC & PHƯƠNG PHÁP THỰC CHIẾN": [
    "02 - CORE OUTCOMES & HANDS-ON METHODOLOGY",
    "02 - 核心学习成果与实战教学法"
  ],
  "08 năng lực cốt lõi học viên làm chủ ngay sau 12 giờ huấn luyện": [
    "08 core capabilities participants master immediately after 12 hours",
    "12 小时集训后学员立即掌握的 08 项核心商业能力"
  ],
  "Học viên không chỉ học cách sử dụng từng công cụ A.I riêng lẻ mà trực tiếp xây dựng một hệ thống Marketing - Bán hàng - Chăm sóc khách hàng dựa trên sản phẩm, dịch vụ và tình huống kinh doanh thực tế.": [
    "Participants go far beyond isolated A.I prompts to assemble a cohesive Marketing, Sales, and Customer Care operating system tailored to their actual business.",
    "学员不仅学习单一 A.I 工具用法，更将围绕本企业真实产品与业务场景，直接搭建起一整套闭环运行的营销、销售与客服增长系统。"
  ],
  "Phân tích sản phẩm, thị trường, đối thủ và xác định lợi thế cạnh tranh - USP.": [
    "Analyze products, markets, and competitors to sharpen your Unique Selling Proposition (USP).",
    "深度剖析产品、市场与竞品，精准提炼核心竞争优势（USP）。"
  ],
  "Xây dựng chân dung khách hàng lý tưởng, hành trình mua hàng và phễu chuyển đổi.": [
    "Define Ideal Customer Profiles (ICP), buyer journeys, and high-converting sales funnels.",
    "构建理想客户画像（ICP）、完整购买旅程与高转化销售漏斗。"
  ],
  "Lập chiến lược Marketing và kế hoạch Content trong 30-90 ngày.": [
    "Craft an actionable Marketing strategy and 30-90 day Content roadmap.",
    "制定可落地的企业营销战略及 30-90 天多渠道内容规划。"
  ],
  "Sản xuất nội dung bán hàng, hình ảnh quảng cáo và Video A.I đa nền tảng.": [
    "Produce multi-channel sales copy, ad visuals, and short-form A.I videos.",
    "批量产出多平台高转化销售文案、广告海报及 A.I 短视频。"
  ],
  "Xây dựng Sale-kit, Landing Page và tài liệu hỗ trợ đội ngũ kinh doanh.": [
    "Build professional Sale-kits, sales Landing Pages, and commercial enablement assets.",
    "打造专业销售工具包（Sale-kit）、转化落地页与销售赋能资料。"
  ],
  "Tạo Trợ lý A.I bán hàng, App/Chatbot tư vấn và chăm sóc khách hàng.": [
    "Create A.I Sales Assistants and Apps/Chatbots for 24/7 consultation and customer care.",
    "搭建智能 A.I 销售助手及 24/7 自动咨询与客户维护应用/机器人。"
  ],
  "Phân tích dữ liệu Marketing - bán hàng, xây dựng KPI và Dashboard theo dõi hiệu quả.": [
    "Analyze Marketing & sales data, define KPIs, and build executive tracking Dashboards.",
    "开展营销与销售数据分析，建立 KPI 指标体系与可视化数据看板。"
  ],
  "Xây dựng CEO A.I hỗ trợ tổng hợp báo cáo, theo dõi công việc và ra quyết định.": [
    "Configure a CEO A.I executive copilot to synthesize reports, track progress, and guide decisions.",
    "配置专属 CEO A.I 管理参谋，辅助汇总经营报表、追踪进度与科学决策。"
  ],
  "Quy trình huấn luyện thực chiến 04 bước": [
    "04-Step Hands-on Training Methodology",
    "04 步闭环实战训练法"
  ],
  "Nguyên tắc vận hành: Sử dụng A.I có trách nhiệm, kiểm tra thông tin và bảo vệ dữ liệu doanh nghiệp.": [
    "Operating principle: Responsible A.I usage, fact verification, and strict corporate data protection.",
    "核心准则：负责任地使用 A.I、严格核验信息准确性并严守企业数据安全。"
  ],
  "BƯỚC 01": [
    "STEP 01",
    "第 01 步"
  ],
  "Xây dựng": [
    "Build",
    "搭建框架"
  ],
  "Phân tích sản phẩm, thị trường, chân dung khách hàng và thiết kế cấu trúc hệ thống.": [
    "Analyze products, markets, customer personas, and design your core system architecture.",
    "深入分析产品、市场与客户画像，设计系统化增长架构。"
  ],
  "BƯỚC 02": [
    "STEP 02",
    "第 02 步"
  ],
  "Kiểm tra": [
    "Verify",
    "课堂校验"
  ],
  "Đánh giá đầu ra trực tiếp tại lớp, kiểm chứng độ chính xác và tính an toàn dữ liệu.": [
    "Review outputs live in class, validating factual accuracy and enterprise data safety.",
    "课堂当场评审输出成果，严格校验内容准确性与数据合规安全。"
  ],
  "BƯỚC 03": [
    "STEP 03",
    "第 03 步"
  ],
  "Hoàn thiện": [
    "Refine",
    "精修完善"
  ],
  "Tinh chỉnh thông điệp, hình ảnh, Sale-kit, Landing Page và Trợ lý A.I sát thực tế.": [
    "Polish messaging, creatives, Sale-kits, Landing Pages, and A.I Assistants to fit real needs.",
    "结合实际业务精调核心文案、视觉素材、销售包、落地页及 A.I 助手。"
  ],
  "BƯỚC 04": [
    "STEP 04",
    "第 04 步"
  ],
  "Ứng dụng": [
    "Deploy",
    "落地推广"
  ],
  "Đóng gói thành bản mẫu thực hành để đội ngũ áp dụng và mở rộng tại doanh nghiệp.": [
    "Package ready-to-use templates for your entire team to adopt and scale internally.",
    "封装为标准化实战模板，助力团队快速复制并规模化应用于企业日常运营。"
  ],
  "Không khí lớp học thực tế": [
    "Live Classroom Atmosphere",
    "真实企业课堂氛围"
  ],
  "Trải nghiệm huấn luyện thực chiến tại các ngân hàng và doanh nghiệp": [
    "Inside our hands-on corporate workshops at banks and leading enterprises",
    "直击银行与大型企业 A.I 实战内训现场"
  ],
  "NGÂN HÀNG BIDV": [
    "BIDV BANK",
    "越南投资发展银行 (BIDV)"
  ],
  "Thực hành trực tiếp bài toán Marketing & Bán hàng bằng A.I": [
    "Solving real Marketing & Sales challenges live with A.I",
    "现场运用 A.I 解决真实营销与销售难题"
  ],
  "Đội ngũ học viên doanh nghiệp làm việc trực tiếp trên dữ liệu và kịch bản thực tế ngay tại lớp học.": [
    "Corporate teams work directly on live business scenarios and real operational workflows in class.",
    "企业参训团队直接在课堂上基于真实业务场景与工作流开展实操演练。"
  ],
  "Trước": [
    "Prev",
    "上一张"
  ],
  "Lật ảnh tiếp": [
    "Next Photo",
    "翻看下一张"
  ],
  "Lớp huấn luyện trực tiếp - Ngân hàng BIDV": [
    "In-person Corporate Workshop - BIDV Bank",
    "企业面授实战课堂 - BIDV 银行"
  ],
  "Nhấn để lật": [
    "Click to flip",
    "点击翻页"
  ],
  "NGÂN HÀNG PVCOMBANK": [
    "PVCOMBANK",
    "越南大众商业银行 (PVcomBank)"
  ],
  "100% học viên thực hành trực tiếp trên máy tính xách tay": [
    "100% of participants practice hands-on on laptops in class",
    "100% 学员在课堂上使用笔记本电脑全程实操"
  ],
  "Mỗi học viên tự xây dựng chân dung khách hàng, kế hoạch nội dung và bộ Sale-kit cho đúng sản phẩm đang phụ trách.": [
    "Every participant builds customer personas, content plans, and Sale-kits for their own products.",
    "每位学员针对自己负责的真实产品，独立完成客户画像、内容规划与销售工具包。"
  ],
  "Thực hành Laptop 100% - PVcomBank": [
    "100% Laptop Hands-on - PVcomBank",
    "100% 电脑实操 - PVcomBank 银行"
  ],
  "HỘI TRƯỜNG DOANH NGHIỆP": [
    "ENTERPRISE AUDITORIUM",
    "大型企业千人讲堂"
  ],
  "Chuyên đề ứng dụng A.I tăng trưởng kinh doanh quy mô lớn": [
    "Large-scale executive keynote on A.I-driven business growth",
    "大规模企业 A.I 赋能业绩增长专题峰会"
  ],
  "Hệ thống hóa tư duy ứng dụng A.I từ lãnh đạo đến đội ngũ Marketing, bán hàng và chăm sóc khách hàng.": [
    "Aligning A.I transformation mindset across leadership, Marketing, sales, and customer care.",
    "从企业决策层到营销、销售与客服一线，全面统一 A.I 数字化增长思维。"
  ],
  "Hội trường đào tạo doanh nghiệp quy mô lớn": [
    "Large-scale Enterprise Training Hall",
    "大型企业专题培训会场"
  ],
  "CẦM TAY CHỈ VIỆC": [
    "HANDS-ON COACHING",
    "一对一实战辅导"
  ],
  "Kiểm tra và hoàn thiện từng sản phẩm đầu ra tại lớp": [
    "Inspecting and refining every deliverable directly in class",
    "课堂现场逐一检验并优化每一项实战产出"
  ],
  "Giảng viên trực tiếp góp ý, chuẩn hóa thông điệp và đảm bảo tính an toàn dữ liệu doanh nghiệp cho từng bài làm.": [
    "The instructor provides direct feedback, standardizes messaging, and ensures corporate data safety.",
    "导师亲临指导点评，标准化业务话术并把控企业数据合规与信息安全。"
  ],
  "Hướng dẫn - Kiểm tra - Hoàn thiện tại chỗ": [
    "Coach - Verify - Refine On-Site",
    "现场指导 - 校验 - 完善闭环"
  ],
  "Thực hành trực tiếp trên máy tính xách tay với dữ liệu doanh nghiệp": [
    "Direct laptop practice using real corporate business cases",
    "携带笔记本电脑结合企业真实业务场景现场实操"
  ],
  "Hướng dẫn - kiểm tra - hoàn thiện từng đầu ra cùng giảng viên": [
    "Coach, review, and refine every deliverable with the instructor",
    "在导师陪伴下逐项校验并打磨每份实战成果"
  ],
  "Tư duy hệ thống xuyên suốt từ chiến lược đến vận hành doanh thu": [
    "End-to-end systems thinking from strategy to revenue execution",
    "贯穿战略顶层设计到营收落地执行的系统化思维"
  ],
  "Thời lượng": [
    "Duration",
    "课程时长"
  ],
  "04 buổi x 03 giờ (tổng 12 giờ)": [
    "04 sessions x 03 hours (12 hours total)",
    "04 场 x 03 小时（共 12 小时）"
  ],
  "Hình thức": [
    "Format",
    "授课形式"
  ],
  "Trực tiếp tại doanh nghiệp, trực tuyến hoặc kết hợp (Hybrid)": [
    "In-house at your company, Live Online, or Hybrid",
    "企业面授内训（In-house）、线上直播或混合模式（Hybrid）"
  ],
  "Địa điểm": [
    "Location",
    "培训地点"
  ],
  "Theo kế hoạch của doanh nghiệp hoặc đơn vị tổ chức": [
    "Scheduled according to your company or organizing unit",
    "按企业或主办单位的统筹计划灵活安排"
  ],
  "Phương pháp": [
    "Methodology",
    "教学方法"
  ],
  "Hướng dẫn - thực hành - kiểm tra - hoàn thiện sản phẩm": [
    "Instruction - Hands-on Practice - Verification - Output Refinement",
    "方法讲授 - 课堂实操 - 现场校验 - 成果精修"
  ],
  "Yêu cầu chuẩn bị": [
    "Preparation",
    "课前准备"
  ],
  "Máy tính xách tay cùng thông tin sản phẩm, dịch vụ, tài liệu bán hàng phù hợp": [
    "A laptop plus approved product, service, and sales materials",
    "个人笔记本电脑及合规可公开的产品、服务与基础销售资料"
  ],
  "03 - NỘI DUNG ĐÀO TẠO CHI TIẾT": [
    "03 - DETAILED TRAINING CURRICULUM",
    "03 - 详细培训课程大纲"
  ],
  "Lộ trình 04 buổi - 13 học phần thực hành có sản phẩm đầu ra": [
    "04-Session Roadmap - 13 Practical Modules with Tangible Deliverables",
    "04 场进阶路线图 - 13 个实战交付模块"
  ],
  "Mỗi học phần đi kèm danh mục nội dung thực hành cụ thể và 01 sản phẩm đầu ra bàn giao ngay trong buổi học. Chọn từng buổi để xem nhanh hoặc xem trọn bộ 04 buổi.": [
    "Every module includes structured hands-on exercises and a concrete deliverable completed in class. Filter by session or explore all 04 sessions below.",
    "每个模块均配套清晰的实操清单与 01 项课堂交付成果。您可按场次筛选快速浏览，或查看完整 04 场大纲。"
  ],
  "Tất cả 04 buổi (13 phần)": [
    "All 04 Sessions (13 Modules)",
    "全部 04 场（13 个模块）"
  ],
  "Buổi 1 (Phần 01-03)": [
    "Session 1 (Mod 01-03)",
    "第 1 场（模块 01-03）"
  ],
  "Buổi 2 (Phần 04-07)": [
    "Session 2 (Mod 04-07)",
    "第 2 场（模块 04-07）"
  ],
  "Buổi 3 (Phần 08-10)": [
    "Session 3 (Mod 08-10)",
    "第 3 场（模块 08-10）"
  ],
  "Buổi 4 (Phần 11-13)": [
    "Session 4 (Mod 11-13)",
    "第 4 场（模块 11-13）"
  ],
  "Đang hiển thị: 04 buổi / 13 học phần": [
    "Showing: 04 Sessions / 13 Modules",
    "当前显示：全部 04 场 / 13 个模块"
  ],
  "BUỔI 01": [
    "SESSION 01",
    "第 01 场"
  ],
  "PHÂN TÍCH SẢN PHẨM VÀ HÀNH TRÌNH KHÁCH HÀNG": [
    "PRODUCT POSITIONING & CUSTOMER JOURNEY",
    "产品卖点剖析与客户旅程设计"
  ],
  "03 GIỜ - 03 HỌC PHẦN": [
    "03 HOURS - 03 MODULES",
    "03 小时 - 03 个模块"
  ],
  "Buổi 01 - Nền tảng chiến lược": [
    "Session 01 - Strategic Foundation",
    "第 01 场 - 战略增长底座"
  ],
  "Trọng tâm trực quan - Phần 01 đến 03": [
    "Visual Focus - Modules 01 to 03",
    "核心全景 - 模块 01 至 03"
  ],
  "Bản đồ Chiến lược, Chân dung Khách hàng & Phễu Chuyển đổi A.I": [
    "A.I Strategy Map, Customer Personas & Conversion Funnel",
    "A.I 营销战略蓝图、精准客户画像与转化漏斗"
  ],
  "Thiết lập nền móng tăng trưởng trước khi làm nội dung: phân tích sản phẩm, xác định USP khác biệt và vẽ trọn hành trình từ tiếp cận đến chốt đơn.": [
    "Build your growth foundation before creating content: dissect your product, sharpen your USP, and map the complete journey from awareness to conversion.",
    "内容生产前先筑牢增长底座：深度拆解产品价值、提炼差异化 USP，并绘制从获客到成交的完整旅程。"
  ],
  "Phân tích USP": [
    "USP Analysis",
    "USP 卖点提炼"
  ],
  "Chân dung khách hàng": [
    "Customer Persona",
    "理想客户画像"
  ],
  "Chiến lược 30-90 ngày": [
    "30-90 Day Strategy",
    "30-90 天增长战略"
  ],
  "PHẦN 01": [
    "MODULE 01",
    "模块 01"
  ],
  "Phân tích sản phẩm và xác định lợi thế cạnh tranh": [
    "Product Analysis & Competitive Advantage (USP)",
    "产品深度分析与核心竞争优势提炼"
  ],
  "Chuẩn hóa thông tin sản phẩm, giá và chính sách.": [
    "Standardize product specs, pricing, and commercial policies.",
    "标准化梳理产品参数、定价体系与商务政策。"
  ],
  "Phân tích tính năng, lợi ích, giá trị và USP.": [
    "Break down features, benefits, core value, and USP.",
    "拆解产品功能、客户利益、核心价值与差异化 USP。"
  ],
  "Xác định yếu tố mua hàng và lợi thế cạnh tranh.": [
    "Identify key buying triggers and competitive differentiators.",
    "精准识别核心购买驱动因素与竞争壁垒。"
  ],
  "Viết mô tả sản phẩm chuẩn SEO, hỗ trợ bán hàng.": [
    "Draft SEO-ready, conversion-focused product descriptions.",
    "撰写符合 SEO 标准且助力转化的产品说明文案。"
  ],
  "Sản phẩm thực hành:": [
    "Hands-on Deliverable:",
    "实战产出："
  ],
  "01 phân tích sản phẩm và ma trận USP.": [
    "01 Product Analysis & USP Matrix.",
    "01 份产品深度分析与 USP 卖点矩阵。"
  ],
  "PHẦN 02": [
    "MODULE 02",
    "模块 02"
  ],
  "Xây dựng chiến lược Marketing bằng A.I": [
    "Building A.I-Powered Marketing Strategy",
    "用 A.I 构建企业营销战略"
  ],
  "Phân tích thị trường, xu hướng và đối thủ.": [
    "Analyze market landscape, trends, and competitors.",
    "系统调研市场趋势、行业动态与主要竞品。"
  ],
  "Xác định ICP, phân khúc và nhu cầu khách hàng.": [
    "Define ICP, market segments, and core customer needs.",
    "明确理想客户画像（ICP）、细分人群与核心需求。"
  ],
  "Phân tích SWOT, định vị và thông điệp Marketing.": [
    "Conduct SWOT analysis, brand positioning, and key messaging.",
    "开展 SWOT 分析，确立品牌定位与核心传播主张。"
  ],
  "Chọn kênh, phân bổ nguồn lực và lập kế hoạch 90 ngày.": [
    "Select channels, allocate resources, and map a 90-day plan.",
    "优选投放渠道、合理配置资源并制定 90 天行动计划。"
  ],
  "01 chiến lược Marketing và chân dung khách hàng.": [
    "01 Marketing Strategy & Customer Persona.",
    "01 份营销战略方案与精准客户画像。"
  ],
  "PHẦN 03": [
    "MODULE 03",
    "模块 03"
  ],
  "Thiết kế hành trình khách hàng và phễu bán hàng": [
    "Designing Customer Journey & Sales Funnel",
    "设计客户旅程与高转化销售漏斗"
  ],
  "Vẽ hành trình khách hàng từ nhận biết đến giới thiệu.": [
    "Map the buyer journey from awareness to advocacy.",
    "绘制从品牌认知、考量转化到口碑转介绍的完整旅程。"
  ],
  "Thiết kế phễu thu hút, nuôi dưỡng, chuyển đổi và chăm sóc.": [
    "Architect attract, nurture, convert, and retain funnel stages.",
    "构建“引流 - 培育 - 成交 - 留存”全周期营销漏斗。"
  ],
  "Tạo Lead Magnet, phân loại khách và kịch bản tiếp cận.": [
    "Create Lead Magnets, segment leads, and draft outreach flows.",
    "设计高吸引诱饵（Lead Magnet）、客户分级与触达脚本。"
  ],
  "Xác định KPI và điểm nghẽn từng giai đoạn.": [
    "Pinpoint stage-by-stage KPIs and conversion bottlenecks.",
    "明确各阶段核心 KPI 并定位转化流失卡点。"
  ],
  "01 hành trình khách hàng và phễu bán hàng.": [
    "01 Customer Journey Map & Sales Funnel.",
    "01 份客户旅程地图与销售转化漏斗。"
  ],
  "BUỔI 02": [
    "SESSION 02",
    "第 02 场"
  ],
  "CONTENT MARKETING - HÌNH ẢNH - VIDEO A.I": [
    "CONTENT MARKETING - AD VISUALS - A.I VIDEO",
    "内容营销 - 广告视觉 - A.I 短视频"
  ],
  "03 GIỜ - 04 HỌC PHẦN": [
    "03 HOURS - 04 MODULES",
    "03 小时 - 04 个模块"
  ],
  "Buổi 02 - Nhà máy nội dung": [
    "Session 02 - Content Engine",
    "第 02 场 - 多渠道内容工厂"
  ],
  "Trọng tâm trực quan - Phần 04 đến 07": [
    "Visual Focus - Modules 04 to 07",
    "核心全景 - 模块 04 至 07"
  ],
  "Sản xuất Content, Hình ảnh Quảng cáo & Video A.I Đa nền tảng": [
    "Multi-Platform Content, Ad Creatives & A.I Video Production",
    "多平台高转化文案、广告视觉与 A.I 视频工业化生产"
  ],
  "Biến chiến lược thành tài sản truyền thông thu hút khách hàng trên Facebook, Zalo, TikTok, Reels và Shorts với tốc độ và độ đồng bộ cao.": [
    "Turn strategy into magnetic media assets across Facebook, Zalo, TikTok, Reels, and Shorts with rapid turnaround and brand consistency.",
    "将战略转化为覆盖 Facebook、Zalo、TikTok、Reels 与 Shorts 的高质感内容资产，实现高速、高一致性输出。"
  ],
  "Kế hoạch Content 30-90 ngày": [
    "30-90 Day Content Plan",
    "30-90 天内容排期"
  ],
  "Bộ ảnh quảng cáo": [
    "Ad Visual Kit",
    "广告视觉套图"
  ],
  "Kịch bản & Video A.I": [
    "A.I Script & Video",
    "A.I 脚本与短视频"
  ],
  "PHẦN 04": [
    "MODULE 04",
    "模块 04"
  ],
  "Lập kế hoạch Content Marketing bằng A.I": [
    "A.I Content Marketing Planning",
    "用 A.I 制定内容营销规划"
  ],
  "Xác định mục tiêu, trụ cột nội dung theo hành trình.": [
    "Define content goals and pillars aligned with buyer stages.",
    "按客户旅程阶段确立内容目标与核心内容支柱。"
  ],
  "Khai thác chủ đề từ nhu cầu và câu hỏi khách hàng.": [
    "Mine winning topics from real customer questions and pain points.",
    "从真实客户痛点与高频咨询中深度挖掘爆款选题。"
  ],
  "Lập lịch Content 30-90 ngày theo từng kênh.": [
    "Build a 30-90 day multi-channel editorial calendar.",
    "制定分渠道、可执行的 30-90 天内容发布排期表。"
  ],
  "Thiết lập quy trình sản xuất, duyệt và KPI nội dung.": [
    "Establish production workflows, review gates, and content KPIs.",
    "建立高效内容生产、审核把关与 KPI 评估机制。"
  ],
  "01 kế hoạch Content 30-90 ngày.": [
    "01 30-90 Day Content Marketing Plan.",
    "01 份 30-90 天全渠道内容营销计划。"
  ],
  "PHẦN 05": [
    "MODULE 05",
    "模块 05"
  ],
  "Sáng tạo nội dung bán hàng đa kênh": [
    "Multi-Channel Sales Copywriting",
    "多渠道高转化销售文案创作"
  ],
  "Viết bài quảng cáo, giới thiệu sản phẩm và ưu đãi.": [
    "Craft ad copy, product launches, and promotional offers.",
    "高效撰写投放广告、产品种草与促销活动文案。"
  ],
  "Viết theo cấu trúc: Nỗi đau - Giải pháp - Lợi ích - CTA.": [
    "Apply the proven Pain - Solution - Benefit - CTA framework.",
    "熟练运用“痛点 - 方案 - 价值 - 行动号召”转化结构。"
  ],
  "Soạn nội dung Facebook, Zalo, Website, email và tư vấn.": [
    "Write tailored copy for Facebook, Zalo, Website, email, and chat.",
    "快速生成适配社交平台、官网、邮件及私域咨询的话术文案。"
  ],
  "Điều chỉnh thông điệp theo từng nhóm khách hàng.": [
    "Adapt tone and messaging to distinct customer segments.",
    "针对不同细分客群精准调优沟通语气与核心卖点。"
  ],
  "01 bộ nội dung bán hàng đa kênh.": [
    "01 Multi-Channel Sales Content Kit.",
    "01 套多渠道销售文案素材包。"
  ],
  "PHẦN 06": [
    "MODULE 06",
    "模块 06"
  ],
  "Thiết kế hình ảnh quảng cáo bằng A.I": [
    "Designing Advertising Visuals with A.I",
    "用 A.I 高效设计商业广告视觉"
  ],
  "Tạo trợ lý hình ảnh theo sản phẩm và thương hiệu.": [
    "Configure a brand-aligned A.I visual assistant for your products.",
    "搭建贴合品牌视觉规范与产品特性的 A.I 绘图助手。"
  ],
  "Thiết kế Banner, Poster, Infographic và ảnh mạng xã hội.": [
    "Design Banners, Posters, Infographics, and social media visuals.",
    "高效产出横幅 Banner、海报、信息图及社交媒体配图。"
  ],
  "Tạo ảnh sản phẩm, nhân vật và nội dung quảng cáo.": [
    "Generate product scenes, brand characters, and ad creatives.",
    "生成高质感产品场景图、品牌人物及广告创意素材。"
  ],
  "Tối ưu bố cục, kích thước theo từng nền tảng.": [
    "Optimize framing and aspect ratios for every platform.",
    "按不同投放平台规范精准优化构图与尺寸比例。"
  ],
  "01 bộ hình ảnh quảng cáo đa kênh.": [
    "01 Multi-Channel Advertising Visual Pack.",
    "01 套多平台商业广告视觉套图。"
  ],
  "PHẦN 07": [
    "MODULE 07",
    "模块 07"
  ],
  "Xây dựng kịch bản và sáng tạo Video bằng A.I": [
    "A.I Video Scripting & Production",
    "用 A.I 编写脚本并制作营销短视频"
  ],
  "Xác định mục tiêu, khách hàng, Hook và thông điệp.": [
    "Define video objective, target viewer, scroll-stopping Hook, and CTA.",
    "明确视频目标、目标受众、前3秒黄金钩子与核心信息。"
  ],
  "Viết kịch bản, Storyboard và phân cảnh bán hàng.": [
    "Write high-retention scripts, storyboards, and sales scenes.",
    "编写高留存短视频脚本、分镜表与带货演示场景。"
  ],
  "Tạo hình ảnh, nhân vật, giọng đọc và âm thanh A.I.": [
    "Generate consistent visuals, characters, A.I voiceovers, and audio.",
    "利用 A.I 生成连贯画面、数字角色、自然配音与背景音效。"
  ],
  "Hoàn thiện Video ngắn cho TikTok, Reels, Shorts và quảng cáo.": [
    "Finalize short-form videos for TikTok, Reels, Shorts, and paid ads.",
    "完成适配 TikTok、Reels、Shorts 及信息流广告的成片制作。"
  ],
  "01 kịch bản và Video A.I mẫu.": [
    "01 Sales Script & Sample A.I Video.",
    "01 份短视频脚本与 A.I 示范成片。"
  ],
  "BUỔI 03": [
    "SESSION 03",
    "第 03 场"
  ],
  "CHUẨN HÓA BÁN HÀNG - LANDING PAGE - TRỢ LÝ A.I": [
    "SALES STANDARDIZATION - LANDING PAGE - A.I ASSISTANT",
    "销售标准化 - 转化落地页 - A.I 销售助手"
  ],
  "Buổi 03 - Chuyển đổi doanh số": [
    "Session 03 - Revenue Conversion",
    "第 03 场 - 销售转化加速"
  ],
  "Trọng tâm trực quan - Phần 08 đến 10": [
    "Visual Focus - Modules 08 to 10",
    "核心全景 - 模块 08 至 10"
  ],
  "Chuẩn hóa Sale-kit, Dựng Landing Page & Trợ lý A.I Bán hàng": [
    "Standardized Sale-kit, High-Converting Landing Page & A.I Sales Assistant",
    "标准化销售工具包、高转化落地页与 24/7 A.I 销售助手"
  ],
  "Trang bị đầy đủ tài liệu thuyết phục, trang bán hàng tối ưu chuyển đổi và Trợ lý A.I tư vấn 24/7 theo đúng dữ liệu sản phẩm và chính sách doanh nghiệp.": [
    "Equip your commercial team with persuasive collateral, conversion-optimized Landing Pages, and a 24/7 A.I Assistant trained on your official products and policies.",
    "为销售团队配齐高说服力商务资料、高转化营销落地页，以及严格遵循企业产品与政策数据的 24/7 智能销售助手。"
  ],
  "Bộ Sale-kit chuẩn": [
    "Standard Sale-kit",
    "标准销售工具包"
  ],
  "Landing Page bán hàng": [
    "Sales Landing Page",
    "高转化销售落地页"
  ],
  "Trợ lý A.I tư vấn": [
    "A.I Sales Assistant",
    "智能咨询 A.I 助手"
  ],
  "PHẦN 08": [
    "MODULE 08",
    "模块 08"
  ],
  "Xây dựng Sale-kit bán hàng bằng A.I": [
    "Building Professional Sale-kits with A.I",
    "用 A.I 打造专业销售工具包（Sale-kit）"
  ],
  "Tạo hồ sơ doanh nghiệp, Brochure, Catalogue và tài liệu sản phẩm.": [
    "Generate company profiles, Brochures, Catalogues, and product sheets.",
    "快速构建企业简介、宣传册、产品目录与核心介绍资料。"
  ],
  "Soạn bảng giá, gói dịch vụ, ưu đãi, Proposal và Case Study.": [
    "Draft pricing tables, service packages, offers, Proposals, and Case Studies.",
    "标准化整理报价方案、服务套餐、优惠政策、提案及成功案例。"
  ],
  "Tạo câu hỏi khai thác nhu cầu và kịch bản tư vấn.": [
    "Create discovery questions and structured consultative scripts.",
    "设计精准需求挖掘问题清单与专业顾问式销售话术。"
  ],
  "Soạn FAQ, xử lý phản đối, theo dõi và chốt đơn.": [
    "Build FAQ playbooks, objection handling, follow-up, and closing scripts.",
    "编写高频 FAQ、异议化解手册及持续跟进促单脚本。"
  ],
  "01 bộ Sale-kit và tài liệu tư vấn.": [
    "01 Complete Sale-kit & Consultation Playbook.",
    "01 套标准化销售工具包与咨询话术手册。"
  ],
  "PHẦN 09": [
    "MODULE 09",
    "模块 09"
  ],
  "Thiết kế Landing Page bán hàng bằng A.I": [
    "Building High-Converting Sales Landing Pages with A.I",
    "用 A.I 快速搭建高转化销售落地页"
  ],
  "Xác định mục tiêu và cấu trúc Landing Page.": [
    "Define conversion goals and persuasive Landing Page wireframe.",
    "明确转化目标并规划高说服力落地页结构框架。"
  ],
  "Viết tiêu đề, giải pháp, lợi ích, bằng chứng và CTA.": [
    "Write headlines, value propositions, social proof, and strong CTAs.",
    "撰写吸睛标题、解决方案、核心利益、信任背书与行动号召。"
  ],
  "Tạo hình ảnh, Banner và dựng trang bằng A.I/no-code.": [
    "Generate visuals, Banners, and assemble the page with A.I / no-code tools.",
    "借助 A.I 与零代码工具生成视觉 Banner 并快速上线页面。"
  ],
  "Tích hợp biểu mẫu, tối ưu di động và thử nghiệm CTA.": [
    "Integrate lead forms, optimize mobile UX, and test CTA performance.",
    "集成线索收集表单、优化移动端体验并测试按钮转化率。"
  ],
  "01 Landing Page bán hàng.": [
    "01 Live Sales Landing Page Prototype.",
    "01 套可运行的销售转化落地页原型。"
  ],
  "PHẦN 10": [
    "MODULE 10",
    "模块 10"
  ],
  "Xây dựng Trợ lý A.I bán hàng": [
    "Creating an A.I Sales Assistant",
    "打造企业专属 A.I 智能销售助手"
  ],
  "Chuẩn hóa dữ liệu sản phẩm, giá, chính sách và FAQ.": [
    "Structure official product data, pricing, policies, and FAQs.",
    "结构化整理企业产品知识库、报价体系、商务政策与 FAQ。"
  ],
  "Thiết lập Trợ lý A.I tư vấn theo nhu cầu khách hàng.": [
    "Configure an A.I Assistant that tailors advice to customer needs.",
    "配置能够按客户真实需求进行个性化推荐的智能销售助手。"
  ],
  "Thiết lập cách trả lời, giới hạn cam kết và chuyển nhân viên.": [
    "Set tone rules, commitment guardrails, and human handoff triggers.",
    "设定标准回复规范、承诺安全边界及人工接管转接机制。"
  ],
  "Kiểm thử tình huống và tối ưu câu trả lời.": [
    "Stress-test real customer scenarios and fine-tune response quality.",
    "模拟真实复杂对话场景进行压力测试并持续优化回答质量。"
  ],
  "01 Trợ lý A.I bán hàng.": [
    "01 Configured A.I Sales Assistant.",
    "01 套配置完成的 A.I 智能销售助手。"
  ],
  "BUỔI 04": [
    "SESSION 04",
    "第 04 场"
  ],
  "CHĂM SÓC KHÁCH HÀNG - PHÂN TÍCH DỮ LIỆU - ĐIỀU HÀNH": [
    "CUSTOMER CARE - DATA ANALYTICS - EXECUTIVE AI",
    "客户维护 - 数据分析 - 智能经营决策"
  ],
  "Buổi 04 - Quản trị & Điều hành": [
    "Session 04 - Governance & Leadership",
    "第 04 场 - 数据治理与高管决策"
  ],
  "Trọng tâm trực quan - Phần 11 đến 13": [
    "Visual Focus - Modules 11 to 13",
    "核心全景 - 模块 11 至 13"
  ],
  "App Báo giá - CSKH, Dashboard KPI & Trợ lý CEO A.I Điều hành": [
    "Quotation & CSKH App, KPI Dashboard & Executive CEO A.I Copilot",
    "智能报价客服应用、KPI 数据看板与 CEO A.I 决策参谋"
  ],
  "Khép kín vòng đời khách hàng và nâng cấp năng lực điều hành: theo dõi chỉ số trực quan, phát hiện điểm nghẽn và tổng hợp quyết định nhanh chóng.": [
    "Close the customer lifecycle loop and elevate executive governance: monitor real-time KPIs, spot bottlenecks, and accelerate management decisions.",
    "完整闭环客户生命周期并升级企业管理效能：直观洞察核心经营指标、快速识别瓶颈并提升决策效率。"
  ],
  "App báo giá & CSKH": [
    "Quotation & Care App",
    "报价与客服应用"
  ],
  "Dashboard KPI": [
    "KPI Dashboard",
    "KPI 数据看板"
  ],
  "CEO A.I điều hành": [
    "Executive CEO A.I",
    "CEO A.I 管理参谋"
  ],
  "PHẦN 11": [
    "MODULE 11",
    "模块 11"
  ],
  "Xây dựng App báo giá, hợp đồng và chăm sóc khách hàng": [
    "Building Quotation, Contract & Customer Care Apps",
    "搭建智能报价、合同与客户维护应用"
  ],
  "Xác định chức năng App, chuẩn hóa dữ liệu sản phẩm.": [
    "Scope core App workflows and structure product catalog data.",
    "规划应用核心功能并标准化产品目录与报价数据。"
  ],
  "Tạo Chatbot trả lời FAQ và thu thập nhu cầu khách.": [
    "Build a Chatbot to answer FAQs and capture customer requirements.",
    "搭建自动解答高频 FAQ 并收集客户需求的智能机器人。"
  ],
  "Tạo tin nhắn chào mừng, nhắc tư vấn và theo dõi báo giá.": [
    "Automate welcome messages, consultation reminders, and quote follow-ups.",
    "配置自动化欢迎语、预约提醒与报价持续跟进流程。"
  ],
  "Thiết kế chăm sóc sau mua, mua lại và nâng cấp.": [
    "Design post-purchase care, repeat orders, and upsell journeys.",
    "设计完善的售后关怀、复购激活与客户升级方案。"
  ],
  "01 App/Chatbot báo giá và chăm sóc khách.": [
    "01 Quotation & Customer Care App/Chatbot Prototype.",
    "01 套智能报价与客户维护应用/机器人原型。"
  ],
  "PHẦN 12": [
    "MODULE 12",
    "模块 12"
  ],
  "Phân tích dữ liệu Marketing và bán hàng": [
    "Marketing & Sales Data Analytics",
    "营销与销售数据深度分析"
  ],
  "Chuẩn hóa dữ liệu và thiết lập KPI kinh doanh.": [
    "Clean operational datasets and define commercial KPIs.",
    "标准化业务数据口径并建立核心经营 KPI 指标体系。"
  ],
  "Đo hiệu quả kênh, nội dung, chiến dịch và chuyển đổi.": [
    "Measure channel ROI, content impact, campaigns, and conversion rates.",
    "量化评估各渠道投放、内容表现、营销活动及转化效率。"
  ],
  "Tạo Dashboard theo dõi ngân sách, khách hàng và doanh thu.": [
    "Build visual Dashboards tracking budget, leads, and revenue.",
    "搭建直观追踪预算消耗、线索量与营收增长的数据看板。"
  ],
  "Dùng A.I phát hiện điểm nghẽn và đề xuất tối ưu.": [
    "Use A.I to uncover funnel bottlenecks and optimization actions.",
    "借助 A.I 自动诊断转化瓶颈并提出针对性优化建议。"
  ],
  "01 bộ KPI và Dashboard kinh doanh.": [
    "01 Commercial KPI Framework & Analytics Dashboard.",
    "01 套商业 KPI 体系与经营数据分析看板。"
  ],
  "PHẦN 13": [
    "MODULE 13",
    "模块 13"
  ],
  "CEO A.I - Trợ lý điều hành kinh doanh và Marketing": [
    "CEO A.I - Executive Business & Marketing Copilot",
    "CEO A.I - 企业经营与营销智能决策参谋"
  ],
  "Tạo Trợ lý A.I theo vai trò và mục tiêu quản lý.": [
    "Configure a role-specific Executive A.I aligned with leadership goals.",
    "按管理者角色与年度经营目标定制专属高管 A.I 助手。"
  ],
  "Tổng hợp báo cáo, KPI, chiến dịch và tiến độ.": [
    "Auto-summarize reports, KPIs, campaigns, and project milestones.",
    "自动汇总跨部门经营报告、KPI 达成率与项目推进进度。"
  ],
  "Phân tích kết quả, cơ hội, rủi ro và tăng trưởng.": [
    "Analyze performance, growth opportunities, and operational risks.",
    "多维分析经营成果、潜在增长机遇与运营风险预警。"
  ],
  "Chuyển biên bản họp thành nhiệm vụ, người phụ trách, hạn.": [
    "Convert meeting minutes into clear tasks, owners, and deadlines.",
    "一键将会议纪要转化为明确的任务清单、责任人与截止节点。"
  ],
  "01 CEO A.I hỗ trợ điều hành.": [
    "01 Executive CEO A.I Management Assistant.",
    "01 套辅助管理决策的 CEO A.I 智能参谋。"
  ],
  "04 - ĐẦU RA HỮU HÌNH SAU KHÓA HỌC": [
    "04 - TANGIBLE COURSE DELIVERABLES",
    "04 - 课程实战交付成果清单"
  ],
  "Bộ 12 sản phẩm học viên hoàn thiện trực tiếp trong 12 giờ": [
    "12 Practical Assets Completed Directly Within 12 Hours",
    "学员在 12 小时内亲手完成的 12 项实战交付成果"
  ],
  "Mỗi học viên rời khóa học với 12 bản mẫu thực hành hoàn chỉnh gắn liền với sản phẩm, dịch vụ và mô hình vận hành của chính doanh nghiệp.": [
    "Every participant graduates with 12 complete working prototypes directly tailored to their company's products, services, and operating model.",
    "每位学员结业时都将带走 12 份紧贴本企业真实产品、服务与运营模式的完整实战原型。"
  ],
  "01 bản phân tích sản phẩm, USP và lợi thế cạnh tranh.": [
    "01 Product Analysis, USP & Competitive Advantage Matrix.",
    "01 份产品深度剖析、USP 与核心竞争优势矩阵。"
  ],
  "01 chiến lược Marketing và chân dung khách hàng mục tiêu.": [
    "01 Marketing Strategy & Ideal Customer Profile (ICP).",
    "01 份企业营销战略方案与目标客户画像。"
  ],
  "01 bản đồ hành trình khách hàng và phễu bán hàng.": [
    "01 Customer Journey Map & Conversion Sales Funnel.",
    "01 份完整客户旅程地图与高转化销售漏斗。"
  ],
  "01 kế hoạch Content Marketing 30-90 ngày.": [
    "01 30-90 Day Multi-Channel Content Marketing Plan.",
    "01 份 30-90 天全渠道内容营销排期计划。"
  ],
  "01 bộ nội dung truyền thông và bán hàng đa kênh.": [
    "01 Multi-Channel Communications & Sales Copy Kit.",
    "01 套多渠道传播与高转化销售文案素材。"
  ],
  "01 bộ hình ảnh quảng cáo và 01 Video A.I mẫu.": [
    "01 Advertising Visual Set & 01 Sample A.I Video.",
    "01 套商业广告视觉素材与 01 支 A.I 示范短视频。"
  ],
  "01 bộ Sale-kit bán hàng chuyên nghiệp.": [
    "01 Professional Commercial Sale-kit.",
    "01 套标准化专业商务销售工具包（Sale-kit）。"
  ],
  "01 Landing Page giới thiệu sản phẩm hoặc dịch vụ.": [
    "01 Product or Service Conversion Landing Page.",
    "01 套产品或服务专属营销转化落地页。"
  ],
  "01 Trợ lý A.I hỗ trợ đội ngũ bán hàng.": [
    "01 A.I Assistant Supporting the Sales Team.",
    "01 套赋能销售团队的智能 A.I 销售助手。"
  ],
  "01 bản mẫu App/Chatbot chăm sóc khách hàng.": [
    "01 Customer Care App / Chatbot Working Prototype.",
    "01 套客户咨询与售后维护应用/机器人原型。"
  ],
  "01 Dashboard theo dõi Marketing và bán hàng.": [
    "01 Marketing & Sales Performance Tracking Dashboard.",
    "01 套营销与销售业绩追踪可视化数据看板。"
  ],
  "01 mô hình CEO A.I hỗ trợ điều hành kinh doanh.": [
    "01 Executive CEO A.I Business Management Copilot.",
    "01 套辅助经营决策的 CEO A.I 管理模型。"
  ],
  "Lưu ý minh bạch:": [
    "Transparency Note:",
    "透明说明："
  ],
  "Trong 12 giờ, học viên hoàn thành các sản phẩm ở dạng bản mẫu thực hành. Mức độ hoàn thiện và khả năng triển khai chính thức phụ thuộc vào dữ liệu đầu vào, công cụ, tài khoản và thời gian phát triển tiếp theo. Các nội dung báo giá, hợp đồng và chính sách cần được doanh nghiệp kiểm tra, phê duyệt trước khi sử dụng.": [
    "Within 12 hours, participants complete all 12 assets as working practical prototypes. Final production readiness depends on input data quality, tools, accounts, and subsequent refinement. All quotations, contracts, and policy drafts must be reviewed and approved by the enterprise prior to official use.",
    "在 12 小时集训内，学员将完成全部 12 项成果的实战原型。最终正式商用落地的完善度取决于企业输入数据质量、工具账号配置及后续迭代投入。所有涉及报价、合同与商务政策的文本均须经企业内部审核批准后方可正式使用。"
  ],
  "05 - HỒ SƠ GIẢNG VIÊN CHƯƠNG TRÌNH": [
    "05 - LEAD INSTRUCTOR PROFILE",
    "05 - 课程主讲导师简介"
  ],
  "Trực tiếp dẫn dắt bởi Chuyên gia Nguyễn Đình Nam": [
    "Directly Led by Expert Nguyen Dinh Nam",
    "由实战专家阮廷南（Nguyen Dinh Nam）亲自领衔授课"
  ],
  "Hơn 20 năm kinh nghiệm thực chiến trong lĩnh vực Truyền thông, Marketing, Đào tạo và Tư vấn chiến lược doanh nghiệp cho các tập đoàn, ngân hàng và tổ chức quốc tế.": [
    "Over 20 years of hands-on experience in Communications, Marketing, Corporate Training, and Strategic Advisory for major banks, conglomerates, and international organizations.",
    "深耕品牌传播、市场营销、企业培训与战略咨询 20 余年，长期服务于大型银行、知名集团与国际组织。"
  ],
  "Giảng viên chương trình": [
    "Lead Program Instructor",
    "课程首席主讲导师"
  ],
  "Nguyễn Đình Nam": [
    "Nguyen Dinh Nam",
    "阮廷南 (Nguyen Dinh Nam)"
  ],
  "Founder & CEO Công ty TNHH New Plus Media": [
    "Founder & CEO, New Plus Media Co., Ltd.",
    "New Plus Media 有限公司 创始人兼 CEO"
  ],
  "Giám đốc Marketing - IBSS Việt Nam": [
    "Marketing Director, IBSS Vietnam",
    "IBSS 越南 市场总监"
  ],
  "Gọi 0913 898 286": [
    "Call 0913 898 286",
    "致电 0913 898 286"
  ],
  "Profile npm.vn/namnguyen": [
    "Profile: npm.vn/namnguyen",
    "导师档案 npm.vn/namnguyen"
  ],
  "Kinh nghiệm Truyền thông, Marketing, Đào tạo và Tư vấn chiến lược": [
    "Years in Communications, Marketing, Training & Strategy Advisory",
    "品牌传播、市场营销、企业培训与战略咨询实战积淀"
  ],
  "Lãnh đạo doanh nghiệp đã được huấn luyện trên khắp các tỉnh thành": [
    "Business leaders trained across provinces and cities nationwide",
    "累计培养遍布全国各省市的企业高管与核心管理者"
  ],
  "Đa lĩnh vực": [
    "Multi-Industry",
    "跨多行业深耕"
  ],
  "Ngân hàng, BĐS, Logistics, Công nghệ, Giáo dục, Spa": [
    "Banking, Real Estate, Logistics, Tech, Education & Wellness",
    "涵盖银行、地产、物流、科技、教育及康养服务等领域"
  ],
  "Kinh nghiệm giảng dạy & huấn luyện": [
    "Teaching & Executive Coaching Experience",
    "授课与企业高管教练履历"
  ],
  "Chuyên gia huấn luyện ứng dụng A.I và đổi mới sáng tạo trong giảng dạy, quản lý giáo dục và quản trị doanh nghiệp.": [
    "Specialist in applied A.I and innovation training across executive management, business operations, and higher education.",
    "专注企业管理、教育治理与商业创新领域的 A.I 实战应用培训专家。"
  ],
  "Giảng viên cao cấp huấn luyện Marketing và A.I; đào tạo Digital Marketing cho doanh nghiệp B2B của tổ chức JICA (Cơ quan Hợp tác Quốc tế Nhật Bản).": [
    "Senior Marketing & A.I trainer; Digital Marketing instructor for B2B enterprise programs of JICA (Japan International Cooperation Agency).",
    "资深营销与 A.I 导师，担任日本国际协力机构（JICA）B2B 企业数字营销项目特聘讲师。"
  ],
  "Giảng dạy và tư vấn cho FPT MBA, IBSS Đan Mạch, Hiệp hội Doanh nghiệp TP.HCM, Tổng công ty Tân Cảng, Sở Công Thương, Sở KH&ĐT, Trung tâm Xúc tiến Thương mại, Hướng Nghiệp Á Âu.": [
    "Lecturer and advisor for FPT MBA, IBSS Denmark, Ho Chi Minh City Business Association (HUBA), Saigon Newport Corp, Departments of Industry & Trade / Planning & Investment, Trade Promotion Centers, and HNAAu.",
    "长期为 FPT MBA、丹麦 IBSS、胡志明市企业协会、西贡新港总公司、工贸厅、计划投资厅及贸易促进中心等机构授课与咨询。"
  ],
  "Trực tiếp huấn luyện về A.I và chuyển đổi số cho giảng viên, lãnh đạo doanh nghiệp tại TP.HCM, Huế, Tây Ninh, Bình Thuận, Ninh Thuận, Khánh Hòa, Bình Phước, Vĩnh Long, Cần Thơ, Sóc Trăng, An Giang, Tiền Giang, Kiên Giang.": [
    "Directly delivered A.I and digital transformation programs for executives and educators across Ho Chi Minh City, Hue, Tay Ninh, Binh Thuan, Ninh Thuan, Khanh Hoa, Binh Phuoc, Vinh Long, Can Tho, Soc Trang, An Giang, Tien Giang, and Kien Giang.",
    "足迹遍布胡志明市、顺化、西宁、平顺、宁顺、庆和、平福、永隆、芹苴、朔庄、安江、前江及坚江等地，为众多高管与讲师亲授 A.I 与数字化转型课程。"
  ],
  "Kinh nghiệm quản trị & làm việc": [
    "Executive Leadership & Consulting Track Record",
    "企业管理与商业咨询履历"
  ],
  "CEO, đồng sáng lập New Plus Media - đơn vị tư vấn triển khai chiến lược truyền thông, thương hiệu, Marketing và A.I cho hàng trăm thương hiệu.": [
    "CEO & Co-Founder of New Plus Media - advising and executing communications, branding, Marketing, and A.I strategies for hundreds of brands.",
    "New Plus Media 联合创始人兼 CEO，为数百家企业提供品牌传播、市场营销与 A.I 战略咨询与落地服务。"
  ],
  "Giám đốc Marketing - IBSS Việt Nam: phát triển hệ sinh thái học thuật kết hợp A.I trong giảng dạy MBA/DBA và giảng dạy quản trị chiến lược, Marketing số, lãnh đạo doanh nghiệp.": [
    "Marketing Director at IBSS Vietnam: pioneering A.I-integrated MBA/DBA ecosystems while lecturing in strategic management, digital Marketing, and leadership.",
    "IBSS 越南市场总监：推动 A.I 深度融入 MBA/DBA 教学体系，并主讲战略管理、数字营销与企业领导力课程。"
  ],
  "Kinh nghiệm quản lý cấp cao, trực tiếp xây dựng hệ thống bán hàng và ứng dụng công nghệ vào vận hành doanh nghiệp.": [
    "Senior executive background directly architecting commercial sales engines and technology-enabled operations.",
    "具备深厚的高层管理背景，亲历搭建高效销售体系并推动前沿科技赋能企业运营。"
  ],
  "Triển khai huấn luyện chuyên sâu cho Tân Cảng Sài Gòn, VSIP, Medent, VJCC, FPT, Techcombank, VNPT và nhiều tập đoàn lớn.": [
    "Delivered intensive corporate programs for Saigon Newport, VSIP, Medent, VJCC, FPT, Techcombank, VNPT, and numerous major enterprises.",
    "曾为西贡新港、VSIP、Medent、VJCC、FPT、Techcombank、VNPT 等多家龙头企业实施深度定制内训。"
  ],
  "Dự án & đối tác tiêu biểu đã triển khai": [
    "Featured Projects & Enterprise Partners",
    "代表性合作项目与标杆客户"
  ],
  "VSIP Việt Nam - Singapore": [
    "VSIP Vietnam - Singapore",
    "越新工业园 (VSIP)"
  ],
  "Tổng lãnh sự quán Hoa Kỳ - USA Education": [
    "U.S. Consulate General - USA Education",
    "美国驻胡志明市总领事馆 - USA Education"
  ],
  "Tập đoàn VNPT": [
    "VNPT Group",
    "越南邮电集团 (VNPT)"
  ],
  "FPT Telecom & FPT Education": [
    "FPT Telecom & FPT Education",
    "FPT 电信与 FPT 教育"
  ],
  "EMSs": [
    "EMSs",
    "EMSs"
  ],
  "Tập đoàn Đất Xanh": [
    "Dat Xanh Group",
    "绿地集团 (Dat Xanh)"
  ],
  "Mocha & Lakia": [
    "Mocha & Lakia",
    "Mocha & Lakia"
  ],
  "Các ĐH/Học viện: Yersin, FPT, Greenwich, Aptech, Jetking, STU, EUC, HNAA": [
    "Universities & Academies: Yersin, FPT, Greenwich, Aptech, Jetking, STU, EUC, HNAAu",
    "合作高校与学院：Yersin、FPT、Greenwich、Aptech、Jetking、STU、EUC、HNAAu"
  ],
  "06 - HÌNH ẢNH HUẤN LUYỆN THỰC TẾ": [
    "06 - REAL TRAINING GALLERY",
    "06 - 企业内训真实风采"
  ],
  "Dấu ấn triển khai tại các ngân hàng, tập đoàn và tổ chức quốc tế": [
    "Proven Delivery Across Banks, Corporations & International Institutions",
    "银行、大型集团与国际机构真实授课足迹"
  ],
  "Nhấn vào từng hình ảnh để xem kích thước lớn. Hỗ trợ điều hướng bằng bàn phím (Esc, phím mũi tên trái/phải).": [
    "Click any photo to view full size. Keyboard navigation supported (Esc, Left/Right arrows).",
    "点击任意照片即可放大浏览，支持键盘快捷键操作（Esc 退出，左右方向键切换）。"
  ],
  "Khóa học Phát triển Kinh doanh bằng A.I": [
    "Business Growth with A.I Program",
    "用 A.I 赋能企业增长实战课程"
  ],
  "Ngân hàng PVcomBank": [
    "PVcomBank",
    "越南大众商业银行 (PVcomBank)"
  ],
  "TP.HCM - Bình Dương": [
    "HCMC - Binh Duong",
    "胡志明市 - 平阳省"
  ],
  "Khóa học Phát triển Kinh doanh bằng A.I cho Doanh nghiệp": [
    "Corporate Business Growth with A.I Workshop",
    "企业级 A.I 商业增长实战培训班"
  ],
  "Huấn luyện thực chiến": [
    "Hands-on Bootcamp",
    "高管实战训练营"
  ],
  "Làm chủ A.I Kinh doanh cho đội ngũ lãnh đạo & quản lý": [
    "Mastering Business A.I for Executives & Managers",
    "面向企业高管与管理层的 A.I 商业实战研修"
  ],
  "Chương trình huấn luyện Digital Marketing thực chiến": [
    "Practical Digital Marketing Corporate Training",
    "企业数字营销实战训练项目"
  ],
  "Khóa huấn luyện Giám đốc cấp cao": [
    "Senior Executive Leadership Training",
    "高级管理层与企业总监研修班"
  ],
  "VNPT Đồng Nai": [
    "VNPT Dong Nai",
    "VNPT 同奈省分公司"
  ],
  "Huấn luyện ứng dụng A.I trong Kinh doanh và Dịch vụ": [
    "Applied A.I Training for Business & Customer Services",
    "A.I 在商业增长与客户服务中的应用内训"
  ],
  "Doanh nghiệp Khánh Hòa": [
    "Khanh Hoa Enterprises",
    "庆和省企业联合专场"
  ],
  "Chương trình Phát triển Kinh doanh bằng A.I thực chiến": [
    "Hands-on Business Growth with A.I Program",
    "A.I 赋能企业商业增长实战专场"
  ],
  "Doanh nghiệp Tây Ninh": [
    "Tay Ninh Enterprises",
    "西宁省企业联合专场"
  ],
  "Ứng dụng A.I xây dựng hệ thống Marketing và Bán hàng": [
    "Building A.I-Driven Marketing & Sales Systems",
    "运用 A.I 搭建企业营销与销售增长体系"
  ],
  "07 - CÂU HỎI THƯỜNG GẶP": [
    "07 - FREQUENTLY ASKED QUESTIONS",
    "07 - 常见问题解答"
  ],
  "Giải đáp nhanh trước khi tổ chức hoặc đăng ký tham gia": [
    "Quick Answers Before Booking or Enrolling",
    "报名前与企业内训筹备快速答疑"
  ],
  "Những thông tin quan trọng về yêu cầu đầu vào, hình thức triển khai và phạm vi sản phẩm thực hành.": [
    "Key details on prerequisites, delivery formats, data safety, and practical deliverables.",
    "关于学员基础要求、授课方式、数据安全及实战成果范围的核心说明。"
  ],
  "Nhân sự không chuyên kỹ thuật hoặc lập trình có theo kịp chương trình không?": [
    "Can non-technical staff without coding experience keep up with the program?",
    "没有技术或编程背景的业务人员能够顺利跟上课程吗？"
  ],
  "Chương trình được thiết kế cho lãnh đạo doanh nghiệp, quản lý và nhân sự khối Marketing, Kinh doanh, CSKH và Vận hành. Mọi phần thực hành đều sử dụng công cụ A.I và nền tảng no-code theo quy trình Hướng dẫn - Thực hành - Kiểm tra - Hoàn thiện, không yêu cầu nền tảng lập trình.": [
    "Yes. The curriculum is designed specifically for business leaders, managers, and Marketing, Sales, CSKH, and Operations teams. Every exercise uses intuitive A.I and no-code tools following our Coach - Practice - Verify - Refine method with zero coding required.",
    "完全可以。本课程专为企业高管及市场、销售、客服和运营团队打造，所有实操均采用直观易用的 A.I 与零代码平台，遵循“指导 - 实操 - 校验 - 完善”四步法，无需任何编程基础。"
  ],
  "Doanh nghiệp có thể tổ chức đào tạo riêng (In-house) hoặc học trực tuyến không?": [
    "Can companies book private In-house training or Live Online sessions?",
    "企业是否可以定制专属内训（In-house）或线上直播课程？"
  ],
  "Có. Khóa huấn luyện triển khai linh hoạt theo 03 hình thức: Trực tiếp tại doanh nghiệp (In-house), Trực tuyến (Online) hoặc Kết hợp (Hybrid), với địa điểm và lịch học sắp xếp theo kế hoạch của doanh nghiệp hoặc đơn vị tổ chức.": [
    "Yes. The program is delivered flexibly in 03 formats: On-site In-house at your company, Live Online, or Hybrid, with schedules and venues customized to your organization.",
    "可以。课程灵活支持三种形式：企业上门面授内训（In-house）、线上直播（Online）及线上线下混合模式（Hybrid），时间与地点完全配合企业计划安排。"
  ],
  "Học viên cần chuẩn bị gì trước khi tham gia 04 buổi huấn luyện?": [
    "What should participants prepare before joining the 04 sessions?",
    "学员在参加 04 场实战培训前需要提前准备什么？"
  ],
  "Học viên cần sử dụng máy tính xách tay và chuẩn bị sẵn thông tin sản phẩm, dịch vụ, bảng giá công khai và tài liệu bán hàng phù hợp để thực hành xây dựng trực tiếp 12 sản phẩm đầu ra tại lớp.": [
    "Participants should bring a laptop along with public/approved product details, service info, pricing sheets, and sales collateral so they can directly build all 12 deliverables in class.",
    "学员需自备笔记本电脑，并提前准备好合规可公开的产品介绍、服务说明、公开报价及基础销售资料，以便在课堂上直接打造 12 项实战产出。"
  ],
  "Sau 12 giờ học, 12 sản phẩm đầu ra đạt mức độ hoàn thiện như thế nào?": [
    "How complete are the 12 deliverables after the 12-hour program?",
    "完成 12 小时集训后，12 项实战成果将达到怎样的完善程度？"
  ],
  "Trong 12 giờ, học viên hoàn thành toàn bộ 12 sản phẩm ở dạng bản mẫu thực hành bám sát sản phẩm và dịch vụ của doanh nghiệp. Mức độ hoàn thiện và khả năng triển khai chính thức phụ thuộc vào dữ liệu đầu vào, công cụ, tài khoản và thời gian phát triển tiếp theo của đội ngũ.": [
    "Within 12 hours, every participant completes all 12 assets as working practical prototypes tailored to their business. Full production deployment depends on input data depth, tools, accounts, and subsequent team roll-out.",
    "在 12 小时内，学员将完成全部 12 项紧贴本企业业务的实战原型。后续全面上线部署的精细程度取决于输入数据完善度、工具账号配置及团队持续打磨时间。"
  ],
  "Vấn đề bảo mật dữ liệu doanh nghiệp khi dùng A.I được hướng dẫn như thế nào?": [
    "How is corporate data privacy addressed when using A.I tools?",
    "课程如何指导在使用 A.I 工具时保障企业数据安全？"
  ],
  "Nguyên tắc xuyên suốt của chương trình là sử dụng A.I có trách nhiệm, luôn kiểm chứng thông tin và bảo vệ dữ liệu nội bộ doanh nghiệp. Các tài liệu báo giá, hợp đồng và chính sách tạo ra ở dạng bản mẫu thực hành sẽ luôn được doanh nghiệp rà soát, phê duyệt trước khi sử dụng.": [
    "Our overarching rule is responsible A.I adoption: always verify outputs and safeguard confidential internal data. Draft quotations, contracts, and policies built in class must always be reviewed and approved by the business before official use.",
    "课程全程贯彻“负责任使用 A.I”原则：始终核查输出准确性并严密保护企业敏感内部数据。课堂产出的报价单、合同与政策草稿均须经企业内部审批后再正式启用。"
  ],
  "Quy trình nhận tư vấn chi tiết và xác nhận giữ chỗ diễn ra như thế nào?": [
    "How do consultation booking and seat confirmation work?",
    "预约详细咨询与确认锁定培训名额的流程是怎样的？"
  ],
  "Anh/Chị điền thông tin tại biểu mẫu đăng ký bên dưới hoặc gọi trực tiếp Hotline 0913 898 286. Sau khi gửi biểu mẫu, hệ thống sẽ ghi nhận yêu cầu tư vấn và hiển thị thông tin tài khoản Ngân hàng ACB chính thức để xác nhận giữ chỗ khi đã thống nhất lịch học và chi phí.": [
    "Simply complete the registration form below or call Hotline 0913 898 286. Upon submission, your inquiry is logged and official ACB Bank VietQR details appear for seat confirmation once schedule and tuition are agreed.",
    "您只需填写下方预约表单或直接致电热线 0913 898 286。提交后系统将自动登记您的需求，并展示官方 ACB 银行 VietQR 收款信息，待双方确认档期与费用后即可快捷确认名额。"
  ],
  "08 - ĐĂNG KÝ TƯ VẤN & GIỮ CHỖ": [
    "08 - BOOK CONSULTATION & RESERVE SEAT",
    "08 - 预约咨询与锁定名额"
  ],
  "Kết nối trực tiếp cùng New Plus Media để xây dựng lịch huấn luyện": [
    "Connect Directly with New Plus Media to Plan Your Training Schedule",
    "直连 New Plus Media，定制您的专属企业 A.I 培训计划"
  ],
  "Nhận đề cương chi tiết 04 buổi (13 học phần) phù hợp theo ngành nghề doanh nghiệp.": [
    "Receive the detailed 04-session (13-module) syllabus tailored to your industry.",
    "获取贴合贵司所属行业的 04 场（13 个模块）详细课程大纲。"
  ],
  "Tư vấn phương án tổ chức In-house, Online hoặc Hybrid theo quy mô đội ngũ.": [
    "Get tailored In-house, Online, or Hybrid delivery plans matched to your team size.",
    "按团队规模定制专属企业内训、线上直播或混合授课实施方案。"
  ],
  "Hiển thị ngay thông tin VietQR Ngân hàng ACB chính thức sau khi xác nhận thông tin đăng ký.": [
    "Instant display of official ACB Bank VietQR details right after registration.",
    "提交登记信息后立即展示官方 ACB 银行 VietQR 转账收款信息。"
  ],
  "Thông tin liên hệ chính thức": [
    "Official Contact Information",
    "官方联系方式"
  ],
  "Công ty TNHH New Plus Media": [
    "New Plus Media Co., Ltd.",
    "New Plus Media 有限公司"
  ],
  "618 đường 3/2, Phường 14, Quận 10, TP.HCM": [
    "618 Ba Thang Hai St., Ward 14, District 10, Ho Chi Minh City",
    "越南胡志明市第 10 郡第 14 坊 3/2 大道 618 号"
  ],
  "Biểu mẫu đăng ký tư vấn & giữ chỗ": [
    "Consultation & Seat Reservation Form",
    "课程咨询与名额预约表单"
  ],
  "Điền thông tin bên dưới để nhận đề cương khóa học, tư vấn lịch tổ chức và thông tin chuyển khoản chính thức.": [
    "Fill in your details below to receive the full syllabus, schedule consultation, and official bank transfer details.",
    "请填写以下信息，立即获取课程大纲、排期咨询及官方银行转账确认信息。"
  ],
  "Website": [
    "Website",
    "网站"
  ],
  "Họ và tên": [
    "Full Name",
    "您的姓名"
  ],
  "Ví dụ: Nguyễn Văn A": [
    "e.g. John Nguyen",
    "例如：张伟 / Nguyen Van A"
  ],
  "Số điện thoại": [
    "Phone Number",
    "联系电话"
  ],
  "Ví dụ: 0913 898 286": [
    "e.g. 0913 898 286",
    "例如：0913 898 286"
  ],
  "Email liên hệ": [
    "Contact Email",
    "联系邮箱"
  ],
  "Doanh nghiệp & Chức vụ": [
    "Company & Role",
    "所在企业与职位"
  ],
  "Ví dụ: Công ty ABC - GĐ Kinh doanh": [
    "e.g. ABC Corp - Sales Director",
    "例如：ABC 科技公司 - 销售总监"
  ],
  "Hình thức huấn luyện quan tâm": [
    "Preferred Training Format",
    "意向授课形式"
  ],
  "Huấn luyện trực tiếp tại doanh nghiệp (In-house)": [
    "On-site Corporate Training (In-house)",
    "企业上门面授内训（In-house）"
  ],
  "Huấn luyện trực tuyến (Online)": [
    "Live Online Training",
    "线上直播互动培训（Online）"
  ],
  "Huấn luyện kết hợp (Hybrid)": [
    "Hybrid Training (On-site + Online)",
    "线上线下混合培训（Hybrid）"
  ],
  "Đăng ký cá nhân / Nhóm quản lý": [
    "Individual / Executive Group Enrollment",
    "个人报名 / 管理团队小班报名"
  ],
  "Nhu cầu triển khai / Số lượng nhân sự dự kiến": [
    "Training Goals / Estimated Team Size",
    "培训需求 / 预计参训人数"
  ],
  "Chia sẻ ngắn gọn lĩnh vực kinh doanh, số lượng học viên dự kiến hoặc mục tiêu ưu tiên...": [
    "Briefly share your industry, expected number of participants, or top business goals...",
    "请简要说明贵司所属行业、预计参训人数或核心业务提升目标..."
  ],
  "Gửi đăng ký & xem thông tin VietQR": [
    "Submit & View Official VietQR",
    "提交预约并查看官方 VietQR"
  ],
  "Bằng việc gửi biểu mẫu, anh/chị đồng ý với": [
    "By submitting this form, you agree to New Plus Media's",
    "提交本表单即表示您同意 New Plus Media 的"
  ],
  "Chính sách bảo mật": [
    "Privacy Policy",
    "隐私政策"
  ],
  ",": [
    ",",
    "、"
  ],
  "Điều khoản sử dụng": [
    "Terms of Use",
    "使用条款"
  ],
  "và": [
    "and",
    "以及"
  ],
  "Chính sách thanh toán": [
    "Payment Policy",
    "支付政策"
  ],
  "của New Plus Media.": [
    ".",
    "。"
  ],
  "Thông tin chuyển khoản giữ chỗ chính thức (VietQR ACB)": [
    "Official Seat Confirmation Transfer Details (VietQR ACB)",
    "官方名额确认转账信息（VietQR ACB 银行）"
  ],
  "Hệ thống đã tiếp nhận đăng ký của anh/chị. Quét mã VietQR hoặc sao chép thông tin bên dưới khi hoàn tất xác nhận chi phí với đội ngũ tư vấn.": [
    "Your registration has been received. Scan the VietQR code or copy the details below once tuition is confirmed with our advisory team.",
    "系统已收到您的预约登记。待与顾问团队确认课程费用后，请扫描下方 VietQR 二维码或复制账号信息完成转账。"
  ],
  "Đã ghi nhận thông tin đăng ký. Đội ngũ New Plus Media sẽ liên hệ tư vấn trong thời gian sớm nhất.": [
    "Registration recorded. The New Plus Media team will reach out to advise you shortly.",
    "预约信息已成功登记，New Plus Media 顾问团队将尽快与您取得联系。"
  ],
  "VietQR chính thức - ACB": [
    "Official VietQR - ACB Bank",
    "官方收款码 VietQR - ACB 银行"
  ],
  "Ngân hàng": [
    "Bank",
    "开户银行"
  ],
  "Ngân hàng ACB - Chi nhánh Bến Thành": [
    "ACB Bank - Ben Thanh Branch",
    "亚洲商业银行（ACB）- 滨城分行"
  ],
  "Số tài khoản": [
    "Account Number",
    "银行账号"
  ],
  "Chủ tài khoản": [
    "Account Holder",
    "收款户名"
  ],
  "Nội dung CK": [
    "Transfer Memo",
    "转账附言"
  ],
  "KDAI 0913898286": [
    "KDAI 0913898286",
    "KDAI 0913898286"
  ],
  "Sao chép STK": [
    "Copy Account No.",
    "复制银行账号"
  ],
  "Sao chép nội dung CK": [
    "Copy Transfer Memo",
    "复制转账附言"
  ],
  "Kiểm tra trạng thái thanh toán": [
    "Check Payment Status",
    "实时查询支付状态"
  ],
  "Đăng ký thông tin mới": [
    "Register Another Inquiry",
    "填写新预约信息"
  ],
  "Đơn vị tư vấn chiến lược truyền thông, thương hiệu, Marketing và huấn luyện ứng dụng A.I thực chiến cho doanh nghiệp tại Việt Nam.": [
    "Strategic communications, branding, Marketing advisory, and hands-on corporate A.I training partner in Vietnam.",
    "越南领先的企业品牌传播、市场营销战略咨询与 A.I 商业实战培训机构。"
  ],
  "Liên hệ trực tiếp": [
    "Direct Contact",
    "直接联系"
  ],
  "Hotline: 0913 898 286": [
    "Hotline: 0913 898 286",
    "咨询热线：0913 898 286"
  ],
  "Email: dinhnamnet@gmail.com": [
    "Email: dinhnamnet@gmail.com",
    "电子邮箱：dinhnamnet@gmail.com"
  ],
  "Website: https://www.npm.vn": [
    "Website: https://www.npm.vn",
    "官方网站：https://www.npm.vn"
  ],
  "Hồ sơ giảng viên: npm.vn/namnguyen": [
    "Instructor Profile: npm.vn/namnguyen",
    "导师主页：npm.vn/namnguyen"
  ],
  "Pháp lý & Chính sách": [
    "Legal & Policies",
    "法律条款与政策"
  ],
  "Chính sách bảo mật thông tin": [
    "Information Privacy Policy",
    "信息隐私保护政策"
  ],
  "Chính sách thanh toán & VietQR": [
    "Payment & VietQR Policy",
    "支付与 VietQR 政策"
  ],
  "Lộ trình 04 buổi - 13 học phần": [
    "04 Sessions - 13 Modules Roadmap",
    "04 场 - 13 个模块课程路线"
  ],
  "Đăng ký tư vấn doanh nghiệp": [
    "Corporate Training Inquiry",
    "预约企业专属培训咨询"
  ],
  "Bản quyền thuộc về Công ty TNHH New Plus Media. Chương trình Phát Triển Kinh Doanh Bằng A.I.": [
    "Copyright by New Plus Media Co., Ltd. Business Growth with A.I Program.",
    "版权所有归 New Plus Media 有限公司。用 A.I 赋能企业增长培训项目。"
  ],
  "Ngân hàng BIDV - Khóa học Phát triển Kinh doanh bằng A.I": [
    "BIDV Bank - Business Growth with A.I Program",
    "BIDV 银行 - A.I 赋能企业增长实战课程"
  ],
  "Sau": [
    "Next",
    "下一张"
  ],
  "Cầm tay chỉ việc tại lớp": [
    "Hands-on Coaching In Class",
    "课堂一对一实操辅导"
  ],
  "Đào tạo doanh nghiệp quy mô lớn": [
    "Large-Scale Corporate Training",
    "大型企业专题培训"
  ],
  "Đóng gói trọn bộ từ chiến lược, Content, Video A.I đến Trợ lý bán hàng và CEO A.I": [
    "Complete growth assets from Strategy, Content & A.I Video to Sales Assistants and CEO A.I",
    "一站式打造从营销战略、内容与 A.I 视频，到销售助手与 CEO A.I 的增长资产"
  ],
  "Buổi 01 - Phễu A.I": [
    "Session 01 - A.I Funnel",
    "第 01 场 - A.I 漏斗"
  ],
  "Buổi 02 - Video A.I": [
    "Session 02 - A.I Video",
    "第 02 场 - A.I 视频"
  ],
  "Buổi 03 - Trợ lý A.I": [
    "Session 03 - A.I Assistant",
    "第 03 场 - A.I 助手"
  ],
  "Khóa Học Phát Triển Kinh Doanh Bằng A.I | Nguyễn Đình Nam": [
    "Business Growth with A.I Course | Nguyen Dinh Nam",
    "用 A.I 赋能企业增长实战课 | 阮廷南 (Nguyen Dinh Nam)"
  ],
  "Phát Triển Kinh Doanh Bằng A.I | Nguyễn Đình Nam - AI Marketing": [
    "Business Growth with A.I | Nguyen Dinh Nam - AI Marketing",
    "用 A.I 赋能企业增长 | 阮廷南 (Nguyen Dinh Nam) - AI Marketing"
  ],
  "Nguyễn Đình Nam - AI Marketing": [
    "Nguyen Dinh Nam - AI Marketing",
    "阮廷南 (Nguyen Dinh Nam) - AI Marketing"
  ],
  "Kết nối trực tiếp cùng Nguyễn Đình Nam - AI Marketing để xây dựng lịch huấn luyện": [
    "Connect Directly with Nguyen Dinh Nam - AI Marketing to Plan Your Training",
    "直连 阮廷南 - AI Marketing，定制您的专属企业 A.I 培训计划"
  ],
  "618 Đường 3/2, Phường 14, Quận 10, Tp.HCM": [
    "618 Ba Thang Hai St., Ward 14, District 10, Ho Chi Minh City",
    "越南胡志明市第 10 郡第 14 坊 3/2 大道 618 号"
  ],
  "www.npm.vn": [
    "www.npm.vn",
    "www.npm.vn"
  ],
  "facebook.com/namnguyen.ai.marketing": [
    "facebook.com/namnguyen.ai.marketing",
    "facebook.com/namnguyen.ai.marketing"
  ],
  "của Nguyễn Đình Nam - AI Marketing.": [
    ".",
    "。"
  ],
  "Đã ghi nhận thông tin đăng ký. Đội ngũ Nguyễn Đình Nam - AI Marketing sẽ liên hệ tư vấn trong thời gian sớm nhất.": [
    "Registration recorded. The Nguyen Dinh Nam - AI Marketing team will contact you shortly.",
    "预约信息已成功登记，阮廷南 - AI Marketing 团队将尽快与您联系。"
  ],
  "Nguyễn Đình Nam - AI Marketing: Thương hiệu cá nhân chia sẻ cách áp dụng Marketing và AI vào công việc, tư vấn chiến lược và huấn luyện doanh nghiệp thực chiến.": [
    "Nguyen Dinh Nam - AI Marketing: Personal brand sharing practical ways to apply Marketing and AI to work, strategic advisory, and hands-on corporate training.",
    "阮廷南 (Nguyen Dinh Nam) - AI Marketing：专注分享如何将市场营销与 AI 实战应用于日常工作、企业战略咨询与高管内训的个人品牌。"
  ],
  "Website: www.npm.vn": [
    "Website: www.npm.vn",
    "官方网站：www.npm.vn"
  ],
  "Facebook: facebook.com/namnguyen.ai.marketing": [
    "Facebook: facebook.com/namnguyen.ai.marketing",
    "Facebook：facebook.com/namnguyen.ai.marketing"
  ],
  "Profile: npm.vn/namnguyen": [
    "Profile: npm.vn/namnguyen",
    "导师主页：npm.vn/namnguyen"
  ],
  "Bản quyền thuộc về Nguyễn Đình Nam - AI Marketing. Chương trình Phát Triển Kinh Doanh Bằng A.I.": [
    "Copyright by Nguyen Dinh Nam - AI Marketing. Business Growth with A.I Program.",
    "版权所有归 阮廷南 - AI Marketing。用 A.I 赋能企业增长培训项目。"
  ],
  "Nam Nguyen - A.I Agent & Marketing": [
    "Nam Nguyen - A.I Agent & Marketing",
    "Nam Nguyen - A.I Agent & Marketing"
  ],
  "Tiếp tục": [
    "Resume",
    "继续"
  ],
  "Đã sao chép": [
    "Copied",
    "已复制"
  ],
  "Đang xử lý đăng ký...": [
    "Submitting registration...",
    "正在提交预约..."
  ],
  "Đang hiển thị: Buổi 01 / 03 học phần (Phần 01-03)": [
    "Showing: Session 01 / 03 Modules (Mod 01-03)",
    "当前显示：第 01 场 / 03 个模块（模块 01-03）"
  ],
  "Đang hiển thị: Buổi 02 / 04 học phần (Phần 04-07)": [
    "Showing: Session 02 / 04 Modules (Mod 04-07)",
    "当前显示：第 02 场 / 04 个模块（模块 04-07）"
  ],
  "Đang hiển thị: Buổi 03 / 03 học phần (Phần 08-10)": [
    "Showing: Session 03 / 03 Modules (Mod 08-10)",
    "当前显示：第 03 场 / 03 个模块（模块 08-10）"
  ],
  "Đang hiển thị: Buổi 04 / 03 học phần (Phần 11-13)": [
    "Showing: Session 04 / 03 Modules (Mod 11-13)",
    "当前显示：第 04 场 / 03 个模块（模块 11-13）"
  ],
  "Ngân hàng PVcomBank - Khóa học Phát triển Kinh doanh bằng A.I": [
    "PVcomBank - Business Growth with A.I Program",
    "PVcomBank 银行 - A.I 赋能企业增长实战课程"
  ],
  "Doanh nghiệp TP.HCM - Bình Dương - Khóa học Phát triển Kinh doanh bằng A.I": [
    "HCMC & Binh Duong Enterprises - Business Growth with A.I",
    "胡志明市与平阳省企业 - A.I 赋能企业增长实战课程"
  ],
  "Làm chủ A.I Kinh doanh - Huấn luyện thực chiến": [
    "Mastering Business A.I - Hands-on Corporate Training",
    "驾驭商业 A.I - 企业实战训练营"
  ],
  "FPT Telecom - Digital Marketing thực chiến": [
    "FPT Telecom - Practical Digital Marketing Workshop",
    "FPT Telecom - 数字营销实战内训"
  ],
  "VJCC - JICA - Khóa huấn luyện Giám đốc cấp cao": [
    "VJCC - JICA - Senior Executive Leadership Program",
    "VJCC - JICA - 高级企业管理者研修班"
  ],
  "VNPT Đồng Nai - Huấn luyện ứng dụng A.I trong Kinh doanh và Dịch vụ": [
    "VNPT Dong Nai - Applied A.I in Business & Services",
    "VNPT 同奈省 - A.I 商业与服务应用实战内训"
  ],
  "Doanh nghiệp Khánh Hòa - Chương trình Phát triển Kinh doanh bằng A.I thực chiến": [
    "Khanh Hoa Enterprises - Hands-on Business Growth with A.I",
    "庆和省企业 - A.I 赋能企业增长实战课程"
  ],
  "Doanh nghiệp Tây Ninh - Ứng dụng A.I xây dựng hệ thống Marketing và Bán hàng": [
    "Tay Ninh Enterprises - Building A.I Marketing & Sales Systems",
    "西宁省企业 - 用 A.I 构建营销与销售增长系统"
  ],
  "Vui lòng nhập họ và tên đầy đủ.": [
    "Please enter your full name.",
    "请输入您的完整姓名。"
  ],
  "Vui lòng nhập số điện thoại hợp lệ (9-12 chữ số).": [
    "Please enter a valid phone number (9-12 digits).",
    "请输入有效的联系电话（9-12位数字）。"
  ],
  "Địa chỉ email chưa đúng định dạng.": [
    "Invalid email address format.",
    "电子邮箱格式不正确。"
  ],
  "Vui lòng kiểm tra lại các trường đánh dấu đỏ bên dưới.": [
    "Please review the highlighted fields below.",
    "请检查下方标红的必填项。"
  ],
  "Đang kiểm tra trạng thái thanh toán với hệ thống...": [
    "Checking payment status with the server...",
    "正在向系统查询支付状态..."
  ],
  "Chưa ghi nhận giao dịch mới. Vui lòng thử lại sau 1-2 phút hoặc liên hệ Hotline 0913 898 286.": [
    "No new transfer detected yet. Please retry in 1-2 minutes or call Hotline 0913 898 286.",
    "暂未检测到新的入账记录。请 1-2 分钟后重试或致电热线 0913 898 286。"
  ],
  "Không thể kết nối máy chủ đối soát lúc này. Anh/Chị vui lòng gọi Hotline 0913 898 286 để xác nhận trực tiếp.": [
    "Unable to reach the verification server right now. Please call Hotline 0913 898 286 for immediate confirmation.",
    "暂时无法连接对账服务器，请直接致电热线 0913 898 286 进行人工确认。"
  ],
  "Hệ thống đang ở chế độ xem trước (chưa kết nối endpoint đối soát tự động). Sau khi chuyển khoản qua ACB 51982139, anh/chị vui lòng gửi ảnh biên lai qua Hotline/Zalo 0913 898 286 để xác nhận ngay.": [
    "Preview mode is active (auto-reconciliation endpoint not connected). After transferring to ACB 51982139, please send your receipt via Hotline/Zalo 0913 898 286 for instant confirmation.",
    "当前处于本地预览模式（未连接自动对账接口）。向 ACB 51982139 转账后，请将回单发送至热线/Zalo 0913 898 286 立即确认。"
  ],
  "ƯU ĐÃI ĐĂNG KÝ SỚM - GIỮ SUẤT ĐÀO TẠO": [
    "EARLY BIRD OFFER - RESERVE YOUR TRAINING SEAT",
    "早鸟报名优惠 - 立即锁定培训席位"
  ],
  "Đừng để đối thủ đi trước 1 năm về": [
    "Do not let competitors get 1 year ahead in",
    "别让竞争对手提前一年建成"
  ],
  "hệ thống A.I Marketing & Bán hàng": [
    "A.I Marketing & Sales Systems",
    "A.I 营销与销售实战系统"
  ],
  "Chỉ sau 04 buổi thực chiến, đội ngũ của anh/chị sở hữu trọn bộ quy trình tự động tạo khách hàng tiềm năng, chăm sóc và chốt đơn bằng A.I ngay trên dữ liệu doanh nghiệp.": [
    "In just 04 practical sessions, your team will own a complete workflow to generate leads, nurture prospects, and close deals with A.I directly on your real business data.",
    "仅需 04 节实战课，您的团队即可基于真实企业数据，掌握完整的 A.I 获客、客户培育与自动化成交系统。"
  ],
  "Tặng bộ Prompt & Template chuẩn": [
    "Includes proven Prompt & Template toolkit",
    "赠送标准化 Prompt 与实战模板库"
  ],
  "Xác nhận suất nhanh qua VietQR": [
    "Instant seat confirmation via VietQR",
    "通过 VietQR 快速确认报名席位"
  ],
  "Đăng ký giữ suất & nhận ưu đãi": [
    "Reserve Your Seat & Claim Offer",
    "立即锁定席位并领取优惠"
  ],
  "Gọi tư vấn: 0913 898 286": [
    "Call Consultation: 0913 898 286",
    "致电咨询: 0913 898 286"
  ],
  "100% thực hành trên dữ liệu doanh nghiệp": [
    "100% hands-on with real company data",
    "100% 基于企业真实业务数据实操"
  ],
  "Lớp huấn luyện thực chiến 04 buổi": [
    "04-Session Intensive Practical Workshop",
    "04 节高强度企业实战训练营"
  ],
  "04 Buổi - 12 Giờ": [
    "04 Sessions - 12 Hours",
    "04 节课 - 12 小时"
  ],
  "Bàn giao trọn bộ 12 tài sản số tại lớp": [
    "All 12 digital assets delivered in class",
    "课堂现场交付全套 12 项数字资产"
  ],
  "Trợ lý bán hàng A.I & CEO Dashboard": [
    "A.I Sales Assistant & CEO Dashboard",
    "A.I 销售助手与 CEO 经营看板"
  ],
  "12 Sản Phẩm": [
    "12 Deliverables",
    "12 项实战成果"
  ],
  "BÀN GIAO TRỌN BỘ 12 SẢN PHẨM NGAY TẠI LỚP": [
    "ALL 12 DELIVERABLES COMPLETED RIGHT IN CLASS",
    "课堂现场完整交付全套 12 项实战成果"
  ],
  "Mang về đầy đủ": [
    "Walk away with ready-to-run",
    "即学即用，完整带走"
  ],
  "Sale-kit, Landing Page, Trợ lý A.I & CEO Dashboard": [
    "Sale-kit, Landing Page, A.I Assistant & CEO Dashboard",
    "销售工具包、着陆页、A.I 助手与 CEO 看板"
  ],
  "dùng ngay": [
    "for immediate deployment",
    "立刻投入实战"
  ],
  "Không học lý thuyết suông. Đăng ký tham gia và chuyển khoản VietQR xác nhận suất học nhanh chóng để nhận trước bộ tài liệu chuẩn bị dữ liệu cho doanh nghiệp.": [
    "Zero empty theory. Register and confirm your seat quickly via VietQR transfer to receive the pre-course business data preparation kit right away.",
    "拒绝空洞理论。立即报名并通过 VietQR 转账快速确认席位，提前领取企业数据准备指南。"
  ],
  "12 bộ sản phẩm đóng gói sẵn": [
    "12 packaged ready-to-use assets",
    "12 套打包即用的业务成品"
  ],
  "Ứng dụng ngay vào chiến dịch thật": [
    "Deploy straight into live campaigns",
    "直接应用于真实营销活动"
  ],
  "Thanh toán VietQR ACB tự động": [
    "Automated ACB VietQR payment",
    "ACB 银行 VietQR 自动对账支付"
  ],
  "Đăng ký sở hữu 12 bộ sản phẩm": [
    "Register to Own All 12 Assets",
    "立即报名获取全套 12 项成果"
  ],
  "ĐÃ ĐƯỢC TIN CHỌN BỞI 5.000+ LÃNH ĐẠO & DOANH NGHIỆP": [
    "TRUSTED BY 5,000+ EXECUTIVES & ENTERPRISES",
    "深受 5,000+ 企业高管与机构信赖"
  ],
  "Đặt lịch huấn luyện riêng cho đội ngũ hoặc": [
    "Schedule private team training or",
    "预约企业专属内训或"
  ],
  "giữ chỗ khóa khai giảng gần nhất": [
    "book the next upcoming intake",
    "锁定最近一期开班名额"
  ],
  "Nhận đề cương tùy chỉnh theo đúng ngành nghề, báo giá ưu đãi theo quy mô học viên và mở mã VietQR xác nhận đăng ký trực tiếp cùng Nguyễn Đình Nam - AI Marketing.": [
    "Receive an industry-tailored syllabus, volume pricing for your team size, and open your official VietQR code directly with Nguyen Dinh Nam - AI Marketing.",
    "获取按行业定制的课程大纲、团队人数专属报价，并与 Nguyen Dinh Nam - AI Marketing 直接开启官方 VietQR 报名确认。"
  ],
  "In-house tại doanh nghiệp": [
    "In-house Corporate Training",
    "企业定制内训 (In-house)"
  ],
  "Trực tuyến (Online)": [
    "Live Online Training",
    "线上直播实战 (Online)"
  ],
  "Cá nhân / Nhóm quản lý": [
    "Individual / Management Group",
    "个人 / 管理团队报名"
  ],
  "Đăng ký ngay & mở mã VietQR": [
    "Register Now & Open VietQR",
    "立即报名并打开 VietQR"
  ],
  "Xem câu hỏi thường gặp": [
    "View Frequently Asked Questions",
    "查看常见问题解答"
  ],
  "BIDV - PVcomBank - VNPT - FPT - JICA": [
    "BIDV - PVcomBank - VNPT - FPT - JICA",
    "BIDV - PVcomBank - VNPT - FPT - JICA"
  ],
  "Huấn luyện trực tiếp cho đội ngũ doanh nghiệp": [
    "Direct on-site training for enterprise teams",
    "面向企业团队的现场实战培训"
  ]
};

  function norm(str) {
    return String(str || '').replace(/\s+/g, ' ').trim();
  }

  var currentLang = 'vi';
  var cachedTextNodes = [];
  var cachedAttrNodes = [];
  var origTitle = '';
  var initialized = false;

  function translateText(viStr, lang) {
    var target = lang || currentLang;
    var key = norm(viStr);
    if (!key || target === 'vi') return viStr;
    var entry = DICT[key];
    if (!entry) return viStr;
    if (target === 'en') return entry[0];
    if (target === 'zh') return entry[1];
    return viStr;
  }

  function formatDynamic(kind, data) {
    if (kind === 'qr_preview') {
      if (currentLang === 'en') return 'Received registration for ' + data.name + ' (Preview mode). For instant advice, call Hotline 0913 898 286 or scan VietQR below after confirming your schedule.';
      if (currentLang === 'zh') return '已收到 ' + data.name + ' 的预约信息（预览模式）。如需立即咨询，请致电热线 0913 898 286，或确认档期后扫描下方 VietQR。';
      return 'Đã tiếp nhận thông tin của ' + data.name + ' (Chế độ xem trước). Để nhận tư vấn ngay, vui lòng gọi Hotline 0913 898 286 hoặc quét mã VietQR bên dưới khi đã xác nhận lịch học.';
    }
    if (kind === 'qr_ok') {
      if (currentLang === 'en') return 'Registration successful for ' + data.name + '. The New Plus Media team has received your inquiry and will reach out shortly.';
      if (currentLang === 'zh') return data.name + ' 已预约成功！New Plus Media 顾问团队已收到您的信息，将尽快与您联系。';
      return 'Đăng ký thành công cho ' + data.name + '. Đội ngũ New Plus Media đã nhận thông tin và sẽ liên hệ sớm nhất.';
    }
    if (kind === 'qr_fallback') {
      if (currentLang === 'en') return 'Your details are ready, ' + data.name + '. If the connection was briefly interrupted, please call Hotline 0913 898 286 for immediate support.';
      if (currentLang === 'zh') return data.name + '，您的预约信息已准备就绪。如网络短暂波动，请直接致电热线 0913 898 286 获取即时支持。';
      return 'Thông tin đã sẵn sàng cho ' + data.name + '. Nếu kết nối tạm gián đoạn, anh/chị có thể gọi trực tiếp Hotline 0913 898 286 để được hỗ trợ ngay.';
    }
    if (kind === 'pay_success') {
      if (currentLang === 'en') return 'Payment confirmed successfully' + data.amt + '! New Plus Media will send your schedule confirmation via Email/Zalo.';
      if (currentLang === 'zh') return '支付确认成功' + data.amt + '！New Plus Media 将通过邮件/Zalo 向您发送课程档期确认函。';
      return 'Đã xác nhận thanh toán thành công' + data.amt + '! New Plus Media sẽ gửi xác nhận lịch học qua Email/Zalo.';
    }
    return '';
  }

  function collectDomNodes() {
    if (initialized) return;
    initialized = true;
    origTitle = document.title;

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || p.closest('svg') || p.closest('[data-no-i18n]')) {
          return NodeFilter.FILTER_REJECT;
        }
        var k = norm(node.nodeValue);
        if (!k || !DICT[k]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var n;
    while ((n = walker.nextNode())) {
      var raw = n.nodeValue;
      var lead = /^\s+/.test(raw) ? ' ' : '';
      var trail = /\s+$/.test(raw) ? ' ' : '';
      cachedTextNodes.push({
        node: n,
        origRaw: raw,
        key: norm(raw),
        lead: lead,
        trail: trail
      });
    }

    var attrs = ['placeholder', 'data-org', 'data-title', 'data-desc'];
    document.querySelectorAll('[placeholder], [data-org], [data-title], [data-desc]').forEach(function (el) {
      if (el.closest('[data-no-i18n]')) return;
      attrs.forEach(function (attr) {
        if (!el.hasAttribute(attr)) return;
        var rawVal = el.getAttribute(attr);
        var key = norm(rawVal);
        if (key && DICT[key]) {
          cachedAttrNodes.push({ el: el, attr: attr, origRaw: rawVal, key: key });
        }
      });
    });
  }

  function updateSwitcherUI(lang) {
    document.querySelectorAll('[data-lang-pick]').forEach(function (btn) {
      var isAct = btn.getAttribute('data-lang-pick') === lang;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    var mobileLabel = document.getElementById('lang-mobile-current');
    if (mobileLabel) {
      mobileLabel.textContent = lang === 'en' ? 'EN' : (lang === 'zh' ? '中文' : 'VI');
    }
  }

  function applyLang(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1) lang = 'vi';
    collectDomNodes();
    currentLang = lang;

    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : lang);
    document.documentElement.setAttribute('data-lang', lang);

    if (origTitle) {
      document.title = lang === 'vi' ? origTitle : translateText(origTitle, lang);
    }

    for (var i = 0; i < cachedTextNodes.length; i++) {
      var item = cachedTextNodes[i];
      if (!item.node.parentElement) continue;
      if (lang === 'vi') {
        item.node.nodeValue = item.origRaw;
      } else {
        item.node.nodeValue = item.lead + translateText(item.key, lang) + item.trail;
      }
    }

    for (var j = 0; j < cachedAttrNodes.length; j++) {
      var a = cachedAttrNodes[j];
      a.el.setAttribute(a.attr, lang === 'vi' ? a.origRaw : translateText(a.key, lang));
    }

    /* Refresh eyebrow hover scramble baseline so hover always restores active language */
    document.querySelectorAll('.section-header .eyebrow').forEach(function (eb) {
      eb.setAttribute('data-original-text', norm(eb.textContent));
    });

    updateSwitcherUI(lang);

    if (persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }

    try {
      global.dispatchEvent(new CustomEvent('npm:langchange', { detail: { lang: lang } }));
    } catch (e) {}
  }

  function detectInitialLang() {
    try {
      var qs = new URLSearchParams(global.location.search || '');
      var qLang = (qs.get('lang') || '').toLowerCase();
      if (SUPPORTED.indexOf(qLang) !== -1) return qLang;
    } catch (e) {}
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return 'vi';
  }

  global.npmT = function (viStr) {
    return translateText(viStr, currentLang);
  };

  global.npmFmt = function (kind, data) {
    return formatDynamic(kind, data || {});
  };

  global.NPM_I18N = {
    getLang: function () { return currentLang; },
    setLang: function (lang) { applyLang(lang, true); },
    t: global.npmT,
    fmt: global.npmFmt,
    init: function () {
      var initial = detectInitialLang();
      applyLang(initial, false);

      document.querySelectorAll('[data-lang-pick]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var picked = btn.getAttribute('data-lang-pick');
          applyLang(picked, true);
          var menu = document.getElementById('lang-mobile-menu');
          var trig = document.getElementById('lang-mobile-trigger');
          if (menu) menu.classList.remove('is-open');
          if (trig) trig.setAttribute('aria-expanded', 'false');
        });
      });

      var mTrig = document.getElementById('lang-mobile-trigger');
      var mMenu = document.getElementById('lang-mobile-menu');
      if (mTrig && mMenu) {
        mTrig.addEventListener('click', function (e) {
          e.stopPropagation();
          var open = mMenu.classList.toggle('is-open');
          mTrig.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        document.addEventListener('click', function (e) {
          if (!mMenu.contains(e.target) && !mTrig.contains(e.target)) {
            mMenu.classList.remove('is-open');
            mTrig.setAttribute('aria-expanded', 'false');
          }
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && mMenu.classList.contains('is-open')) {
            mMenu.classList.remove('is-open');
            mTrig.setAttribute('aria-expanded', 'false');
          }
        });
      }
    }
  };
})(window);
