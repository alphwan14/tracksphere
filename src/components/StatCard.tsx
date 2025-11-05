import { ReactNode } from 'react'

interface Props {
  title: string
  value: string | number
  icon?: ReactNode
  accentClass?: string
}

export default function StatCard({ title, value, icon, accentClass = 'bg-indigo-100 text-indigo-700' }: Props) {
  return (
    <div className="bg-white rounded-xl border p-5 flex items-start shadow-sm">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${accentClass}`}>{icon}</div>
      <div>
        <div className="text-sm text-slate-500">{title}</div>
        <div className="text-2xl font-semibold text-slate-900">{value}</div>
      </div>
    </div>
  )
}



