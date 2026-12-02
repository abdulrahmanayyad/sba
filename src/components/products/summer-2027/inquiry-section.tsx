import { useState, useEffect } from "react";
import { Send, CheckCircle2, AlertCircle, FileText, MessageSquare, Phone, Building, User, Mail, Globe } from "lucide-react";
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
      const trimmedCompany = form.company.trim();
      const res = await submitCentralForm({
        formType: "garment_b2b",
        formTitleEn: "Summer 2027 Commercial Quotation Request",
        formTitleAr: "طلب تسعير تجاري - تشكيلة صيف 2027",
        sector: "garment",
        applicant: {
          fullName: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          ...(trimmedCompany ? { company: trimmedCompany } : {}),
          country: form.country,
        },
        details: {
          inquiryType: form.inquiryType,
          targetSkuOrCollection: form.sku || "Full Summer 2027 Collection",
          estimatedQuantity: form.estimatedQuantity,
          message: form.message.trim(),
          collection: "Summer 2027",
        },
        ...(prefilledProduct
          ? {
              modelMeta: {
                code: prefilledProduct.sku,
                image: prefilledProduct.image,
                category: prefilledProduct.categoryEn,
                subcategory: prefilledProduct.typeEn,
                fabric: prefilledProduct.fabricEn,
                moq: prefilledProduct.plannedQuantity,
              },
            }
          : {}),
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
    <section id="inquiry-section" className="py-16 md:py-24 bg-background text-foreground">
      <div className="site-container">
        {/* Section Header — Centered, site-wide eyebrow style */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3.5 py-1 text-xs font-bold tracking-wide text-foreground backdrop-blur-md mb-4">
            <span className="size-1.5 rounded-full bg-brand-orange animate-pulse" />
            <span>{ar ? "بوابة التوريد والتعاقد الرسمي" : "Official B2B Procurement Portal"}</span>
          </div>
          <h2 className="w-full text-center font-head text-3xl sm:text-4xl font-bold text-foreground mb-3">
            {ar ? "طلب تسعير جملة وتوريد" : "Wholesale & Supply Quotation Request"}
          </h2>
          <p className="w-full text-center text-muted-foreground text-sm sm:text-base leading-relaxed lg:whitespace-nowrap">
            {ar
              ? "استقبل عروض الأسعار التجارية، وتفاصيل تسليم الكميات والدفعات، وجداول المقاسات المعتمدة مباشرة من الإدارة المختصة."
              : "Receive commercial quotations, batch delivery details, and approved size charts directly from the dedicated department."}
          </p>
        </div>

        {/* Success Confirmation Card */}
        {submissionResult ? (
          <div className="p-8 sm:p-10 rounded-3xl bg-background/85 border border-brand-green/40 text-center shadow-xl backdrop-blur-xl">
            <div className="w-16 h-16 rounded-2xl bg-brand-green/10 text-brand-green flex items-center justify-center mx-auto mb-4 border border-brand-green/25">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="text-2xl font-bold text-foreground mb-2">
              {ar ? "تم تسجيل طلب عرض السعر بنجاح" : "Quotation Request Successfully Registered"}
            </h3>

            <p className="text-muted-foreground text-sm mb-6 max-w-lg mx-auto">
              {ar
                ? "تم تسجيل طلبكم رسمياً وتوجيهه إلى فريق التعاقدات بقطاع الملابس الجاهزة. سيتم مراجعة الكميات ومواصفات الموديل والتواصل معكم."
                : "Your dossier has been officially registered in our central ERP. Our garment commercial specialist will review requirements and reach out promptly."}
            </p>

            {/* Reference Badge */}
            <div className="inline-block p-4 rounded-2xl bg-secondary/60 border border-border mb-8">
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                {ar ? "الرقم المرجعي المعتمد للطلب:" : "Official Reference Code:"}
              </div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-brand-green tracking-wider">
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
                  className="w-full sm:w-auto py-3.5 px-6 rounded-full bg-brand-green hover:bg-brand-orange text-white font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{ar ? "متابعة فورية عبر واتساب الإدارة" : "Follow Up via Official WhatsApp"}</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto py-3.5 px-6 rounded-full bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-sm transition-colors cursor-pointer"
              >
                {ar ? "إرسال استفسار أو موديل آخر" : "Submit Another Inquiry"}
              </button>
            </div>
          </div>
        ) : (
          /* The Interactive Form — Natural site-wide colors */
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-10 rounded-3xl bg-secondary/30 dark:bg-stone-900/70 border border-border/80 shadow-lg backdrop-blur-xl"
          >
            {/* Error Message */}
            {errorMsg && (
              <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs sm:text-sm flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Prefilled Product Pill Alert */}
            {prefilledProduct && (
              <div className="mb-6 p-3.5 rounded-xl bg-brand-green/10 border border-brand-green/30 text-foreground text-xs sm:text-sm flex items-center justify-between">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold">{ar ? "الموديل المحدد:" : "Selected Style:"}</span>
                  <span className="font-mono bg-brand-green px-2 py-0.5 rounded text-white font-bold">
                    {prefilledProduct.sku}
                  </span>
                  <span>— {ar ? prefilledProduct.nameAr : prefilledProduct.nameEn}</span>
                </div>
                {onClearPrefilled && (
                  <button
                    type="button"
                    onClick={onClearPrefilled}
                    className="text-xs text-muted-foreground hover:text-foreground underline cursor-pointer"
                  >
                    {ar ? "إلغاء التحديد" : "Clear"}
                  </button>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-brand-green" />
                  <span>{ar ? "الاسم الكامل *" : "Full Name *"}</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={ar ? "مثال: عبد الرحمن عياد" : "e.g. Abdulrahman Ayyad"}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-brand-green" />
                  <span>{ar ? "اسم الشركة / المتجر" : "Company / Store Name"}</span>
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder={ar ? "شركة أو متجر ملابس" : "Retail Brand / Distributor"}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-brand-green" />
                  <span>{ar ? "البريد الإلكتروني *" : "Email Address *"}</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="contact@business.com"
                  className="w-full py-2.5 px-3.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
                />
              </div>

              {/* Phone / WhatsApp */}
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-brand-green" />
                  <span>{ar ? "رقم الهاتف / الواتساب *" : "Phone / WhatsApp *"}</span>
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+20 100 000 0000 / +966 50 000 0000"
                  className="w-full py-2.5 px-3.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
                />
              </div>

              {/* Country */}
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-brand-green" />
                  <span>{ar ? "دولة التوريد المستهدفة:" : "Destination Country:"}</span>
                </label>
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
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
                <label className="block text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-brand-green" />
                  <span>{ar ? "طبيعة الطلب:" : "Inquiry Nature:"}</span>
                </label>
                <select
                  value={form.inquiryType}
                  onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
                >
                  <option value="wholesale_b2b">{ar ? "تجارة جملة B2B (محلات وموزعون)" : "Wholesale B2B Distribution"}</option>
                  <option value="manufacturing_contract">{ar ? "تصنيع تعاقدي خاص (Private Label)" : "Private Label Manufacturing"}</option>
                  <option value="sample_batch">{ar ? "طلب دفعة عينات معتمدة" : "Pre-Production Sample Run"}</option>
                  <option value="export_inquiry">{ar ? "عقود توريد وتصدير إقليمي" : "Regional Export Distribution"}</option>
                </select>
              </div>

              {/* Target SKU or Collection */}
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  {ar ? "كود الموديل أو القسم المطلوب:" : "Product SKU or Segment:"}
                </label>
                <input
                  type="text"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  placeholder={ar ? "مثال: W-001 أو تشكيلة البيجامات كاملة" : "e.g. W-001 or Full Pajama Segment"}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
                />
              </div>

              {/* Estimated Quantity */}
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  {ar ? "الكمية التقديرية المطلوبة (الحد الأدنى 200 قطعة):" : "Estimated Quantity (Min. 200 Pcs):"}
                </label>
                <input
                  type="text"
                  value={form.estimatedQuantity}
                  onChange={(e) => setForm({ ...form, estimatedQuantity: e.target.value })}
                  placeholder="200, 500, 1000, 20000..."
                  className="w-full py-2.5 px-3.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green font-mono"
                />
              </div>
            </div>

            {/* Message / Specifications */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-foreground mb-1.5">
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
                className="w-full p-3.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-8 rounded-full bg-brand-green hover:bg-brand-orange disabled:bg-muted text-white font-bold text-base transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>
                {isSubmitting
                  ? ar
                    ? "جاري تسجيل الطلب وإصدار الكود المرجعي..."
                    : "Registering Commercial Dossier..."
                  : ar
                  ? "إرسال طلب عرض السعر الرسمي"
                  : "Submit Official Quotation Request"}
              </span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
