import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="pt-8 border-t border-[#DAD9D0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#5A626B]">
      <p>
        © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.designation}
      </p>
      <div className="flex items-center gap-5">
        <a
          href={PROFILE.resumeUrl}
          download={PROFILE.resumeFileName}
          className="hover:text-[#10243A] transition-colors"
        >
          CV (PDF)
        </a>
      </div>
    </footer>
  );
}
