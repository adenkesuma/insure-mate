import { Recommendation } from "@/lib/mockAI";
import { ShieldCheck, AlertTriangle, Sparkles, ChevronRight } from "lucide-react";

export function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end px-3">
      <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#1F2A44] px-4 py-2.5 text-[15px] leading-relaxed text-white shadow-sm">
        {text}
      </div>
    </div>
  );
}

export function AISummaryBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-start px-3">
      <div className="flex max-w-[88%] gap-2.5">
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C8A24A]/15">
          <Sparkles className="h-4 w-4 text-[#C8A24A]" />
        </div>
        <div className="rounded-2xl rounded-tl-sm bg-gray-100 px-4 py-2.5 text-[15px] leading-relaxed text-gray-800">
          {text}
        </div>
      </div>
    </div>
  );
}

export function RecommendationCard({ rec, index }: { rec: Recommendation; index: number }) {
  return (
    <div className="mx-3 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 bg-[#1F2A44] px-4 py-3">
        <div>
          <span className="inline-block rounded-full bg-[#C8A24A] px-2 py-0.5 text-[11px] font-semibold text-[#1F2A44]">
            Rekomendasi #{index + 1}
          </span>
          <h3 className="mt-1.5 text-[16px] font-semibold leading-snug text-white">
            {rec.product.name}
          </h3>
        </div>
        <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#C8A24A]" />
      </div>

      {/* Body */}
      <div className="space-y-3 px-4 py-3.5">
        <p className="text-[14px] leading-relaxed text-gray-600">{rec.product.tagline}</p>

        <div className="grid grid-cols-2 gap-2.5 text-[12.5px]">
          <InfoBox label="Premi" value={rec.product.premiumRange} />
          <InfoBox label="Usia" value={rec.product.ageRange} />
          <InfoBox label="Uang Pertanggungan" value={rec.product.uangPertanggungan} />
          <InfoBox label="Kategori" value={rec.product.category} />
        </div>

        <div>
          <p className="mb-1.5 text-[13px] font-semibold text-gray-700">Manfaat utama</p>
          <ul className="space-y-1">
            {rec.product.benefits.slice(0, 4).map((b, i) => (
              <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-gray-600">
                <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A24A]" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-[#F2F2F2] p-3">
          <p className="text-[13px] leading-relaxed text-gray-700">
            <span className="font-semibold text-[#1F2A44]">Kenapa cocok: </span>
            {rec.reason}
          </p>
        </div>

        {rec.comparison && <ComparisonBlock comparison={rec.comparison} axaName={rec.product.name} />}
      </div>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-gray-50 px-2.5 py-2">
      <p className="text-[10.5px] font-medium uppercase tracking-wide text-gray-400">{label}</p>
      <p className="mt-0.5 text-[12.5px] font-medium text-gray-800">{value}</p>
    </div>
  );
}

function ComparisonBlock({
  comparison,
  axaName,
}: {
  comparison: NonNullable<Recommendation["comparison"]>;
  axaName: string;
}) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3">
      <div className="mb-2 flex items-center gap-1.5">
        <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
        <p className="text-[12.5px] font-semibold text-amber-700">
          vs {comparison.competitor.competitorName} - {comparison.competitor.name}
        </p>
      </div>
      <div className="space-y-2">
        {comparison.points.map((pt, i) => (
          <div key={i} className="grid grid-cols-2 gap-2 text-[12px] leading-relaxed">
            <div className="rounded-lg bg-white p-2 text-[#1F2A44] ring-1 ring-[#1F2A44]/10">
              <span className="mb-0.5 block text-[10px] font-bold uppercase text-[#C8A24A]">AXA</span>
              {pt.axa}
            </div>
            <div className="rounded-lg bg-white p-2 text-gray-600 ring-1 ring-gray-200">
              <span className="mb-0.5 block text-[10px] font-bold uppercase text-gray-400">
                {comparison.competitor.competitorName}
              </span>
              {pt.comp}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TalkingPointsCard({ points }: { points: string[] }) {
  return (
    <div className="mx-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1F2A44]">
          <Sparkles className="h-3.5 w-3.5 text-[#C8A24A]" />
        </div>
        <p className="text-[13.5px] font-semibold text-[#1F2A44]">Poin yang bisa disampaikan ke nasabah</p>
      </div>
      <ul className="space-y-1.5">
        {points.map((pt, i) => (
          <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-gray-600">
            <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A24A]" />
            {pt}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex justify-start px-3">
      <div className="flex gap-2.5">
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C8A24A]/15">
          <Sparkles className="h-4 w-4 text-[#C8A24A]" />
        </div>
        <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-gray-100 px-4 py-3">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400" />
        </div>
      </div>
    </div>
  );
}
