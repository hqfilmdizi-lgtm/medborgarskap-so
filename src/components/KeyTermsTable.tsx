import type { KeyTerm } from "@/data/chapters";

export function KeyTermsTable({ terms }: { terms: KeyTerm[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-muted text-left">
            <th className="p-3 font-semibold text-primary">Svenska</th>
            <th className="p-3 font-semibold text-primary">Türkçe</th>
            <th className="p-3 font-semibold text-primary hidden md:table-cell">Örnek cümle</th>
          </tr>
        </thead>
        <tbody>
          {terms.map((t) => (
            <tr key={t.sv} className="border-b border-border">
              <td className="p-3 font-semibold" lang="sv">{t.sv}</td>
              <td className="p-3">{t.tr}</td>
              <td className="p-3 text-muted-foreground italic hidden md:table-cell" lang="sv">{t.example}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
