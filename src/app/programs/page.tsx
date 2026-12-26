import Link from "next/link";
import { ArrowRight, Sprout, ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";
import "./programs.css";

export const revalidate = 0;

export default async function ProgramsPage() {
  const { data: programs, error } = await supabase
    .from("programs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching programs:", error);
  }

  return (
    <div className="rouba-programs" dir="rtl" lang="ar">
      <div className="rp-wrap">
        <nav className="rp-nav" aria-label="التنقل">
          <Link href="/" className="rp-brand">
            <img src="/logo.png" alt="شعار رُبى النفوس" />
            <span>رُبى النفوس</span>
          </Link>
          <Link href="/" className="rp-back">
            <ArrowRight size={17} />
            <span>العودة للرئيسية</span>
          </Link>
        </nav>

        <header className="rp-header">
          <span className="rp-kicker">فرع البنات · نادي كوانتا العلمي</span>
          <h1 className="rp-title">برامجنا وأنشطتنا</h1>
          <p className="rp-sub">
            اكتشفي البرامج والمجالس التربوية المصمّمة لبناء الفتاة الجامعية إيمانيًّا وفكريًّا وعلميًّا.
          </p>
          <div className="rp-rule" />
        </header>

        <section className="rp-grid">
          {programs && programs.length > 0 ? (
            programs.map((program) => (
              <article
                key={program.id}
                className="rp-card"
                style={{ borderBottom: `4px solid ${program.theme_color || "#5B1115"}` }}
              >
                <div className="rp-media">
                  {program.image_url ? (
                    <img src={program.image_url} alt={program.title} />
                  ) : (
                    <Sprout size={44} color="#5B1115" strokeWidth={1.5} />
                  )}
                </div>
                <div className="rp-body">
                  <h2 className="rp-card-title">{program.title}</h2>
                  <p className="rp-card-desc">{program.description}</p>
                  <Link href={`/programs/${program.id}`} className="rp-btn">
                    <span>عرض المجالس التفصيلية</span>
                    <ArrowLeft size={16} />
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="rp-empty">
              <h2>لا توجد برامج مضافة حاليًّا</h2>
              <p>
                عند ربط قاعدة بيانات Supabase وإضافة البرامج من لوحة التحكم، ستظهر هنا تلقائيًّا.
                يمكنكِ الآن تصفّح أرشيف فعالياتنا ولقاءاتنا في الصفحة الرئيسية.
              </p>
              <div className="rp-actions">
                <Link href="/#acts" className="rp-btn">
                  <span>تصفّحي الأرشيف الكامل</span>
                  <ArrowLeft size={16} />
                </Link>
                <Link href="/admin" className="rp-btn-outline">
                  لوحة التحكم
                </Link>
              </div>
            </div>
          )}
        </section>

        <footer className="rp-footer">
          رُبى النفوس، فرع البنات في نادي كوانتا العلمي · جامعة الجزائر 1
        </footer>
      </div>
    </div>
  );
}
