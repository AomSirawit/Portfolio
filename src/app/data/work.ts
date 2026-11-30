import type { L } from "../../i18n/config";

export type Work = {
  slug: string;
  image: string; // base path without extension, see /public/work
  kind: L;
  title: L;
  stack: string[];
  role: L;
  summary: L;
  built: L<string[]>;
  alt: L;
  featured?: boolean;
};

const WEB_APP: L = { en: "Web application", th: "เว็บแอปพลิเคชัน" };
const WEB_API: L = { en: "Web API", th: "Web API" };
const MAIN_DEV: L = { en: "Main developer", th: "นักพัฒนาหลัก" };
const DEV: L = { en: "Developer", th: "นักพัฒนา" };

export const works: Work[] = [
  {
    slug: "ecommerce-erp",
    image: "/work/01-ecommerce-erp",
    kind: WEB_APP,
    title: {
      en: "E-commerce platform with ERP integration",
      th: "แพลตฟอร์มอีคอมเมิร์ซเชื่อมต่อ ERP",
    },
    stack: ["Laravel 12", "MySQL", "jQuery", "2C2P"],
    role: MAIN_DEV,
    summary: {
      en: "An online store for a client whose stock, customer credit and orders are managed in their ERP. Orders placed on the website go straight into the ERP, and stock levels and credit limits come back from it, for both B2B and B2C customers.",
      th: "ร้านค้าออนไลน์สำหรับลูกค้าที่จัดการสต็อก วงเงินเครดิต และคำสั่งซื้อไว้ใน ERP คำสั่งซื้อจากหน้าเว็บจะเข้า ERP โดยตรง ส่วนสต็อกและวงเงินเครดิตก็ดึงกลับมาจาก ERP รองรับทั้งลูกค้า B2B และ B2C",
    },
    built: {
      en: [
        "Checkout, quotations, coupons, flash sales and reward points",
        "Sync of stock, credit and orders with the client's ERP",
        "Online payment through the 2C2P gateway",
      ],
      th: [
        "ระบบชำระเงิน ใบเสนอราคา คูปอง แฟลชเซล และแต้มสะสม",
        "ซิงก์สต็อก วงเงินเครดิต และคำสั่งซื้อกับ ERP ของลูกค้า",
        "ชำระเงินออนไลน์ผ่าน 2C2P",
      ],
    },
    alt: {
      en: "Mockup of the store's admin on a laptop and phone, showing today's online orders and their ERP sync status",
      th: "ภาพจำลองหลังบ้านร้านค้าบนแล็ปท็อปและมือถือ แสดงคำสั่งซื้อออนไลน์วันนี้และสถานะการซิงก์กับ ERP",
    },
    featured: true,
  },
  {
    slug: "eudr-traceability",
    image: "/work/02-eudr-traceability",
    kind: WEB_APP,
    title: {
      en: "EUDR rubber latex traceability system",
      th: "ระบบตรวจสอบย้อนกลับน้ำยางตาม EUDR",
    },
    stack: ["Laravel 12", "MySQL", "DataTables"],
    role: MAIN_DEV,
    summary: {
      en: "Tracks rubber latex from the farmer's plot, through the buying station, to the factory. The client uses it to show that its rubber meets the EU Deforestation Regulation (EUDR) before selling to European buyers.",
      th: "ติดตามน้ำยางตั้งแต่แปลงของเกษตรกร ผ่านจุดรับซื้อ ไปจนถึงโรงงาน ลูกค้าใช้ระบบนี้ยืนยันว่ายางเป็นไปตามกฎหมายต่อต้านการตัดไม้ทำลายป่าของสหภาพยุโรป (EUDR) ก่อนขายให้ผู้ซื้อในยุโรป",
    },
    built: {
      en: [
        "The path of every lot, from plot to buying station to factory",
        "CSV imports that check the data before it is saved",
        "Reports exported to Excel, PDF and GeoJSON for map checks",
      ],
      th: [
        "เส้นทางของน้ำยางแต่ละล็อต จากแปลง สู่จุดรับซื้อ และโรงงาน",
        "นำเข้าไฟล์ CSV พร้อมตรวจข้อมูลก่อนบันทึก",
        "รายงานส่งออกเป็น Excel, PDF และ GeoJSON สำหรับตรวจบนแผนที่",
      ],
    },
    alt: {
      en: "Mockup of the traceability dashboard showing sample plots on a map and a table of latex lots and their check status",
      th: "ภาพจำลองแดชบอร์ดตรวจสอบย้อนกลับ แสดงแปลงตัวอย่างบนแผนที่และตารางล็อตน้ำยางพร้อมสถานะการตรวจ",
    },
    featured: true,
  },
  {
    slug: "php-upgrade",
    image: "/work/03-php-upgrade",
    kind: WEB_APP,
    title: {
      en: "PHP 5.6 to 8.5 upgrade for an airline ticketing back office",
      th: "อัปเกรด PHP 5.6 เป็น 8.5 ให้ระบบหลังบ้านขายตั๋วเครื่องบิน",
    },
    stack: ["PHP", "Docker"],
    role: DEV,
    summary: {
      en: "A ticketing back office written in 2013, used by two branches across 51 modules. The upgrade had to move it to a current PHP version without changing a single money total.",
      th: "ระบบหลังบ้านขายตั๋วที่เขียนตั้งแต่ปี 2013 ใช้งานสองสาขา มีทั้งหมด 51 โมดูล การอัปเกรดต้องย้ายไป PHP เวอร์ชันปัจจุบันโดยที่ยอดเงินทุกรายการต้องไม่เปลี่ยน",
    },
    built: {
      en: [
        "Old and new versions running side by side in Docker",
        "84 financial test cases compared between versions, all matched",
        "Support for how both branches work",
      ],
      th: [
        "รันเวอร์ชันเก่าและใหม่คู่กันใน Docker",
        "เทียบผลการเงิน 84 กรณีทดสอบระหว่างสองเวอร์ชัน ตรงกันทั้งหมด",
        "รองรับการทำงานของทั้งสองสาขา",
      ],
    },
    alt: {
      en: "Mockup of the migration check screen comparing PHP 5.6 and PHP 8.5 results for sample bookings",
      th: "ภาพจำลองหน้าตรวจผลการย้ายระบบ เทียบผลลัพธ์ของ PHP 5.6 กับ PHP 8.5 จากรายการตัวอย่าง",
    },
    featured: true,
  },
  {
    slug: "retail-erp-accounting",
    image: "/work/04-retail-erp-accounting",
    kind: WEB_APP,
    title: { en: "Accounting module for a retail ERP", th: "โมดูลบัญชีสำหรับ ERP ค้าปลีก" },
    stack: ["Laravel", "MySQL", "Alibaba Cloud OSS"],
    role: DEV,
    summary: {
      en: "Added accounting to an existing retail ERP, so the business can close its books in the same system it sells from.",
      th: "เพิ่มระบบบัญชีให้ ERP ค้าปลีกที่ใช้งานอยู่ ให้ธุรกิจปิดบัญชีได้ในระบบเดียวกับที่ใช้ขายของ",
    },
    built: {
      en: [
        "Chart of accounts and journal entries",
        "Month-end closing, trial balance and cash flow reports",
        "Moved the system's images from the web server to Alibaba Cloud OSS",
      ],
      th: [
        "ผังบัญชีและสมุดรายวัน",
        "ปิดงวดสิ้นเดือน งบทดลอง และรายงานกระแสเงินสด",
        "ย้ายรูปภาพของระบบจากเว็บเซิร์ฟเวอร์ไปเก็บที่ Alibaba Cloud OSS",
      ],
    },
    alt: {
      en: "Mockup of the general ledger screen with debit and credit totals and a general journal table",
      th: "ภาพจำลองหน้าบัญชีแยกประเภท แสดงยอดเดบิต เครดิต และตารางสมุดรายวันทั่วไป",
    },
  },
  {
    slug: "construction-erp",
    image: "/work/05-construction-erp",
    kind: WEB_APP,
    title: { en: "Post-tension construction ERP", th: "ERP บริหารงานก่อสร้างพื้นอัดแรง" },
    stack: ["Laravel 9", "MySQL", "Tailwind CSS"],
    role: DEV,
    summary: {
      en: "An ERP for a company that builds post-tensioned concrete floors. I worked on the screens that follow a job from the cost sheet to delivery on site.",
      th: "ERP สำหรับบริษัทที่ทำพื้นคอนกรีตอัดแรง (post-tension) ผมทำหน้าจอที่ติดตามงานตั้งแต่ใบต้นทุนไปจนถึงการส่งมอบที่หน้างาน",
    },
    built: {
      en: [
        "Cost sheets and quotations",
        "Stock, including material withdrawals and returns",
        "Site delivery and accounting screens",
      ],
      th: [
        "ใบต้นทุนและใบเสนอราคา",
        "สต็อก รวมถึงการเบิกและคืนวัสดุ",
        "หน้าจอการส่งมอบหน้างานและบัญชี",
      ],
    },
    alt: {
      en: "Mockup of the construction job tracker showing open jobs and a quote, materials, delivery workflow",
      th: "ภาพจำลองหน้าติดตามงานก่อสร้าง แสดงงานที่เปิดอยู่และขั้นตอน ประเมินราคา เบิกวัสดุ ส่งมอบ",
    },
  },
  {
    slug: "erp-procurement",
    image: "/work/06-erp-procurement",
    kind: WEB_APP,
    title: { en: "Purchase request and purchase order system", th: "ระบบใบขอซื้อและใบสั่งซื้อ" },
    stack: ["Laravel", "MySQL", "mPDF"],
    role: DEV,
    summary: {
      en: "Follows a purchase from the first request to payment, so the purchasing team can see where every document is.",
      th: "ติดตามการจัดซื้อตั้งแต่ใบขอซื้อจนถึงขั้นจ่ายเงิน ให้ฝ่ายจัดซื้อเห็นว่าเอกสารแต่ละใบอยู่ขั้นไหน",
    },
    built: {
      en: [
        "Purchase requests, purchase orders and payment vouchers",
        "Document approval with signatures",
        "PDF documents generated with mPDF",
      ],
      th: [
        "ใบขอซื้อ ใบสั่งซื้อ และใบสำคัญจ่าย",
        "อนุมัติเอกสารพร้อมลายมือชื่อ",
        "สร้างเอกสาร PDF ด้วย mPDF",
      ],
    },
    alt: {
      en: "Mockup of the purchasing documents screen with requests, orders and documents waiting for approval",
      th: "ภาพจำลองหน้าเอกสารจัดซื้อ แสดงใบขอซื้อ ใบสั่งซื้อ และเอกสารที่รออนุมัติ",
    },
  },
  {
    slug: "purchase-approval",
    image: "/work/07-purchase-approval",
    kind: WEB_APP,
    title: { en: "Multi-level purchase order approval", th: "ระบบอนุมัติใบสั่งซื้อหลายระดับ" },
    stack: ["PHP", "MySQL", "Docker"],
    role: DEV,
    summary: {
      en: "An approval flow where each company decides how many levels a purchase order goes through and how many people must approve at each level.",
      th: "ลำดับการอนุมัติที่แต่ละบริษัทกำหนดเองได้ว่าใบสั่งซื้อต้องผ่านกี่ระดับ และแต่ละระดับต้องมีผู้อนุมัติกี่คน",
    },
    built: {
      en: [
        "Approval levels that run in order",
        "A minimum number of approvers per level",
        "Turned on per company with a feature flag",
      ],
      th: [
        "ระดับการอนุมัติที่ทำงานตามลำดับ",
        "กำหนดจำนวนผู้อนุมัติขั้นต่ำในแต่ละระดับ",
        "เปิดใช้แยกตามบริษัทด้วย feature flag",
      ],
    },
    alt: {
      en: "Mockup of the approval order screen showing three levels with approvals counted at each level",
      th: "ภาพจำลองหน้าลำดับการอนุมัติ แสดงสามระดับพร้อมจำนวนผู้อนุมัติในแต่ละระดับ",
    },
  },
  {
    slug: "phone-otp",
    image: "/work/08-phone-otp",
    kind: WEB_API,
    title: { en: "Phone OTP API", th: "API ยืนยันเบอร์โทรด้วย OTP" },
    stack: ["Node.js", "TypeScript", "MedusaJS", "Docker"],
    role: DEV,
    summary: {
      en: "An API that sends a one-time code by SMS and checks it, used to confirm customers' phone numbers in a shopping app.",
      th: "API ที่ส่งรหัสใช้ครั้งเดียวทาง SMS และตรวจรหัส ใช้ยืนยันเบอร์โทรของลูกค้าในแอปซื้อสินค้า",
    },
    built: {
      en: [
        "Sends OTP codes by SMS",
        "Checks codes and returns the status of each request",
        "Runs as its own service in Docker",
      ],
      th: [
        "ส่งรหัส OTP ทาง SMS",
        "ตรวจรหัสและส่งสถานะของแต่ละคำขอกลับไป",
        "แยกเป็นบริการของตัวเองใน Docker",
      ],
    },
    alt: {
      en: "Mockup of the phone verification screen with a request, send SMS, verify flow and a sample API log",
      th: "ภาพจำลองหน้ายืนยันเบอร์โทร แสดงขั้นตอน ขอรหัส ส่ง SMS ยืนยันรหัส และตัวอย่าง log ของ API",
    },
  },
  {
    slug: "egg-farm-commerce",
    image: "/work/09-egg-farm-commerce",
    kind: WEB_APP,
    title: { en: "Online store for an egg farm", th: "ร้านค้าออนไลน์สำหรับฟาร์มไก่ไข่" },
    stack: ["Laravel", "MySQL", "Blade", "Tailwind CSS"],
    role: DEV,
    summary: {
      en: "Customers order eggs by the tray online. The farm manages products, orders and stock, and checks its sales on one dashboard.",
      th: "ลูกค้าสั่งไข่ไก่เป็นแผงผ่านหน้าเว็บ ฟาร์มจัดการสินค้า คำสั่งซื้อ และสต็อก แล้วดูยอดขายได้ในแดชบอร์ดเดียว",
    },
    built: {
      en: ["Online ordering by egg size and tray", "Order and stock management", "Sales dashboard"],
      th: ["สั่งซื้อออนไลน์ตามเบอร์ไข่และจำนวนแผง", "จัดการคำสั่งซื้อและสต็อก", "แดชบอร์ดสรุปยอดขาย"],
    },
    alt: {
      en: "Mockup of the farm sales dashboard with daily sales, orders, trays in stock and a product list",
      th: "ภาพจำลองแดชบอร์ดยอดขายของฟาร์ม แสดงยอดขายวันนี้ คำสั่งซื้อ จำนวนแผงในสต็อก และรายการสินค้า",
    },
  },
];

export const featuredWorks = works.filter((w) => w.featured);
export const moreWorks = works.filter((w) => !w.featured);
