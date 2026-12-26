import Link from "next/link";
import { ArrowRight, Calendar, User, Sprout, ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";
import "../programs.css";

export const revalidate = 0;

export default async function ProgramDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { data: program, error: pError } = await supabase
    .from("programs")
    .select("*")
    .eq("id", id)
    .single();

  const { data: majalis } = await supabase
    .from("majalis")
    .select("*")
    .eq("program_id", id)
    .order("session_date", { ascending: true });

  if (pError || !program) {
    return (
      <div className="rouba-programs" dir="rtl" lang="ar">
        <div className="rp-wrap">
          <nav className="rp-nav">
            <Link href="/" className="rp-brand">
              <img src="/logo.png" alt="شعار رُبى النفوس" />
              <span>رُبى النفوس</span>
            </Link>
            <Link href="/programs" className="rp-back">
              <ArrowRight size={17} />
              <span>العودة للبرامج</span>
            </Link>
          </nav>
          <div className="rp-empty">
            <h2>البرنامج غير موجود</h2>
            <p>قد يكون البرنامج حُذف أو أن رابط البرنامج غير صحيح.</p>
            <div className="rp-actions">
              <Link href="/programs" className="rp-btn">
                العودة للبرامج
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rouba-programs" dir="rtl" lang="ar">
      <div className="rp-wrap">
        <nav className="rp-nav">
          <Link href="/" className="rp-brand">
            <img src="/logo.png" alt="شعار رُبى النفوس" />
            <span>رُبى النفوس</span>
          </Link>
          <Link href="/programs" className="rp-back">
            <ArrowRight size={17} />
            <span>العودة للبرامج</span>
          </Link>
        </nav>

        <header className="rp-header">
          <span className="rp-kicker">مجالس البرنامج</span>
          <h1 className="rp-title">{program.title}</h1>
          {program.description && <p className="rp-sub">{program.description}</p>}
          <div className="rp-rule" />
        </header>

        <section className="rp-majlis-list">
          {majalis && majalis.length > 0 ? (
            majalis.map((majlis) => (
              <article key={majlis.id} className="rp-majlis">
                <div className="rp-majlis-media">
                  {majlis.image_url ? (
                    <img src={majlis.image_url} alt={majlis.title} />
                  ) : (
                    <Sprout size={52} color="#5B1115" strokeWidth={1.4} />
                  )}
                </div>
                <div className="rp-majlis-body">
                  <h2 className="rp-card-title">{majlis.title}</h2>
                  <div className="rp-meta-pills">
                    {majlis.session_date && (
                      <span className="rp-meta-pill">
                        <Calendar size={16} color="#C79A56" />
                        <span>{majlis.session_date}</span>
                      </span>
                    )}
                    {majlis.professor && (
                      <span className="rp-meta-pill">
                        <User size={16} color="#C79A56" />
                        <strong>{majlis.professor}</strong>
                      </span>
                    )}
                  </div>

                  {majlis.professor_info && (
                    <div className="rp-prof-box">
                      <strong>عن المحاضر:</strong>
                      {majlis.professor_info}
                    </div>
                  )}

                  {majlis.description && <p className="rp-card-desc">{majlis.description}</p>}

                  {majlis.registration_url && (
                    <div>
                      <a
                        href={majlis.registration_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rp-btn"
                      >
                        <span>رابط التسجيل للحضور</span>
                        <ArrowLeft size={16} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))
          ) : (
            <div className="rp-empty">
              <h2>لا توجد مجالس مضافة بعد</h2>
              <p>سيتم نشر مجالس هذا البرنامج ومواعيدها فور الإعلان عنها.</p>
              <div className="rp-actions">
                <Link href="/programs" className="rp-btn-outline">
                  تصفّحي باقي البرامج
                </Link>
              </div>
            </div>
          )}
        </section>

        <footer className="rp-footer">
          للمزيد من المعلومات، يرجى متابعتنا على إنستغرام وتيليغرام · @rouba.enoufous
        </footer>
      </div>
    </div>
  );
}
