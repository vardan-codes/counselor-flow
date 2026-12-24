import Link from "next/link";
import { Camera, Info, Check, X, BadgeCheck } from "lucide-react";
import { NotifBell } from "@/components/topbar";
import { Toggle } from "@/components/toggle";
import { counselor } from "@/lib/data";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "edit", label: "Overview", href: "/profile?tab=edit" },
  { key: "services", label: "Services & fee", href: "/profile?tab=services" },
  { key: "testimonials", label: "Testimonials", href: "/profile?tab=testimonials" },
  { key: "calendar", label: "Calendar", href: "/calendar" },
  { key: "preview", label: "Student preview", href: "/profile?tab=preview" },
];

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-sm font-medium text-ink-soft">{label}</label>
        {hint && <span className="text-xs text-ink-faint">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

const inputCls = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand-300";

function SectionCard({ title, status, statusTone = "ok", children }: { title: string; status?: string; statusTone?: "ok" | "warn"; children: React.ReactNode }) {
  return (
    <section className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-1.5 text-base font-semibold text-ink">{title} <Info className="h-4 w-4 text-ink-faint" /></h2>
        {status && (
          <span className={cn("text-xs font-medium", statusTone === "warn" ? "text-amber-600" : "text-emerald-600")}>{status}</span>
        )}
      </div>
      {children}
    </section>
  );
}

export default function ProfilePage({ searchParams }: { searchParams: { tab?: string } }) {
  const tab = searchParams.tab ?? "edit";

  return (
    <>
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Profile</h1>
        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-4 text-sm" aria-label="Profile sections">
            {TABS.map((t) => (
              <Link
                key={t.key}
                href={t.href}
                className={cn("whitespace-nowrap border-b-2 pb-1 font-medium transition-colors", tab === t.key ? "border-brand-600 text-ink" : "border-transparent text-ink-muted hover:text-ink")}
              >
                {t.label}
              </Link>
            ))}
          </nav>
          <NotifBell />
        </div>
      </header>

      {tab === "edit" ? (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          {/* Form */}
          <div className="flex flex-col gap-5 xl:col-span-2">
            <SectionCard title="Identity" status="Needs photo" statusTone="warn">
              <div className="flex flex-col gap-5 sm:flex-row">
                <button className="grid h-24 w-24 shrink-0 place-items-center gap-1 rounded-full border-2 border-dashed border-line text-xs font-medium text-ink-muted hover:border-brand-300">
                  <Camera className="h-5 w-5" /> Add photo
                </button>
                <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Display name"><input className={inputCls} defaultValue={counselor.name} /></Field>
                  <Field label="Public location"><input className={inputCls} defaultValue={counselor.location} /></Field>
                  <div className="sm:col-span-2">
                    <Field label="Username" hint="Shown on community posts">
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-ink-faint">@</span>
                        <input className={cn(inputCls, "pl-7")} defaultValue={counselor.username} />
                        <span className="absolute right-3.5 top-1/2 flex -translate-y-1/2 items-center gap-1 text-xs font-medium text-emerald-600"><Check className="h-3.5 w-3.5" /> Available</span>
                      </div>
                    </Field>
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Public contact" status="1 not added" statusTone="warn">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-sm font-medium text-ink-soft">Public email</label>
                    <span className="flex items-center gap-2 text-xs text-ink-muted">Show on profile <Toggle defaultOn label="Show email on profile" /></span>
                  </div>
                  <div className="relative">
                    <input className={inputCls} defaultValue={counselor.email} />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-emerald-600">Verified</span>
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-sm font-medium text-ink-soft">Public contact number</label>
                    <span className="flex items-center gap-2 text-xs text-ink-muted">Show on profile <Toggle label="Show number on profile" /></span>
                  </div>
                  <input className={inputCls} placeholder="10-digit mobile number" />
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Professional background" status="Complete">
              <Field label="Countries you advise on" hint="3 selected">
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5">
                  {counselor.countries.map((c) => (
                    <span key={c} className="flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-ink-soft">
                      {c} <X className="h-3 w-3 cursor-pointer text-ink-faint" />
                    </span>
                  ))}
                  <input className="flex-1 bg-transparent px-1 text-sm outline-none" placeholder="Search countries…" />
                </div>
                <p className="mt-1.5 text-xs text-ink-faint">Pick from the list, or type a country that isn&apos;t listed.</p>
              </Field>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Students served"><input className={inputCls} defaultValue={counselor.studentsServed} /></Field>
                <Field label="Admits secured"><input className={inputCls} defaultValue={counselor.admitsSecured} /></Field>
              </div>
            </SectionCard>

            <SectionCard title="About you">
              <Field label="Headline (optional)"><input className={inputCls} placeholder="Summarize how you help students" defaultValue={counselor.headline} /></Field>
            </SectionCard>
          </div>

          {/* Right rail */}
          <div className="flex flex-col gap-5">
            <section className="card p-5">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-base font-semibold text-ink">Profile strength</h2>
                <span className="text-sm font-semibold text-brand-700">75%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-3/4 rounded-full bg-brand-600" />
              </div>
              <p className="mt-2 text-xs text-ink-muted">3 steps remaining to reach 100%</p>

              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ink-faint">To complete</p>
              <ul className="mt-2 space-y-2">
                {[["Add a profile photo", "+10%"], ["Add an intro video", "+10%"], ["Add a public number", "+5%"]].map(([t, v]) => (
                  <li key={t} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-ink-soft"><span className="h-4 w-4 rounded-full border-2 border-slate-300" /> {t}</span>
                    <span className="font-medium text-brand-600">{v}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ink-faint">Completed</p>
              <ul className="mt-2 space-y-2">
                {["Name and location", "Bio", "Verification documents", "Add a public email"].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-ink-soft">
                    <Check className="h-4 w-4 rounded-full bg-emerald-100 p-0.5 text-emerald-600" /> {t}
                  </li>
                ))}
              </ul>
            </section>

            <section className="card p-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-faint">How students see you</p>
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-sm font-semibold text-white">{counselor.initials}</span>
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-ink">{counselor.name} <span className="rounded-md bg-brand-50 px-1.5 py-0.5 text-[11px] font-medium text-brand-700">Counselor</span></p>
                  <p className="text-xs text-ink-muted">{counselor.location}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {counselor.countries.map((c) => <span key={c} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-ink-soft">{c}</span>)}
              </div>
              <div className="mt-4 flex gap-8">
                <div><p className="text-xl font-semibold text-ink">{counselor.studentsServed}</p><p className="text-xs text-ink-muted">Students served</p></div>
                <div><p className="text-xl font-semibold text-ink">{counselor.admitsSecured}</p><p className="text-xs text-ink-muted">Admits secured</p></div>
              </div>
              <p className="mt-3 text-sm text-ink-soft">{counselor.headline}</p>
            </section>
          </div>
        </div>
      ) : (
        <div className="card flex flex-col items-center justify-center gap-2 p-16 text-center">
          <BadgeCheck className="h-8 w-8 text-brand-500" />
          <h2 className="text-lg font-semibold text-ink">{TABS.find((t) => t.key === tab)?.label ?? "Section"}</h2>
          <p className="max-w-sm text-sm text-ink-muted">This section is part of the counselor profile editor. Switch to Overview to edit identity, contact and professional background.</p>
          <Link href="/profile?tab=edit" className="mt-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Back to Overview</Link>
        </div>
      )}
    </>
  );
}
