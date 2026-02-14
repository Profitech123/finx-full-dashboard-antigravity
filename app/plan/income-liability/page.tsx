import { IncomeLiabilityForm } from "@/components/plan/income-liability-form"

export default function IncomeLiabilityPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <IncomeLiabilityForm />
        </div>
      </div>
    </div>
  )
}
