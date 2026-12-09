# Facts from "My Past Experiences & Activities" (my-experience.pdf)

Source: `/workspace/portfolio-src/my-experience.pdf` (13 pages, Canva). Page renders: `pages/page-01.png` to `page-13.png` (80 dpi), `hi/p-01.png` to `hi/p-13.png` (160 dpi). Extracted screenshots at native resolution: `screens/clean/`.

**Outdated deck:** page 2 says "Mobile Developer at Hugeman Consultant **(Current)**". He has been at CP Match since Jan 2026, and CP Match is not in the deck. Page 2 lists only the Hugeman projects. Pages 10–12 (VM KKU, TASANA, Virtual Run KKU) have no company or employer label.

Rules used: everything below comes from the PDF text or images. Category names are copied as written on the slide. Logos are named only when confident; unsure ones are marked "unidentified logo (looks like X?)".

---

## Page 1: Cover
- Text: "Work Experiences" and "Chakphet Phachanawan", plus page number "01".
- Image: decorative 3D illustration of a phone surrounded by app tiles.
- Purple left sidebar with decorative nav icons (hamburger, home, list, target, lightbulb). The same sidebar is on pages 1–12.
- No project content.

## Page 2: Employer + project index
- Company logo: "HUGE MAN."
- Heading: "Mobile Developer at Hugeman Consultant (Current)". Outdated, see top.
- Project list:
  - LightRemit – Financial mobile app
  - STA Friends – Smart rubber trading mobile app
  - STA Back office – Responsive admin web app
  - Skyller Platforms – Oil & Gas asset inspection web app

---

## LightRemit (pages 3–4)

**One-line description (as shown):** "a Cross-border money transfer mobile app" (pages 3 and 4). Page 2 calls it "Financial mobile app".

**Stack by category (page 3):**
| Category | Shown |
|---|---|
| Language & Framework | Dart, Flutter |
| CI/CD | GitHub Actions (labeled), Fastlane |
| Design | Figma |
| AI | Grey 3D cube logo = Cursor (no text label; the cube is the Cursor logo), plus the MCP logo labeled "Model Context Protocol" |
| State management | bloc (labeled) |
| Architecture | Clean Architecture (labeled target icon) |
| Management Tools | Jira, GitHub |
| Deployment & Test | App Store Connect (labeled "Connect"), TestFlight, Google Play, Firebase flame with a grey circular badge. **Unidentified logo (looks like Firebase App Distribution?)**: the badge shows a white tilted square/device with motion lines and a dot. The same badged logo is on page 5. |

**Scope of work (page 4):**
- Owned the project end-to-end
- Deploy app to each flavors (dev, staging, prod)
- Implement new features & bug fixes
- Resolve pentesting issues
- Worked closely with backend, QA, PO, designer, and external partners
- Use AI & MCP to accelerate development & reduce redundant tasks

**Implement features (page 4):**
- E-KYC
- E-Wallet
- Wallet to wallet transfer
- Dynamic/Static QR Code (TAG31)
- Biometric login
- Multi-language

**Screenshots (page 3):** 3 phone screens on purple backgrounds, 368×798 each (includes the purple backdrop):
1. Home, dark theme: LightRemit header, "Hello Michael!", "Let's update your account now", card "Available Balance 4,000.00 ฿" / "Total Balance 4000 THB", buttons TOP-UP / WITHDRAW, "Check our rate" (You send THB, Estimate Rate 1 THB = 0.1974 CNY, Recipient gets INR). Bottom nav: Home, Receiver, center send button, History, Settings.
2. "Confirm Transaction" (dark): Send to (Full name, Account No., Bank), Receive Amount 2,495.00 INR, Payment Details (Send Amount 1,000.00 THB, Exchange Rate 1 THB = 2.4953 INR, Transfer fee 100.00 THB, VAT 7.00 THB, Total to pay 1,107.00 THB), and a footer line "Authorized Money Transfer Agent License no. …" issued by Bank of Thailand and The Ministry of Finance.
3. "Thank you!" (dark): "Please deposit the amount using QR Code or in account details given below", QR code, "Your QR Code is valid for 3 hours", Valid date, Bank Name "ABC Bank", Account No, buttons "Save QR" and "Back to Home".

Page 4 has only decorative feature icons (KYC card, wallet, transfer, biometric shield), not app screens.

---

## STA Friends & Back office (pages 5–7)

**One-line description (as shown):** "a Smart rubber trading mobile and web app with single code base. Responsive admin web app." (page 5). Page 2: "STA Friends - Smart rubber trading mobile app", "STA Back office - Responsive admin web app".

**Stack by category (page 5):**
| Category | Shown |
|---|---|
| Language & Framework | Dart, Flutter |
| Monitor | Grafana (labeled), Sentry (labeled), Google Analytics logo (orange bar chart) labeled "Analytics" |
| Secret manager | AWS Secrets Manager (labeled) |
| AI | Cursor grey cube (no text label) + MCP logo labeled "Model Context Protocol" |
| State management | GetX (labeled) |
| Architecture | Clean Architecture (labeled target icon) |
| Notification | Firebase Cloud Messaging (labeled) |
| Security | sonarqube (labeled) |
| Management Tools | Jira, GitHub |
| CI/CD | Jenkins (butler mascot), Bitrise (purple robot-face logo), Fastlane |
| Deployment & Test | App Store Connect (labeled "Connect"), Google Play, Firebase flame with grey circular badge. **Unidentified logo (looks like Firebase App Distribution?)**, same as page 3 |
| Design | Figma |

**Scope of work (page 6):**
- 🔧 Development
  - Developed new features and resolved production bugs
  - Write test (unit, widget, integration)
  - Leveraged AI & MCP tools to optimize development velocity
- 🚀 DevOps & Process
  - Managed fully automated CI/CD pipelines and deployment workflows
  - Managed Git branching strategy and release management
  - Participated in Scrum ceremonies in an Agile environment
- 👥 Leadership
  - Led code reviews and mentored junior developers/interns
  - Planned sprint tasks, story points, and DoD assignments
- 🌐 Collaboration
  - Collaborated with cross-functional teams (Thai/English)
  - Served as frontend technical lead and primary point of contact

**Implement features (page 7):**
- Core Business
  - Trading: Rubber trading platform
  - Delivery: Delivery tracking & QR codes
  - Rewards: Coin system & redemption
  - Campaigns: Marketing campaigns
  - Content: Articles & content
- User Experience
  - Login: OTP and Social Login
  - Profile: User profile management
  - Security: Biometric auth and PIN
  - Chat: Real-time messaging
  - Notifications: Push notifications
- Technical Capabilities
  - Maps: Google Maps & Polygons
  - Weather: Weather forecasts & locations
  - Documents: PDF viewer
  - Scan: Barcode/QR scanning
  - i18n: Multi-language support

**Screenshots (page 5):**
- 5 vertical purple promo graphics for the STA Friends mobile app (Thai marketing text, phone mockups), 184×399 each. Low resolution.
- 1 wide browser mockup: back-office login page "WELCOME! / SRI TRANG FRIENDS / BACK OFFICE" with a Login button, 932×589. High quality.
- 1 wide browser mockup: back-office dashboard "Monthly performance tracking by zone", 932×589. High quality. Sidebar visible in the screenshot: Dashboard & Report, Global Price Dashboard, QOP Management, Rubber Purchasing, Stakeholder Management, Lead Management, Point Management, Campaign & Promotion management, Content management, Chat center, Common Data Setting, Purchasing Setting, Notification (plus Thailand and more below).

Pages 6 and 7 have only decorative illustrations and generic feature icons, no app screens.

---

## Skyller Platforms (pages 8–9)

**One-line description (as shown):** "Oil & Gas asset inspection web app" (pages 8 and 9; also page 2).

**Stack by category (page 8):**
| Category | Shown |
|---|---|
| Language & Framework | TypeScript, Next.js (black circle with white "N") |
| State management | Jotai (labeled) |
| Styling | Emotion (labeled) |
| Management Tools | Jira, GitLab (fox logo) |
| Design | Figma |

**Scope of work (page 9):**
- Implement new features & bug fixes
- Planning task, time estimation and DoD
- Worked closely with backend, QA, PO, designer

**Implement features (page 9):**
- Anomaly management
- Report

**Screenshots:**
- Page 8, left: an inspection-image viewer, 395×257. Low resolution. Left strip shows a grey 3D model of industrial equipment with tags (P002, P003, P004). The main view is a flame/fire image with colored bounding boxes labeled F005/0X plus defect types (Crack). A thumbnail strip runs along the bottom.
- Page 8, middle: laptop mockup, 395×257. Low resolution. Left panel is an asset tree (Asset > Plant > Piping > Sub piping > "Pipe … 003" selected, Rack no.2/3/4) with a left nav (Project information, Upload & Analyze, Visualization, Report, Anomaly, NDT). Right side is a "File type: All" grid of inspection photos with checkboxes.
- Page 8, right: dark "Anomaly Group" screen with inspection-image thumbnails, 593×386.
- Page 9: large dark "Anomaly Group" screen, 593×386, **identical file to page 8 right**. It shows filters (Finding Type, Severity Level, Risk Level, Part & Material), "Add Action Plan", a finding (Crack, High risk), "Approver Recommendation", "Maintenance Due Date", "Inspector Recommendation", and "Anomaly images, 50 images" thumbnails.

---

## VM KKU (page 10)

**One-line description (as shown):** "managing pets, tracking vaccines, booking vet appointments, and real-time vet chat." No company or role label on the page.

**Stack by category (page 10):**
| Category | Shown |
|---|---|
| Language & Framework | Dart, Flutter |
| Dev Methodology | Agile / Scrum (labeled) |
| State management | Provider (labeled, Dart logo) |
| Architecture | "MVC" (text label under a small Flutter logo) |
| Management Tools | Trello, GitHub |
| Design | Figma |
| Deployment | App Store Connect (labeled "Connect"), Google Play |

**Scope of work:** not shown.
**Implement features:** not listed as a section. The description names pets, vaccines, vet appointments and real-time vet chat.

**Screenshots (page 10):** 3 phone mockups, left to right. Each source image is 575×1012 including the device frame:
1. Login: "ยินดีต้อนรับ" / "กรุณาเข้าสู่ระบบ", buttons "เข้าสู่ระบบด้วย Facebook" / "Google" / "Line".
2. Survey question, progress "6/10": "สัตว์เลี้ยงของคุณอาบน้ำบ่อยแค่ไหน" (how often do you bathe your pet), with choices "3–4 ครั้ง/สัปดาห์", "1–2 ครั้ง/สัปดาห์", "1–2 ครั้ง/เดือน", "นาน ๆ ครั้ง", and buttons "ก่อนหน้านี้" (previous) / "ข้าม" (skip).
3. Pet list "สมุดสัตว์เลี้ยง" / "สัตว์เลี้ยงของฉัน" (my pets): pet cards with species (cat, dog), sex, age, weight and fur color. Bottom nav: จัดการนัด (appointments), ข่าวสาร (news), สมุดสัตว์เลี้ยง (pet book), แชท (chat), เมนู (menu).

---

## Page 11 project = **TASANA**

**Identification:** the title is the TASANA logo, a purple video-camera-in-speech-bubble icon plus the "TASANA" wordmark. The text layer has no title. There is no one-line description, no company and no role on the page.

**Stack by category (page 11):**
| Category (as written) | Shown |
|---|---|
| Language | Angular (red shield "A") |
| Design tool | Figma |
| Project Manager | GitHub, Trello |
| Dev Methodology | Agile / Scrum (labeled) |

**Scope of work:** not shown.
**Implement features:** not shown.

**Screenshot (page 11):** 1 wide web-app screenshot, 1536×743, high quality. It shows a video player of a Thai news broadcast (Thai PBS) with a subtitle overlay and a timeline, next to a right-hand panel "ค้นหาคำในวิดีโอ" (search words in video). The panel lists rows of start/end timestamps (e.g. 00:00:36.480) beside editable Thai subtitle text boxes, with a green "บันทึก" (Save) button below. Top right has "สร้าง Subtitle" (Create Subtitle) and "Admin".

---

## Virtual Run KKU (page 12)

**One-line description (as shown):** "Virtual Run KKU - Mobile application". No company or role label.

**Stack by category (page 12):**
| Category (as written) | Shown |
|---|---|
| Language & Framework | Dart, Flutter |
| Design tool | Figma |
| Database | Firebase (flame logo, no badge) |
| Management Tools | GitHub, Trello |

**Scope of work:** not shown.
**Implement features:** not shown.

**Screenshots (page 12):** 4 phone mockups. The device frames are 575×1012, and the screen content inside is 390×844:
1. Splash: runner illustration, "KKU Virtual Run", sign-in with Facebook / Google / "สำหรับผู้ดูแลระบบ" (admin).
2. Home/profile "หน้าหลัก": user stats 30.4 km, 3 activities, 3:26:07, news/event cards.
3. Route map "ประวัติการวิ่ง" (run history): a mapped route for an SBPT Virtual Run event with details.
4. Activities "กิจกรรมการวิ่ง" (running activities): event list cards and a detail panel.

---

## Page 13: Closing
- "Thank You" in white script on a purple background. No other content.

---

## Logo confidence notes
- **Cursor (grey cube):** no text label. Identified from the logo shape (isometric grey cube). The scope text on pages 4 and 6 says "AI & MCP", which fits.
- **Firebase with grey badge (pages 3 and 5, Deployment & Test):** unidentified logo (looks like Firebase App Distribution?). Zoomed at 400 dpi: a white tilted square/device outline with motion lines and a dot, on a grey circle.
- **Analytics (page 5, Monitor):** the orange bar-chart logo with the label "Analytics" is the Google Analytics logo. Recorded as "Analytics" as labeled.
- **Bitrise (page 5, CI/CD):** purple rounded-square robot face, no label. Confident.
- **Jenkins (page 5, CI/CD):** butler mascot, no label. Confident.
- **Next.js (page 8):** black circle with white "N". Confident.
- **GitLab (page 8):** fox logo. Confident.
- **Trello (pages 10–12):** blue rounded square with two white bars. Confident.
- An orange dash next to App Store Connect appears only in the extracted image (p03-021) and not in the page render, so it is an extraction artifact and ignored.

## Pages with usable app screenshots
| Page | Project | Screenshots | Native size | Usability |
|---|---|---|---|---|
| 3 | LightRemit | 3 phones (home, confirm transaction, thank-you + QR), on purple backdrop | 368×798 | OK, modest; dark UI |
| 5 | STA Friends | 5 purple promo graphics (Thai marketing) | 184×399 | Low-res, promo style |
| 5 | STA Back office | Back-office login "WELCOME!" + dashboard "Monthly performance tracking by zone" | 932×589 ×2 | Good |
| 8 | Skyller | Inspection viewer (flame image), laptop mockup with photo grid, dark Anomaly Group | 395×257, 395×257, 593×386 | Low to medium |
| 9 | Skyller | Dark Anomaly Group (same image as page 8 right) | 593×386 | Medium |
| 10 | VM KKU | 3 phones (login, survey question, pet list) | 575×1012 | Good |
| 11 | TASANA | 1 wide web screenshot (video + subtitle list) | 1536×743 | Good, best resolution |
| 12 | Virtual Run KKU | 4 phones (splash, profile/stats, route history, activities) | frame 575×1012; screen 390×844 | Good |

Not app screenshots: page 1 (cover 3D phone illustration), page 4 (decorative feature icons), page 6 (decorative illustration), page 7 (generic feature icons), page 13 (Thank You).

---

# Appendix: live Canva deck pages 13–17 (added 9 Dec 2026)

Source: live Canva design DAFKoFHBsQI, exported read-only as PDF (pro) to `canva/deck-pro.pdf` (**18 pages**), plus page renders `canva/pages/canva-13.png` to `canva-18.png` (2400×1350). The earlier `my-experience.pdf` had 13 pages. Pages 1–12 are the same content. In the live deck, pages 13–17 are new, and the "Thank You" closing moved to **page 18** (the "Page 13: Closing" section above refers to the old 13-page PDF).

The slide numbers printed on the slides are offset: live page 13 shows "06", page 14 "07", page 15 "08", page 16 "09", page 17 "10".

**Nothing on pages 13–17 shows a company, employer, role, date or project description.** Only the title, stack category labels with logos, and screenshots are shown. None of these 4 projects is in the page 2 project index.

## Bioquest (live page 13)

**One-line description (as shown):** "Bioquest - Mobile application". No company or role label.

**Stack by category (page 13):**
| Category (as written) | Shown |
|---|---|
| Language & IDE | Java (labeled cup logo), Android Studio (green circle logo, no text label; confident) |
| Design tool | Adobe Photoshop ("Ps") |
| Database | Firebase (yellow/orange flame, no text label; confident) |
| Project Manager | GitHub, Trello |

**Scope of work:** not shown.
**Implement features:** not shown.

**Screenshots (page 13):** 4 portrait pixel-art game screens, about 395–397 × 720–723 each, overlapping left to right on the slide:
1. Title screen: "BioQuest", pixel-art rainbow cell/question-mark icon, orange "START" button.
2. "Select Mode" with a grey banner "Ch.1 Cell"; buttons "SAFE" (blue) and "CHALLENGE" (orange).
3. "SAFE MODE": pink question card "What is the first stage of mitosis?", an "ANSWER" label, answer text "INTERPHASE" (looks like a typed answer), "OK" button.
4. "CHALLENGE MODE": question "Which of the following is the 'powerhouse' of the cell that breaks down food into energy that the cell needs?", white dialog "Try again :(", "OK" button. The right part of this screen is hidden behind screens 2–3 on the slide, but the extracted image is the full screen.

A small circular logo is partly visible at the right edge of screens 2–4 (mostly hidden by the overlapping screens; unidentified).
Overall: a biology quiz game (cell chapter) with Safe and Challenge modes.

## Smart Farm (live page 14)

**One-line description (as shown):** "Smart Farm - Web application". No company or role label. The screenshot header says "KKU SMART FARM".

**Stack by category (page 14):**
| Category (as written) | Shown |
|---|---|
| Language | Angular (red shield "A") |
| Design tool | Figma |
| Project Manager | GitHub, Trello |

**Scope of work:** not shown.
**Implement features:** not shown.

**Screenshot (page 14):** 1 dashboard, 936×454, somewhat soft/blurry.
- Left sidebar (dark red): KKU logo + "KKU SMART FARM", "หน้าหลัก" (Home, highlighted), "ออกจากระบบ" (Log out).
- Top row of 4 buttons: "เพิ่มตั้งค่าเวลา เปิด/ปิด รีเลย์" (add relay on/off time setting), "เพิ่มตั้งค่าอุณหภูมิ" (add temperature setting), "จัดการการตั้งค่าอุปกรณ์" (manage device settings), "ตั้งค่าระบบ" (system settings).
- Line chart over days "Jan 2" to "Jan 7" with 3 lines. The legend is too small/blurry to read reliably.
- Sensor cards: "26 °C อุณหภูมิ" (temperature), "87 % ความชื้น" (humidity), "63 % ความชื้นดิน" (soil moisture).
- Relay cards: "รีเลย์ 1" to "รีเลย์ 4" (Relay 1–4), each "OFF", with a light-bulb icon.

## OKR System (live page 15)

**One-line description (as shown):** "OKR System - Web application". No company or role label. The screenshot header reads "ชื่อระบบของเรา และคำบรรยายของระบบเรา" (placeholder text: "our system name and our system description"). The sidebar logo is the Khon Kaen University seal ("มหาวิทยาลัยขอนแก่น").

**Stack by category (page 15):**
| Category (as written) | Shown |
|---|---|
| Language | PHP (labeled oval logo) |
| Design tools | Figma, Adobe XD ("Xd") |
| Project Manager | GitHub, Trello |

**Scope of work:** not shown.
**Implement features:** not shown.

**Screenshots (page 15):** 2 wide web screens, side by side.
1. Left (asset `okr-system-p15-img216`, 1588×1284): indicator-selection self-assessment. Sidebar: คณะวิศวกรรมศาสตร์ มหาวิทยาลัยขอนแก่น, หน้าหลัก (home), ข้อมูลส่วนตัว (personal info), เลือกหัวข้อตัวชี้วัด OKR (choose OKR indicator topic), ประวัติคำร้อง OKR (OKR request history), แสดงผลลัพธ์ (show results). Content "รายการเลือกตัวชี้วัด" (indicator selection list): numbered items 1–7 with Thai indicator text, red notes marked "**", a "เลือก" (select) radio column (item 1 selected, green), and a "เป้าหมายที่กำหนด [ ] คน" (set target) field.
2. Right (asset `okr-system-p15-img215`, 1590×1130): staff/personnel status management. Sidebar: คณะวิศวกรรมศาสตร์ มหาวิทยาลัยขอนแก่น (Faculty of Engineering, Khon Kaen University), ข้อมูลทั่วไป (general info), หัวข้อตัวชี้วัด (indicator topics), สถานะคำร้องขอ OKR (OKR request status), คำร้องขอเปลี่ยน OKR (OKR change requests), การวิเคราะห์ (analysis), settings. Top tabs: เวลาในการเลือก OKI, เปลี่ยนหัวข้อ OKI, การแจ้งเตือน, **จัดการสถานะของบุคลากร** (manage personnel status, active), รูปแบบเอกสาร OKI, ประวัติการแก้ไข. Summary cards: สายผู้สอน 145 คน (teaching staff 145), สายสนับสนุน 159 คน (support staff 159), สายคณะบดี 1 คน (dean's office 1). Filters: ชื่อ-นามสกุล (name), ตำแหน่ง (position), สังกัด/สาขาวิชา (department). Button "เพิ่มรายชื่อบุคลากร" (add personnel). Table "รายการแสดงรายชื่อผู้สอน" (teacher list) with columns No., ข้อมูลบุคลากร, ตำแหน่ง, สังกัด/สาขาวิชา, แก้ไข (edit), ลบ (delete); rows 1–5 empty.

Note: the tabs/cards mix the spellings "OKI" and "OKR" on the slide.

## Dalyble (live page 16)

**One-line description (as shown):** "Dalyble - Web application". No company or role label. The landing screenshot headline reads "ให้เราช่วยคุณดูแลลูกคุณ" ("Let us help you take care of your child / your children").

**Stack by category (page 16):**
| Category (as written) | Shown |
|---|---|
| Languages | HTML5, JavaScript (JS shield), CSS3 |
| Design tools | Figma, Adobe XD ("Xd") |
| Project Manager | GitHub, Trello |

**Scope of work:** not shown.
**Implement features:** not shown.

**Screenshots (page 16):** 4 web screens, about 1546–1549 × 867–869 each.
1. Landing page: blue header with book logo + "Dalyble", "Sign in" button; headline "ให้เราช่วยคุณดูแลลูกคุณ"; small subtext " ' เจ็บป่วยเลือกไม่ได้ ' แต่คุณเลือกจะจัดตาราง เพื่อดูแลลูกคุณอย่างมีประสิทธิภาพได้ " (illness can't be chosen, but you can choose to plan a schedule to care for your child effectively); "GET STARTED" button; clock illustration at the bottom.
2. "Check Status": left list "Subject/Activity" with "Add" button and a "Math" entry (9:00 AM – 10:30 AM Monday, Tuesday, Wednesday; 11:00 AM – 12:30 PM Saturday). Right detail panel "Math": days/times, room "EN4104", teacher "Peter", "5000 Baht", progress bar "0/65 hr.", + / toggle / − controls, inputs "1 hr. 30 min.", "Confirm" button. Left dark icon nav; user avatar bottom-left with a Thai name ("คุณสมหญิง").
3. "History": "Recently" with an "All" dropdown. Table Date / Hour / Course: 19/04/20 +01:30 Math, 18/04/20 −00:30 Science, 16/04/20 +02:00 Swimming, 16/04/20 −01:30 Drawing, 14/04/20 +01:30 Math, 13/04/20 +01:30 Science, 12/04/20 +01:30 Science.
4. "Statistics": 4 cards with coin icons: อาจารย์สมศักดิ์ 2,100, อาจารย์สมหมาย 1,000, อาจารย์สมหมายปอง 20,290, อาจารย์สม 4,500. Bottom bar "Total : 27,890 Baht".

## Activities (live page 17)

Title "Activities" with a yellow circle "2" (section number). Five items, as written:
- **LINE Developers University Workshop 2022**
  - Learn how to build LINE Chatbot using Dialogflow.
  - Build LIFF app without caching.
- **KBTG Roadshow 2020**
  - Attend seminar.
- **Growth Hacking & UX/UI Design Workshop**
  - Learn how to design UX/UI of website and mobile platform.
- **Test Development and Test-Driven Development (TDD)**
  - Learn how to test applications fast & effectively.
- **Teacher Assistant**
  - Assist teacher in Fundamental Computer Programming course.

## Live page 18: Closing
- "Thank You" in white script on purple. Same as old PDF page 13.

## Logo confidence notes (pages 13–17)
- Android Studio (page 13): green circle with the white/grey compass-like "A" mark. No label. Confident.
- Firebase (page 13, Database): yellow/orange flame. No label. Confident.
- Adobe XD (pages 15, 16): dark magenta square with pink "Xd". Confident.
- PHP, Angular, Java, HTML5/JS/CSS3, Photoshop, Figma, GitHub, Trello: standard logos, confident.

## Roles (confirmed by นาย, 9 Dec 2026)
- VM KKU: freelance, team, mobile dev + frontend.
- TASANA: internship (AI9), team, fullstack.
- Virtual Run KKU, Bioquest, Smart Farm, OKR System, Dalyble: university projects, team of 1-2, did everything (design + dev).

## CP Match (from memory, นาย pointed to it 9 Dec 2026)
- Mobile Developer, contract, Jan 2026 - Dec 2026.
- Offline-first Flutter POS app (staff + admin), SQL/local storage, hardware: receipt printers, barcode scanners.
- Internal name WePOS, work tracked on Azure boards. Not confirmed yet whether the name/screens can go public.
- NDA confirmed 9 Dec 2026: do NOT name WePOS, no screens. Generic description only.

---

# Appendix: owner-verified facts (9 Dec 2026, for PR 2)

- Hugeman Consultant period: Sep 2022 – Jan 2026.
- LinkedIn: https://www.linkedin.com/in/chakphet-phachanawan
- GitHub: https://github.com/thisisteem
- Education: Khon Kaen University, B.Eng. Computer Engineering, second-class honors, GPA 3.44.
- Location line for the site: "Open to roles in Bangkok or remote".
- Availability: from 1 January 2027.
- STA Friends store links: Google Play https://play.google.com/store/apps/details?id=com.sta.stamobileapp ; App Store https://apps.apple.com/co/app/sta-friends/id1455817578
- STA Friends client: Sri Trang Agro-Industry PCL.
- STA Friends role: joined at the first feature (login), built most of the app, became Flutter frontend lead and decision-maker in the later phase (sprint planning, code review, mentoring juniors).
- Skyller Platforms role: Frontend developer (Next.js) — built frontend modules. Not "Mobile Developer".
- VM KKU: handled App Store and Google Play publishing himself.
- Has shipped to App Store and Google Play including code signing, TestFlight, Firebase App Distribution.
- Per-project dates are unknown: hide empty periods in the UI. Do not invent dates.

