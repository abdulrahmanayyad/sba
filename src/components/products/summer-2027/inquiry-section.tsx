import { useState, useEffect } from "react";
import { Send, CheckCircle2, AlertCircle, FileText, MessageSquare, Phone, Building, User, Mail, Globe, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";
import { submitCentralForm } from "@/lib/central-form-dispatch";
import type { Summer2027Product } from "@/data/summer-2027-collection";

interface InquirySectionProps {
  prefilledProduct?: Summer2027Product | null;
  onClearPrefilled?: () => void;
}

export function InquirySection({ prefilledProduct, onClearPrefilled }: InquirySectionProps) {
  const { language } = useLanguage();
  const ar = language === "AR";

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "Egypt",
    inquiryType: "wholesale_b2b",
    sku: "",
    estimatedQuantity: "200",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<{
    referenceCode: string;
    whatsappUrl?: string;
  } | null>(null);

  // Sync prefilled product
  useEffect(() => {
    if (prefilledProduct) {
      setForm((prev) => ({
        ...prev,
        sku: `${prefilledProduct.sku} - ${ar ? prefilledProduct.nameAr : prefilledProduct.nameEn}`,
        estimatedQuantity: String(prefilledProduct.plannedQuantity),
        message: ar
          ? `نود الاستفسار عن توريد الموديل كود (${prefilledProduct.sku}) من تشكيلة صيف 2027، المصنوع من خامة (${prefilledProduct.fabricAr}). يرجى تزويدنا بجدول المقاسات والألوان وتفاصيل التعاقد.`
          : `We would like to request an official wholesale quotation for model SKU (${prefilledProduct.sku}) from the Summer 2027 Collection tailored in (${prefilledProduct.fabricEn}). Please provide available colorways, size specs, and contract terms.`,
      }));
    }
  }, [prefilledProduct, ar]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Validation
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setErrorMsg(
        ar
          ? "يرجى إكمال جميع الحقول الإلزامية (الاسم، البريد الإلكتروني، رقم الهاتف/الواتساب)."
          : "Please fill in all required fields (Name, Email, and Phone/WhatsApp)."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitCentralForm({
        formType: "garment_b2b",
        formTitleEn: "Summer 2027 Commercial Quotation Request",
        formTitleAr: "طلب تسعير تجاري - تشكيلة صيف 2027",
        sector: "garment",
        applicant: {
          fullName: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          company: form.company.trim() || undefined,
          country: form.country,
        },
        details: {
          inquiryType: form.inquiryType,
          targetSkuOrCollection: form.sku || "Full Summer 2027 Collection",
          estimatedQuantity: form.estimatedQuantity,
          message: form.message.trim(),
          collection: "Summer 2027",
        },
        modelMeta: prefilledProduct
          ? {
              code: prefilledProduct.sku,
              image: prefilledProduct.image,
              category: prefilledProduct.categoryEn,
              subcategory: prefilledProduct.typeEn,
              fabric: prefilledProduct.fabricEn,
              moq: prefilledProduct.plannedQuantity,
            }
          : undefined,
      });

      if (res && res.success) {
        setSubmissionResult({
          referenceCode: res.referenceCode,
          whatsappUrl: res.whatsappUrl,
        });
      } else {
        throw new Error(ar ? "تعذر تأكيد حفظ الطلب في النظام المركزي" : "Failed to record inquiry in central dispatch");
      }
    } catch (err: unknown) {
      console.error("[Summer2027Inquiry] Error submitting:", err);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : ar
          ? "حدث خطأ غير متوقع أثناء إرسال الطلب. يرجى المحاولة مرة أخرى."
          : "An unexpected error occurred. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setForm({
      name: "",
      company: "",
      email: "",
      phone: "",
      country: "Egypt",
      inquiryType: "wholesale_b2b",
      sku: "",
      estimatedQuantity: "200",
      message: "",
    });
    if (onClearPrefilled) onClearPrefilled();
  };

  return (
    <section id="inquiry-section" className="py-16 md:py-24 bg-stone-900 text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#d6b185_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{ar ? "بوابة التوريد والتعاقد الرسمي" : "Official B2B Procurement Portal"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            {ar ? "طلب تسعير جملة وتوريد لمجموعة صيف 2027" : "Request Summer 2027 Wholesale Quotation"}
          </h2>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {ar
              ? "استقبل عروض أسعار تجارية رسمية، وتفاصيل تسليم دفعات الـ 200 قطعة، وجداول المقاسات المعتمدة مباشرة من إدارة قطاع الملابس الجاهزة."
              : "Direct commercial procurement for apparel distributors, retail chains, and private-label partners across Egypt, Saudi Arabia, and regional export corridors."}
          </p>
        </div>

        {/* Success Confirmation Card */}
        {submissionResult ? (
          <div className="p-8 sm:p-10 rounded-3xl bg-stone-800/90 border border-amber-500/40 text-center shadow-2xl backdrop-blur-md">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">
              {ar ? "تم تسجيل طلب عرض السعر بنجاح" : "Quotation Request Successfully Registered"}
            </h3>

            <p className="text-stone-300 text-sm mb-6 max-w-lg mx-auto">
              {ar
                ? "تم تسجيل طلبكم رسمياً وتوجيهه إلى فريق التعاقدات بقطاع الملابس الجاهزة. سيتم مراجعة الكميات ومواصفات الموديل والتواصل معكم."
                : "Your dossier has been officially registered in our central ERP. Our garment commercial specialist will review requirements and reach out promptly."}
            </p>

            {/* Reference Badge */}
            <div className="inline-block p-4 rounded-2xl bg-stone-900/90 border border-stone-700 mb-8">
              <div className="text-xs text-stone-400 uppercase tracking-wider mb-1">
                {ar ? "الرقم المرجعي المعتمد للطلب:" : "Official Reference Code:"}
              </div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-amber-400 tracking-wider">
                {submissionResult.referenceCode}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {submissionResult.whatsappUrl && (
                <a
                  href={submissionResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{ar ? "متابعة فورية عبر واتساب الإدارة" : "Follow Up via Official WhatsApp"}</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto py-3.5 px-6 rounded-xl bg-stone-700 hover:bg-stone-600 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                {ar ? "إرسال استفسار أو موديل آخر" : "Submit Another Inquiry"}
              </button>
            </div>
          </div>
        ) : (
          /* The Interactive Form */
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-10 rounded-3xl bg-stone-800/80 border border-stone-700/80 shadow-2xl backdrop-blur-md"
          >
            {/* Error Message */}
            {errorMsg && (
              <div className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs sm:text-sm flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Prefilled Product Pill Alert */}
            {prefilledProduct && (
              <div className="mb-6 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold">{ar ? "الموديل المحدد:" : "Selected Style:"}</span>
                  <span className="font-mono bg-stone-900 px-2 py-0.5 rounded text-white font-bold">
                    {prefilledProduct.sku}
                  </span>
                  <span>— {ar ? prefilledProduct.nameAr : prefilledProduct.nameEn}</span>
                </div>
                {onClearPrefilled && (
                  <button
                    type="button"
                    onClick={onClearPrefilled}
                    className="text-xs text-stone-400 hover:text-white underline cursor-pointer"
                  >
                    {ar ? "إلغاء التحديد" : "Clear"}
                  </button>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>{ar ? "الاسم الكامل *" : "Full Name *"}</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={ar ? "مثال: عبد الرحمن إياد" : "e.g. John Smith"}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-amber-400" />
                  <span>{ar ? "اسم الشركة / المتجر" : "Company / Store Name"}</span>
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder={ar ? "شركة أو متجر ملابس" : "Retail Brand / Distributor"}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                  <span>{ar ? "البريد الإلكتروني *" : "Email Address *"}</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="contact@business.com"
                  className="w-full py-2.5 px-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              {/* Phone / WhatsApp */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>{ar ? "رقم الهاتف / الواتساب *" : "Phone / WhatsApp *"}</span>
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+20 100 000 0000 / +966 50 000 0000"
                  className="w-full py-2.5 px-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              {/* Country */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-amber-400" />
                  <span>{ar ? "دولة التوريد المستهدفة:" : "Destination Country:"}</span>
                </label>
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                >
                  <option value="Egypt">{ar ? "جمهورية مصر العربية" : "Egypt"}</option>
                  <option value="Saudi Arabia">{ar ? "المملكة العربية السعودية" : "Saudi Arabia"}</option>
                  <option value="UAE">{ar ? "الإمارات العربية المتحدة" : "United Arab Emirates"}</option>
                  <option value="Kuwait">{ar ? "دولة الكويت" : "Kuwait"}</option>
                  <option value="Qatar">{ar ? "دولة قطر" : "Qatar"}</option>
                  <option value="Other">{ar ? "دولة أخرى (تصدير دولي)" : "Other (International Export)"}</option>
                </select>
              </div>

              {/* Inquiry Type */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>{ar ? "طبيعة الطلب:" : "Inquiry Nature:"}</span>
                </label>
                <select
                  value={form.inquiryType}
                  onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                >
                  <option value="wholesale_b2b">{ar ? "تجارة جملة B2B (محلات وموزعون)" : "Wholesale B2B Distribution"}</option>
                  <option value="manufacturing_contract">{ar ? "تصنيع تعاقدي خاص (Private Label)" : "Private Label Manufacturing"}</option>
                  <option value="sample_batch">{ar ? "طلب دفعة عينات معتمدة" : "Pre-Production Sample Run"}</option>
                  <option value="export_inquiry">{ar ? "عقود توريد وتصدير إقليمي" : "Regional Export Distribution"}</option>
                </select>
              </div>

              {/* Target SKU or Collection */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                  {ar ? "كود الموديل أو القسم المطلوب:" : "Product SKU or Segment:"}
                </label>
                <input
                  type="text"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  placeholder={ar ? "مثال: W-001 أو تشكيلة البيجامات كاملة" : "e.g. W-001 or Full Pajama Segment"}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              {/* Estimated Quantity */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                  {ar ? "الكمية التقديرية المطلوبة (الحد الأدنى 200 قطعة):" : "Estimated Quantity (Min. 200 Pcs):"}
                </label>
                <input
                  type="text"
                  value={form.estimatedQuantity}
                  onChange={(e) => setForm({ ...form, estimatedQuantity: e.target.value })}
                  placeholder="200, 500, 1000, 20000..."
                  className="w-full py-2.5 px-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 font-mono"
                />
              </div>
            </div>

            {/* Message / Specifications */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                {ar ? "ملاحظات إضافية ومواصفات مطلوبة:" : "Additional Specifications & Inquiries:"}
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={
                  ar
                    ? "اكتب أي متطلبات خاصة بخصوص التغليف أو توزيع المقاسات أو الشحن..."
                    : "Add any specific requirements regarding packaging, size distribution, or delivery schedule..."
                }
                className="w-full p-3.5 rounded-xl bg-stone-900/90 border border-stone-700 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-8 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-stone-700 text-stone-950 font-bold text-base transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? (ar ? "جاري تسجيل الطلب وإصدار الكود المرجعي..." : "Registering Commercial Dossier...") : (ar ? "إرسال طلب عرض السعر الرسمي" : "Submit Official Quotation Request")}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
