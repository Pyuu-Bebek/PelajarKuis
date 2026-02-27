"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Loader2, LayoutDashboard, Eye, Users, Coffee, PieChart as PieChartIcon, TrendingUp } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts'

export default function AdminDashboard() {
  const [responses, setResponses] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedResponse, setSelectedResponse] = useState<any | null>(null)

  useEffect(() => {
    async function fetchResponses() {
      try {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL === "https://placeholder.supabase.co") {
          setResponses([
            {
              id: "1", created_at: new Date().toISOString(), name: "Budi Santoso", age: 21, education_level: "s1",
              visit_frequency: "beberapa_kali_seminggu", primary_reason: "wifi_colokan", preferred_ambience: "sedang",
              average_spending: "50k_100k", focus_in_cafe: "sangat_setuju", coffee_motivation: "setuju",
              ambience_zone: "sangat_setuju", additional_comments: "Sangat membantu untuk fokus."
            },
            {
              id: "2", created_at: new Date(Date.now() - 86400000).toISOString(), name: "Siti Aminah", age: 19, education_level: "sma",
              visit_frequency: "sekali_seminggu", primary_reason: "sosial", preferred_ambience: "ramai",
              average_spending: "25k_50k", focus_in_cafe: "setuju", coffee_motivation: "netral",
              ambience_zone: "setuju", additional_comments: "Biasanya ke kafe untuk kerja kelompok saja."
            },
            {
              id: "3", created_at: new Date(Date.now() - 172800000).toISOString(), name: "Andi Wijaya", age: 24, education_level: "s2",
              visit_frequency: "setiap_hari", primary_reason: "suasana_tenang", preferred_ambience: "tenang",
              average_spending: "above_100k", focus_in_cafe: "sangat_setuju", coffee_motivation: "sangat_setuju",
              ambience_zone: "sangat_setuju", additional_comments: "Saya butuh kopi untuk mulai bekerja."
            },
            {
              id: "4", created_at: new Date(Date.now() - 259200000).toISOString(), name: "Rina Melati", age: 20, education_level: "s1",
              visit_frequency: "beberapa_kali_seminggu", primary_reason: "suasana_tenang", preferred_ambience: "sedang",
              average_spending: "50k_100k", focus_in_cafe: "setuju", coffee_motivation: "sangat_setuju",
              ambience_zone: "setuju", additional_comments: ""
            }
          ])
          setIsLoading(false)
          return
        }

        const { data, error } = await supabase.from('survey_responses').select('*').order('created_at', { ascending: false })
        if (error) throw error
        setResponses(data || [])
      } catch (error) {
        console.error("Error fetching responses:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchResponses()
  }, [])

  // Prepare data for charts
  const educationData = responses.reduce((acc: any, curr: any) => {
    const level = curr.education_level.toUpperCase()
    const existing = acc.find((item: any) => item.name === level)
    if (existing) existing.count += 1
    else acc.push({ name: level, count: 1 })
    return acc
  }, [])

  const ambienceData = responses.reduce((acc: any, curr: any) => {
    const ambience = curr.preferred_ambience.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
    const existing = acc.find((item: any) => item.name === ambience)
    if (existing) existing.count += 1
    else acc.push({ name: ambience, count: 1 })
    return acc
  }, [])

  const reasonData = responses.reduce((acc: any, curr: any) => {
    const reason = curr.primary_reason.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
    const existing = acc.find((item: any) => item.name === reason)
    if (existing) existing.value += 1
    else acc.push({ name: reason, value: 1 })
    return acc
  }, [])

  const COLORS = ['#292524', '#57534e', '#78716c', '#a8a29e', '#d6d3d1', '#e7e5e4']
  const PIE_COLORS = ['#b45309', '#d97706', '#f59e0b', '#fbbf24', '#fcd34d', '#fde68a']

  if (isLoading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
          <div className="flex items-center space-x-4">
            <div className="p-4 bg-stone-900 text-stone-50 rounded-2xl shadow-md">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-serif text-3xl font-bold text-stone-900">Admin Dashboard</h1>
              <p className="text-stone-500 font-medium mt-1">Analisis Survei Produktivitas Kafe</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-stone-100 px-6 py-3 rounded-2xl border border-stone-200 text-right">
              <span className="text-sm text-stone-500 font-medium block uppercase tracking-wider">Total Responden</span>
              <span className="text-3xl font-bold text-stone-900">{responses.length}</span>
            </div>
          </div>
        </div>

        {/* Charts Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Chart 1: Education */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200 flex flex-col">
            <div className="flex items-center gap-3 mb-6 border-b border-stone-100 pb-4">
              <div className="p-2 bg-stone-100 rounded-lg text-stone-600"><Users className="w-5 h-5" /></div>
              <h2 className="text-lg font-semibold text-stone-900">Distribusi Pendidikan</h2>
            </div>
            <div className="flex-1 min-h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={educationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#78716c', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#78716c', fontSize: 12 }} />
                  <Tooltip cursor={{ fill: '#f5f5f4' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {educationData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Primary Reason (Pie) */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200 flex flex-col">
            <div className="flex items-center gap-3 mb-6 border-b border-stone-100 pb-4">
              <div className="p-2 bg-amber-100 rounded-lg text-amber-700"><PieChartIcon className="w-5 h-5" /></div>
              <h2 className="text-lg font-semibold text-stone-900">Alasan Utama ke Kafe</h2>
            </div>
            <div className="flex-1 min-h-[250px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={reasonData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {reasonData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Ambience */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200 flex flex-col">
            <div className="flex items-center gap-3 mb-6 border-b border-stone-100 pb-4">
              <div className="p-2 bg-stone-100 rounded-lg text-stone-600"><Coffee className="w-5 h-5" /></div>
              <h2 className="text-lg font-semibold text-stone-900">Preferensi Suasana</h2>
            </div>
            <div className="flex-1 min-h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ambienceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#78716c', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#78716c', fontSize: 12 }} />
                  <Tooltip cursor={{ fill: '#f5f5f4' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {ambienceData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Table Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="p-6 border-b border-stone-100 flex items-center gap-3">
            <div className="p-2 bg-stone-100 rounded-lg text-stone-600"><TrendingUp className="w-5 h-5" /></div>
            <h2 className="text-lg font-semibold text-stone-900">Data Respons Terbaru</h2>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-stone-50/80">
                <TableRow className="border-stone-200 hover:bg-transparent">
                  <TableHead className="w-[120px] font-semibold text-stone-600">Tanggal</TableHead>
                  <TableHead className="font-semibold text-stone-600">Nama</TableHead>
                  <TableHead className="font-semibold text-stone-600">Umur</TableHead>
                  <TableHead className="font-semibold text-stone-600">Pendidikan</TableHead>
                  <TableHead className="font-semibold text-stone-600">Alasan Utama</TableHead>
                  <TableHead className="text-right font-semibold text-stone-600">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {responses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-16 text-stone-500">
                      Belum ada data respons.
                    </TableCell>
                  </TableRow>
                ) : (
                  responses.map((response) => (
                    <TableRow key={response.id} className="group border-stone-100 hover:bg-stone-50 transition-colors">
                      <TableCell className="whitespace-nowrap text-stone-500 text-sm">
                        {new Date(response.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </TableCell>
                      <TableCell className="font-medium text-stone-900">{response.name}</TableCell>
                      <TableCell className="text-stone-600">{response.age}</TableCell>
                      <TableCell className="uppercase text-xs font-bold tracking-wider text-stone-500 bg-stone-100 px-2 py-1 rounded-md inline-block mt-3">{response.education_level}</TableCell>
                      <TableCell className="capitalize max-w-[200px] truncate text-stone-600" title={response.primary_reason.replace(/_/g, ' ')}>
                        {response.primary_reason.replace(/_/g, ' ')}
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="rounded-xl border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-100">
                              <Eye className="w-4 h-4 mr-2" />
                              Detail
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] p-8">
                            <DialogHeader className="mb-6">
                              <DialogTitle className="font-serif text-3xl text-stone-900">Detail Respons</DialogTitle>
                              <DialogDescription className="text-stone-500 text-base">
                                Disubmit pada {new Date(response.created_at).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })}
                              </DialogDescription>
                            </DialogHeader>
                            
                            {selectedResponse && (
                              <div className="grid gap-8">
                                <div className="grid grid-cols-2 gap-6 bg-stone-50 p-6 rounded-2xl border border-stone-100">
                                  <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">Nama</p>
                                    <p className="text-lg font-semibold text-stone-900">{selectedResponse.name}</p>
                                  </div>
                                  <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">Umur</p>
                                    <p className="text-lg font-semibold text-stone-900">{selectedResponse.age} Tahun</p>
                                  </div>
                                  <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">Pendidikan</p>
                                    <p className="text-lg font-semibold text-stone-900 uppercase">{selectedResponse.education_level}</p>
                                  </div>
                                  <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">Pengeluaran</p>
                                    <p className="text-lg font-semibold text-stone-900 capitalize">{selectedResponse.average_spending.replace(/_/g, ' ')}</p>
                                  </div>
                                </div>

                                <div className="space-y-4">
                                  <h4 className="font-serif text-xl text-stone-900 border-b border-stone-100 pb-2">Kebiasaan &amp; Preferensi</h4>
                                  <div className="grid gap-4 bg-white">
                                    <div className="grid grid-cols-3 gap-4 items-center">
                                      <span className="text-sm font-medium text-stone-500">Frekuensi Kunjungan</span>
                                      <span className="col-span-2 text-base font-semibold text-stone-900 capitalize bg-stone-50 px-3 py-2 rounded-lg">{selectedResponse.visit_frequency.replace(/_/g, ' ')}</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 items-center">
                                      <span className="text-sm font-medium text-stone-500">Alasan Utama</span>
                                      <span className="col-span-2 text-base font-semibold text-stone-900 capitalize bg-stone-50 px-3 py-2 rounded-lg">{selectedResponse.primary_reason.replace(/_/g, ' ')}</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 items-center">
                                      <span className="text-sm font-medium text-stone-500">Suasana Disukai</span>
                                      <span className="col-span-2 text-base font-semibold text-stone-900 capitalize bg-stone-50 px-3 py-2 rounded-lg">{selectedResponse.preferred_ambience.replace(/_/g, ' ')}</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-4">
                                  <h4 className="font-serif text-xl text-stone-900 border-b border-stone-100 pb-2">Persepsi Produktivitas</h4>
                                  <div className="grid gap-4">
                                    <div className="grid grid-cols-3 gap-4 items-center">
                                      <span className="text-sm font-medium text-stone-500">Fokus di Kafe</span>
                                      <span className="col-span-2 text-base font-semibold text-stone-900 capitalize bg-stone-50 px-3 py-2 rounded-lg">{selectedResponse.focus_in_cafe.replace(/_/g, ' ')}</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 items-center">
                                      <span className="text-sm font-medium text-stone-500">Motivasi Kopi</span>
                                      <span className="col-span-2 text-base font-semibold text-stone-900 capitalize bg-stone-50 px-3 py-2 rounded-lg">{selectedResponse.coffee_motivation.replace(/_/g, ' ')}</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 items-center">
                                      <span className="text-sm font-medium text-stone-500">Masuk &quot;Zona&quot;</span>
                                      <span className="col-span-2 text-base font-semibold text-stone-900 capitalize bg-stone-50 px-3 py-2 rounded-lg">{selectedResponse.ambience_zone.replace(/_/g, ' ')}</span>
                                    </div>
                                  </div>
                                </div>

                                {selectedResponse.additional_comments && (
                                  <div className="space-y-3">
                                    <h4 className="font-serif text-xl text-stone-900">Komentar Tambahan</h4>
                                    <div className="bg-stone-100 p-5 rounded-2xl text-base text-stone-700 italic border border-stone-200 leading-relaxed">
                                      &quot;{selectedResponse.additional_comments}&quot;
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  )
}
