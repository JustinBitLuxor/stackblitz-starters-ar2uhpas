'use client';
import { vipTiers } from '@/lib/vipConfig';

export default function Benefits() {
  return (
    <div className="max-w-[430px] mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-5">VIP Benefits</h1>

      <table className="w-full text-[13px] border-collapse">
        <thead>
          <tr className="bg-slate-100 text-gray-800">
            <th className="p-2 text-left">Tier</th>
            <th className="p-2 text-right">Lvl-Up Bonus</th>
            <th className="p-2">Slots %</th>
            <th className="p-2">Live %</th>
            <th className="p-2">Perya %</th>
          </tr>
        </thead>
        <tbody>
          {vipTiers.map(t=>(
            <tr key={t.name} className="border-b last:border-0">
              <td className="p-2">{t.name}</td>
              <td className="p-2 text-right">₱{t.levelBonus.toLocaleString()}</td>
              <td className="p-2 text-center">{t.cashback.slots.toFixed(2)}</td>
              <td className="p-2 text-center">{t.cashback.live.toFixed(2)}</td>
              <td className="p-2 text-center">{t.cashback.perya.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>);
}
