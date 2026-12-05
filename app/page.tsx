import { BookOpen, GraduationCap, ClipboardCheck, FileText, Video, Users, ArrowLeft, Sparkles } from "lucide-react";

const grades = [
  { stage: "المرحلة الابتدائية", grade: "الصف السادس", note: "مراجعة وتأسيس واستعداد للشهادة" },
  { stage: "المرحلة المتوسطة", grade: "الصف الثالث متوسط", note: "شرح المنهج وتدريبات امتحانية" },
  { stage: "المرحلة الثانوية", grade: "الصف الثالث ثانوي", note: "مراجعات مركزة واستعداد للشهادة" },
];

const services = [
  { icon: BookOpen, title: "دروس وشروحات", text: "شرح مبسط ومنظم لمقررات المنهج السوداني." },
  { icon: ClipboardCheck, title: "اختبارات وتدريبات", text: "تدريبات تساعد الطالب على قياس تقدمه." },
  { icon: FileText, title: "مذكرات وملفات", text: "ملفات تعليمية ومراجعات قابلة للتحميل." },
  { icon: Video, title: "فصول مباشرة", text: "مساحة للتعلم والمتابعة مع المعلمين." },
];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark"><GraduationCap size={25}/></span><span>نبراس<small>نضيء طريق المعرفة</small></span></a>
        <div className="nav-links"><a href="#stages">المراحل الدراسية</a><a href="#services">خدماتنا</a><a href="#about">عن نبراس</a></div>
        <a className="login" href="#student">بوابة الطالب <ArrowLeft size={16}/></a>
      </nav>

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15}/> تعليم يفتح آفاق المستقبل</span>
            <h1>مع نبراس،<br/><em>طريق المعرفة</em> أوضح</h1>
            <p>منصة تعليمية تهتم بالمنهج السوداني، تجمع الشرح والتدريب والمراجعة في مكان واحد؛ لترافق الطالب في رحلته نحو التفوق.</p>
            <div className="hero-actions"><a className="primary" href="#stages">اكتشف المراحل الدراسية <ArrowLeft size={18}/></a><a className="secondary" href="#services">تعرّف على خدماتنا</a></div>
            <div className="hero-note"><span className="note-dot"></span> نبدأ مع الصفوف النهائية وننمو معكم خطوة بخطوة</div>
          </div>
          <div className="hero-art" aria-label="رمز تعليمي">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="book-illustration"><div className="book-spine"></div><div className="page left-page"></div><div className="page right-page"></div><div className="book-light">✦</div></div>
            <div className="art-caption"><GraduationCap size={22}/><span>علمٌ ينير الطريق</span></div>
          </div>
        </div>
      </section>

      <section className="section wrap" id="stages">
        <div className="section-heading"><span className="eyebrow">رحلتك التعليمية تبدأ هنا</span><h2>اختر مرحلتك الدراسية</h2><p>تركيزنا في الانطلاقة على الصفوف النهائية، مع محتوى مرتب وفق المنهج السوداني.</p></div>
        <div className="grade-grid">{grades.map((g, i) => <article className="grade-card" key={g.grade}><div className="grade-number">0{i+1}</div><span>{g.stage}</span><h3>{g.grade}</h3><p>{g.note}</p><a href="#student">استكشف المحتوى <ArrowLeft size={16}/></a></article>)}</div>
      </section>

      <section className="services-section" id="services"><div className="wrap section">
        <div className="section-heading"><span className="eyebrow">كل ما تحتاجه في مكان واحد</span><h2>مساحتك للتعلم والتقدم</h2><p>أدوات تعليمية تساعد الطالب والمعلم وولي الأمر.</p></div>
        <div className="service-grid">{services.map(({icon: Icon, title, text}) => <article className="service-card" key={title}><div className="service-icon"><Icon size={24}/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div></section>

      <section className="cta wrap" id="student"><div><span className="eyebrow">قريباً بإذن الله</span><h2>بوابة الطالب</h2><p>نعمل على تجهيز مساحة خاصة لمتابعة الدروس والاختبارات والنتائج.</p></div><div className="cta-badge"><Users size={28}/><span>نتعلم معاً<br/>ونتقدم معاً</span></div></section>
      <footer id="about"><div className="wrap footer-inner"><a className="brand footer-brand" href="#"><span className="brand-mark"><GraduationCap size={23}/></span><span>نبراس<small>نضيء طريق المعرفة</small></span></a><p>منصة تعليمية للمنهج السوداني</p><small>© {new Date().getFullYear()} نبراس. جميع الحقوق محفوظة.</small></div></footer>
    </main>
  );
}
