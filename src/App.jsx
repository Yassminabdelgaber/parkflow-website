
import {
  Menu, Globe, Download, MapPin, QrCode,
  CalendarCheck, Bell, Users, ChartNoAxesColumn,
  CheckCircle2, ArrowLeft, CreditCard, ShieldCheck
} from "lucide-react";

import { motion } from "framer-motion";
import "./App.css";

const features = [
  {
    icon: CalendarCheck,
    title: "حجز مسبق ودفع إلكتروني",
    desc: "احجز لعملائك مسبقًا مع إمكانية الدفع الإلكتروني بسهولة."
  },
  {
    icon: QrCode,
    title: "دخول سريع عبر QR",
    desc: "رمز دخول ذكي يسهّل عملية استقبال العملاء وتنظيم دخولهم."
  },
  {
    icon: MapPin,
    title: "أماكن انتظار منظمة",
    desc: "اعرض الأماكن المتاحة ونظّم حركة السيارات داخل الجراج."
  },
  {
    icon: ChartNoAxesColumn,
    title: "تقارير وتحليلات",
    desc: "تابع أداء جراجك وإيراداتك من خلال تقارير واضحة."
  },
  {
    icon: Bell,
    title: "إشعارات فورية",
    desc: "استقبل التحديثات والتنبيهات المهمة في نفس اللحظة."
  },
  {
    icon: Users,
    title: "صلاحيات الفريق",
    desc: "حدد دور كل فرد في فريقك وتحكم في صلاحياته بسهولة."
  }
];

const benefits = [
  {
    title: "الوصول إلى عملاء أكثر",
    desc: "زد فرص ظهور جراجك أمام العملاء الباحثين عن أماكن انتظار."
  },
  {
    title: "تحكم في جراجك",
    desc: "تابع الأماكن والحجوزات وكل تفاصيل التشغيل اليومي."
  },
  {
    title: "تنظيم إدارة جراجك",
    desc: "استفد من نظام ذكي يساعدك على إدارة جراجك بسهولة."
  }
];

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="logo">
          <span>Parky</span>
          <span className="logo-icon">P</span>
        </a>

        <div className="nav-links">
          <a className="active" href="#home">الرئيسية</a>
          <a href="#features">مميزات باركي</a>
          <a href="#why">لماذا باركي</a>
          <a href="#features">كيف تعمل</a>
          <a href="#contact">تواصل معنا</a>
        </div>

        <div className="nav-actions">
          <button className="language-btn">
            <Globe size={14} /> EN
          </button>
          <a href="#features" className="download-link">
            <Download size={14} /> تحميل التطبيق
          </a>
          <button className="join-btn">كن شريكنا معنا</button>
          <button className="mobile-menu" aria-label="فتح القائمة">
            <Menu />
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="visual-dashboard">
            <span>نظرة عامة على الجراج</span>
            <div className="dashboard-stats">
              <div><strong>24</strong><small>مكان متاح</small></div>
              <div><strong>18</strong><small>حجز اليوم</small></div>
              <div><strong>75%</strong><small>نسبة الإشغال</small></div>
            </div>
          </div>

          <div className="cars-visual">
            <span className="car car-one">🚘</span>
            <span className="car car-two">🚙</span>
            <span className="car car-three">🚗</span>
            <span className="parking-pin">P</span>
          </div>

          <div className="visual-caption">
            المكان والحجوزات والتحويل عبر QR في عرض واحد.
          </div>
        </motion.div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-label">إدارة ذكية لجراجك</span>
          <div className="hero-line"></div>

          <h1>حوّل جراجك إلى مشروع أكثر ذكاءً</h1>

          <p>
            انضم إلى باركي، وحوّل جراجك لواجهة ذكية توفر لعملائك
            تجربة حجز سلسة وتوفر لك مكانًا منظمًا في لوحة واحدة.
          </p>

          <div className="hero-buttons">
            <a href="#features" className="primary-btn">
              طلب الانضمام
            </a>
            <a href="#why" className="outline-btn">
              شاهد كيف تعمل
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

function DashboardCard() {
  return (
    <div className="dashboard-card">
      <div className="dashboard-info">
        <span className="small-tag">جديد: إدارة حسابات الجراج</span>
        <h3>أنشئ حسابات حراسك وتحكم فيها بنفسك</h3>
        <p>
          امنح فريق العمل صلاحيات مختلفة وتحكم في إدارة الجراج
          ومتابعة الحجوزات بسهولة من خلال لوحة تحكم واحدة.
        </p>

        <ul>
          <li><CheckCircle2 /> أنشئ حسابات لحراس الجراج وحدد صلاحياتهم.</li>
          <li><CheckCircle2 /> سجل دخول QR لتسهيل دخول العملاء.</li>
          <li><CheckCircle2 /> تابع الحجوزات وحالة الأماكن المتاحة لحظيًا.</li>
          <li><CheckCircle2 /> تحكم في فريق عملك بكل سهولة.</li>
        </ul>

        <button className="dashboard-action">
          ابدأ تشغيل جراجك وإضافة حراسك
        </button>
      </div>

      <div className="account-preview">
        <div className="account-header">
          <span>أحمد محمود</span>
          <ShieldCheck size={18} />
        </div>
        <div className="account-stats">
          <div><strong>24</strong><small>إجمالي الأماكن</small></div>
          <div><strong>18</strong><small>حجز اليوم</small></div>
          <div><strong>75%</strong><small>نسبة الإشغال</small></div>
        </div>
        <div className="account-row">
          <span>دخول: 4821</span><span>09:45</span>
        </div>
        <div className="account-row">
          <span>خروج: 3170</span><span>10:15</span>
        </div>
        <button className="qr-action"><QrCode size={16}/> مسح رمز QR</button>
      </div>
    </div>
  );
}

function Features() {
  return (
    <section className="features-section" id="features">
      <div className="section-heading">
        <span className="section-label">مميزات باركي</span>
        <h2>كل ما تحتاجه لإدارة جراجك في تطبيق واحد</h2>
        <p>حسابات الإدارة والحجوزات والدفع والتقارير في لوحة واحدة.</p>
      </div>

      <div className="features-container">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <DashboardCard />
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                className="feature-card"
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="feature-icon">
                  <Icon size={21} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyParky() {
  return (
    <section className="why-section" id="why">
      <div className="section-heading">
        <h2>لماذا يختار أصحاب الجراجات باركي؟</h2>
        <p>تطوير ذكي يساعدك على تحقيق أفضل نتائج لجراجك.</p>
      </div>

      <div className="benefits-grid">
        {benefits.map((item, index) => (
          <motion.div
            className="benefit-card"
            key={item.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
          >
            <span className="benefit-line"></span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <div dir="rtl">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <WhyParky />
      </main>
    </div>
  );
}

export default App;
