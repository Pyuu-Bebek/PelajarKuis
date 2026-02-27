"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { motion } from "motion/react"
import { Coffee, CheckCircle2, Loader2, ArrowRight, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { supabase } from "@/lib/supabase"

const formSchema = z.object({
  name: z.string().min(2, "Nama harus diisi minimal 2 karakter"),
  age: z.string().min(1, "Umur harus diisi").refine((val) => !isNaN(Number(val)) && Number(val) >= 10 && Number(val) <= 100, "Umur harus antara 10 dan 100 tahun"),
  education_level: z.string().min(1, "Pilih tingkat pendidikan"),
  visit_frequency: z.string().min(1, "Pilih frekuensi kunjungan"),
  primary_reason: z.string().min(1, "Pilih alasan utama"),
  preferred_ambience: z.string().min(1, "Pilih suasana yang disukai"),
  average_spending: z.string().min(1, "Pilih rata-rata pengeluaran"),
  focus_in_cafe: z.string().min(1, "Pilih tingkat persetujuan Anda"),
  coffee_motivation: z.string().min(1, "Pilih tingkat persetujuan Anda"),
  ambience_zone: z.string().min(1, "Pilih tingkat persetujuan Anda"),
  additional_comments: z.string().optional(),
})

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      age: "",
      education_level: "",
      visit_frequency: "",
      primary_reason: "",
      preferred_ambience: "",
      average_spending: "",
      focus_in_cafe: "",
      coffee_motivation: "",
      ambience_zone: "",
      additional_comments: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    try {
      const payload = {
        ...values,
        age: Number(values.age)
      }

      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL === "https://placeholder.supabase.co") {
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSuccess(true)
        return
      }

      const { error } = await supabase.from('survey_responses').insert([payload])
      if (error) throw error
      setIsSuccess(true)
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("Terjadi kesalahan saat mengirim data. Silakan coba lagi.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[2rem] shadow-xl shadow-stone-200/50 border border-stone-100 p-10 text-center"
        >
          <div className="w-20 h-20 bg-stone-900 text-stone-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-stone-900/20">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="font-serif text-3xl font-medium text-stone-900 mb-3">Terima Kasih!</h2>
          <p className="text-stone-500 mb-10 leading-relaxed">
            Tanggapan Anda sangat berharga untuk penelitian kami mengenai produktivitas pelajar di kafe.
          </p>
          <Button 
            onClick={() => { form.reset(); setIsSuccess(false) }}
            className="w-full h-14 rounded-xl text-base bg-stone-100 text-stone-900 hover:bg-stone-200 border-0"
            variant="outline"
          >
            Isi Kuisioner Lagi
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <main className="min-h-screen flex flex-col lg:flex-row bg-stone-50">
      {/* Left Pane - Editorial Hero */}
      <div className="lg:w-2/5 bg-stone-900 text-stone-50 p-8 lg:p-16 flex flex-col justify-between relative overflow-hidden lg:sticky lg:top-0 lg:h-screen">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-stone-700 via-stone-900 to-black"></div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-stone-800/50 backdrop-blur-md border border-stone-700/50 text-stone-200 mb-8">
            <Coffee className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-5xl lg:text-7xl leading-[1.1] tracking-tight mb-6">
            The Cafe<br />Effect.
          </h1>
          <p className="text-lg lg:text-xl text-stone-400 max-w-md font-light leading-relaxed">
            Mengeksplorasi bagaimana suasana, kopi, dan lingkungan membentuk fokus dan produktivitas kita.
          </p>
        </div>

        <div className="relative z-10 mt-12 lg:mt-0">
          <div className="flex items-center gap-3 text-sm font-medium tracking-widest uppercase text-stone-500">
            <Sparkles className="w-4 h-4" />
            <span>Survei Produktivitas 2026</span>
          </div>
        </div>
      </div>

      {/* Right Pane - Form */}
      <div className="lg:w-3/5 p-6 lg:p-16 xl:p-24 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <div className="mb-10">
            <h2 className="text-2xl font-semibold text-stone-900 mb-2">Mulai Survei</h2>
            <p className="text-stone-500">Isi data di bawah ini dengan jujur sesuai pengalaman Anda.</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
              
              {/* Section 1 */}
              <div className="space-y-8 bg-white p-8 rounded-[2rem] shadow-sm border border-stone-100">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="font-serif text-2xl text-stone-900">Profil Responden</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-2">
                        <FormLabel className="text-stone-700">Nama Lengkap / Panggilan</FormLabel>
                        <FormControl>
                          <Input className="h-12 rounded-xl border-stone-200 bg-stone-50/50 focus-visible:ring-stone-900" placeholder="Masukkan nama Anda" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-stone-700">Umur</FormLabel>
                        <FormControl>
                          <Input className="h-12 rounded-xl border-stone-200 bg-stone-50/50 focus-visible:ring-stone-900" type="number" placeholder="Contoh: 20" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="education_level"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-stone-700">Tingkat Pendidikan</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl border-stone-200 bg-stone-50/50 focus:ring-stone-900">
                              <SelectValue placeholder="Pilih tingkat pendidikan" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="rounded-xl">
                            <SelectItem value="smp">SMP / Sederajat</SelectItem>
                            <SelectItem value="sma">SMA / Sederajat</SelectItem>
                            <SelectItem value="d3">Diploma (D3/D4)</SelectItem>
                            <SelectItem value="s1">Sarjana (S1)</SelectItem>
                            <SelectItem value="s2">Pascasarjana (S2/S3)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Section 2 */}
              <div className="space-y-8 bg-white p-8 rounded-[2rem] shadow-sm border border-stone-100">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="font-serif text-2xl text-stone-900">Kebiasaan Kunjungan</h3>
                </div>

                <FormField
                  control={form.control}
                  name="visit_frequency"
                  render={({ field }) => (
                    <FormItem className="space-y-4">
                      <FormLabel className="text-stone-700 text-base">Seberapa sering Anda mengunjungi kafe untuk belajar/bekerja?</FormLabel>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid gap-3">
                          {[
                            { value: "setiap_hari", label: "Setiap hari" },
                            { value: "beberapa_kali_seminggu", label: "Beberapa kali seminggu" },
                            { value: "sekali_seminggu", label: "Sekali seminggu" },
                            { value: "jarang", label: "Jarang (Hanya saat ada tugas besar)" }
                          ].map((opt) => (
                            <FormItem key={opt.value} className="flex items-center space-x-3 space-y-0 p-4 rounded-xl border border-stone-200 hover:bg-stone-50 transition-colors cursor-pointer has-[:checked]:border-stone-900 has-[:checked]:bg-stone-50">
                              <FormControl>
                                <RadioGroupItem value={opt.value} className="text-stone-900 border-stone-300" />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer w-full text-stone-700">{opt.label}</FormLabel>
                            </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="primary_reason"
                  render={({ field }) => (
                    <FormItem className="space-y-4">
                      <FormLabel className="text-stone-700 text-base">Apa alasan utama Anda lebih memilih kafe dibanding rumah/perpustakaan?</FormLabel>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid gap-3">
                          {[
                            { value: "wifi_colokan", label: "Koneksi Wi-Fi yang andal & ketersediaan colokan listrik" },
                            { value: "suasana_tenang", label: "Suasana yang menenangkan" },
                            { value: "white_noise", label: "Sedikit kebisingan yang merangsang (white noise)" },
                            { value: "makanan_minuman", label: "Akses mudah ke makanan dan minuman" },
                            { value: "sosial", label: "Elemen sosial (bertemu teman / kerja kelompok)" },
                            { value: "hindari_gangguan", label: "Menghindari gangguan di rumah" }
                          ].map((opt) => (
                            <FormItem key={opt.value} className="flex items-center space-x-3 space-y-0 p-4 rounded-xl border border-stone-200 hover:bg-stone-50 transition-colors cursor-pointer has-[:checked]:border-stone-900 has-[:checked]:bg-stone-50">
                              <FormControl>
                                <RadioGroupItem value={opt.value} className="text-stone-900 border-stone-300" />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer w-full text-stone-700">{opt.label}</FormLabel>
                            </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="preferred_ambience"
                  render={({ field }) => (
                    <FormItem className="space-y-4">
                      <FormLabel className="text-stone-700 text-base">Suasana kafe seperti apa yang paling mendukung produktivitas Anda?</FormLabel>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid gap-3">
                          {[
                            { value: "tenang", label: "Tenang dan sepi (seperti perpustakaan)" },
                            { value: "sedang", label: "Ada sedikit keramaian (white noise) dan musik pelan" },
                            { value: "ramai", label: "Ramai dan hidup (banyak orang mengobrol)" }
                          ].map((opt) => (
                            <FormItem key={opt.value} className="flex items-center space-x-3 space-y-0 p-4 rounded-xl border border-stone-200 hover:bg-stone-50 transition-colors cursor-pointer has-[:checked]:border-stone-900 has-[:checked]:bg-stone-50">
                              <FormControl>
                                <RadioGroupItem value={opt.value} className="text-stone-900 border-stone-300" />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer w-full text-stone-700">{opt.label}</FormLabel>
                            </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="average_spending"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-stone-700">Rata-rata pengeluaran Anda untuk sekali kunjungan?</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12 rounded-xl border-stone-200 bg-stone-50/50 focus:ring-stone-900">
                            <SelectValue placeholder="Pilih rentang pengeluaran" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="under_25k">&lt; Rp 25.000</SelectItem>
                          <SelectItem value="25k_50k">Rp 25.000 - Rp 50.000</SelectItem>
                          <SelectItem value="50k_100k">Rp 50.000 - Rp 100.000</SelectItem>
                          <SelectItem value="above_100k">&gt; Rp 100.000</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Section 3 */}
              <div className="space-y-8 bg-white p-8 rounded-[2rem] shadow-sm border border-stone-100">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="font-serif text-2xl text-stone-900">Persepsi Produktivitas</h3>
                  <p className="text-sm text-stone-500 mt-1">Seberapa setuju Anda dengan pernyataan berikut?</p>
                </div>

                {[
                  { name: "focus_in_cafe", label: "Saya merasa lebih fokus saat bekerja di kafe dibandingkan di rumah" },
                  { name: "coffee_motivation", label: "Ketersediaan kopi atau minuman lain di kafe meningkatkan motivasi saya" },
                  { name: "ambience_zone", label: "Suasana di kafe membantu saya masuk ke dalam 'zona' kerja" }
                ].map((question) => (
                  <FormField
                    key={question.name}
                    control={form.control}
                    name={question.name as any}
                    render={({ field }) => (
                      <FormItem className="space-y-4 bg-stone-50/50 p-6 rounded-2xl border border-stone-100">
                        <FormLabel className="text-base font-medium text-stone-800">&quot;{question.label}&quot;</FormLabel>
                        <FormControl>
                          <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
                            {[
                              { value: "sangat_tidak_setuju", label: "Sangat Tidak Setuju" },
                              { value: "tidak_setuju", label: "Tidak Setuju" },
                              { value: "netral", label: "Netral" },
                              { value: "setuju", label: "Setuju" },
                              { value: "sangat_setuju", label: "Sangat Setuju" },
                            ].map((option) => (
                              <FormItem key={option.value} className="flex flex-col items-center justify-between space-y-3 bg-white p-4 rounded-xl border border-stone-200 shadow-sm hover:border-stone-300 transition-colors cursor-pointer has-[:checked]:border-stone-900 has-[:checked]:ring-1 has-[:checked]:ring-stone-900">
                                <FormControl>
                                  <RadioGroupItem value={option.value} className="sr-only" />
                                </FormControl>
                                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${field.value === option.value ? 'border-stone-900 bg-stone-900' : 'border-stone-300'}`}>
                                  {field.value === option.value && <div className="w-2 h-2 bg-white rounded-full" />}
                                </div>
                                <FormLabel className="font-medium text-xs text-center cursor-pointer w-full text-stone-600 leading-tight">{option.label}</FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              </div>

              {/* Section 4 */}
              <div className="space-y-8 bg-white p-8 rounded-[2rem] shadow-sm border border-stone-100">
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="font-serif text-2xl text-stone-900">Komentar Tambahan</h3>
                </div>

                <FormField
                  control={form.control}
                  name="additional_comments"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-stone-700">Ada komentar tambahan mengenai pengalaman Anda belajar di kafe?</FormLabel>
                      <FormDescription className="text-stone-500">Opsional. Ceritakan hal lain yang menurut Anda menarik.</FormDescription>
                      <FormControl>
                        <Textarea 
                          placeholder="Ketik komentar Anda di sini..." 
                          className="resize-none min-h-[120px] rounded-xl border-stone-200 bg-stone-50/50 focus-visible:ring-stone-900 mt-2" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" className="w-full h-14 text-lg rounded-2xl bg-stone-900 hover:bg-stone-800 text-white shadow-xl shadow-stone-900/20 transition-all" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                    Mengirim...
                  </>
                ) : (
                  <>
                    Kirim Tanggapan
                    <ArrowRight className="ml-2 h-6 w-6" />
                  </>
                )}
              </Button>
            </form>
          </Form>
          
          <p className="text-center text-sm text-stone-400 mt-12 font-medium">
            Data Anda dijamin kerahasiaannya dan hanya digunakan untuk keperluan riset.
          </p>
        </motion.div>
      </div>
    </main>
  )
}
