"use client"

import NovaGatesNavbar from "@/components/nav/navbar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { useActiveTeam } from "@/hooks/use-active-team"
import { api } from "@/trpc/react"
import { ArrowLeft, ArrowRight, Building, Check, CreditCard, Crown, FileText, Settings, Shield } from "lucide-react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { defaultTechLaunchDict } from "@/utils/default-dict"

// Custom CSS for smooth step transitions
const stepTransitionStyles = `
  .step-enter {
    animation: fadeIn 0.3s ease-out forwards;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`
// import HierarchicalTechnologySelector from "@/components/HierarchicalTechnologySelector"

// Credit card type detection
const detectCardType = (number: string) => {
  const cleanNumber = number.replace(/\D/g, "")

  const cardTypes = {
    visa: /^4[0-9]{12}(?:[0-9]{3})?$/,
    mastercard: /^5[1-5][0-9]{14}$/,
    amex: /^3[47][0-9]{13}$/,
    discover: /^6(?:011|5[0-9]{2})[0-9]{12}$/,
    diners: /^3[0689][0-9]{11}$/,
    jcb: /^(?:2131|1800|35\d{3})\d{11}$/,
  }

  for (const [type, regex] of Object.entries(cardTypes)) {
    if (regex.test(cleanNumber)) {
      return type
    }
  }

  // Partial detection for incomplete numbers
  if (cleanNumber.startsWith("4")) return "visa"
  if (cleanNumber.startsWith("5") || cleanNumber.startsWith("2")) return "mastercard"
  if (cleanNumber.startsWith("34") || cleanNumber.startsWith("37")) return "amex"
  if (cleanNumber.startsWith("6")) return "discover"
  if (cleanNumber.startsWith("30") || cleanNumber.startsWith("36") || cleanNumber.startsWith("38")) return "diners"
  if (cleanNumber.startsWith("35")) return "jcb"

  return "unknown"
}

// Format card number with spaces
const formatCardNumber = (value: string) => {
  const cleanValue = value.replace(/\D/g, "")
  const cardType = detectCardType(cleanValue)

  if (cardType === "amex") {
    return cleanValue.replace(/(\d{4})(\d{6})(\d{5})/, "$1 $2 $3")
  } else {
    return cleanValue.replace(/(\d{4})(?=\d)/g, "$1 ")
  }
}

// Format expiry date
const formatExpiryDate = (value: string) => {
  const cleanValue = value.replace(/\D/g, "")
  if (cleanValue.length >= 2) {
    return cleanValue.substring(0, 2) + "/" + cleanValue.substring(2, 4)
  }
  return cleanValue
}

// Card number validation (more flexible for development/testing)
const isValidCardNumber = (number: string) => {
  const cleanNumber = number.replace(/\D/g, "")

  // For development/testing, accept common test card patterns
  // Common test card numbers:
  // - 4242 4242 4242 4242 (Visa)
  // - 4000 0000 0000 0002 (Visa)
  // - 5555 5555 5555 4444 (Mastercard)
  // - 3782 822463 10005 (American Express)

    // For development/testing, be more lenient
  // Accept any card number that has reasonable length and pattern

  // Check if it's a test card number (common test patterns)
  if (cleanNumber.startsWith('4242') || cleanNumber.startsWith('4000') ||
      cleanNumber.startsWith('5555') || cleanNumber.startsWith('3782')) {
    // Test card detected
    return cleanNumber.length >= 13 && cleanNumber.length <= 19
  }

  // For any other card, just check basic length and pattern
  if (cleanNumber.length < 13 || cleanNumber.length > 19) {
    // Invalid length
    return false
  }

  // Accept any card that has valid length and contains only digits
  if (/^\d+$/.test(cleanNumber)) {
    // Card validation passed - basic check
    return true
  }

  // Card validation failed - invalid characters
  return false
}

// Validate expiry date
const isValidExpiryDate = (expiry: string) => {
  const [month, year] = expiry.split("/")
  if (!month || !year || month.length !== 2 || year.length !== 2) return false

  const monthNum = Number.parseInt(month)
  const yearNum = Number.parseInt("20" + year)
  const currentDate = new Date()
  const currentYear = currentDate.getFullYear()
  const currentMonth = currentDate.getMonth() + 1

  if (monthNum < 1 || monthNum > 12) return false
  if (yearNum < currentYear || (yearNum === currentYear && monthNum < currentMonth)) return false

  return true
}

// Validate CVV
const isValidCVV = (cvv: string, cardType: string) => {
  const cleanCVV = cvv.replace(/\D/g, "")
  if (cardType === "amex") {
    return cleanCVV.length === 4
  }
  return cleanCVV.length === 3
}

interface BillingInfo {
  companyName: string
  contactEmail: string
  contactPhone: string
  address: string
  city: string
  country: string
  vatId?: string
  paymentMethod: "card" | "bank" | "invoice"
  billingPlan: "monthly" | "annual"
  cardNumber?: string
  cardExpiry?: string
  cardCvc?: string
  cardName?: string
  acceptTerms: boolean
  // Error states
  cardNameError?: string
  cardNumberError?: string
  cardExpiryError?: string
  cardCvcError?: string
  // Card type for validation
  cardType?: string
}

const steps = [
  {
    title: "",
    content: (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4 text-white">Welcome to Novagates!</h2>
        <p className="text-white/80 mb-6 max-w-2xl mx-auto">
          Start your technology journey with our advanced AI features ready to integrate into your product.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">400+</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">400+ Makeup SKUs</h3>
            <p className="text-sm text-white/70">Comprehensive makeup product database</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">∞</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Unlimited Try-Ons</h3>
            <p className="text-sm text-white/70">No limits on virtual try-on sessions</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">3</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">3 Launcher Templates</h3>
            <p className="text-sm text-white/70">Ready-to-use app launcher designs</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">📊</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Business Insights Dashboard</h3>
            <p className="text-sm text-white/70">Analytics and performance metrics</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Get Started",
    content: (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4 text-white">Ready to Begin?</h2>
        <p className="text-white/80 mb-6 max-w-2xl mx-auto">
          You're all set to start your journey with our premium technology platform.
          Choose your plan and let's get started!
        </p>
        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm p-6 rounded-lg border border-white/20">
          <div className="flex items-center justify-center mb-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <Crown className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Premium Technology Suite</h3>
          <p className="text-sm text-white/70">
            Access to all premium features, unlimited usage, and priority support.
          </p>
        </div>
      </div>
    ),
  },
]

export default function PaymentPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const { activeTeam } = useActiveTeam() // Get active team from context

  // API calls
  const { data: service_plan, isLoading: isLoadingPlans } = api.service_plan.getServicePlan.useQuery()
  const { data: getBillingUser } = api.subscription.getMySubscription.useQuery()
  const { data: featureGroups, isLoading: isLoadingFeatureGroups } = api.service.getService.useQuery()

  const createSubscription = api.subscription.createSubscription.useMutation({
    onSuccess: (res) => {
      setStep(6) // Go to confirmation step
    },
    onError: (err) => {
      // Handle specific error messages
      if (err.message.includes("sudah memiliki langganan aktif")) {
        toast.error("❌ Subscription Failed", {
          description: "You already have an active subscription. Please upgrade your existing plan or wait until it expires.",
        });
      } else if (err.message.includes("NOT_FOUND")) {
        toast.error("❌ Subscription Failed", {
          description: "The selected plan was not found. Please try again or select another plan.",
        });
      } else if (err.message.includes("BAD_REQUEST")) {
        toast.error("❌ Subscription Failed", {
          description: "The entered data is invalid. Please check the information you entered.",
        });
      } else {
        toast.error("❌ Subscription Failed", {
          description: err.message || "An error occurred while creating the subscription. Please try again.",
        });
      }
    },
  })

  // State management
  const [step, setStep] = useState(0)
  const [selectedPlan, setSelectedPlan] = useState<any>(null) // For modal details
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<any>(null) // For checkout
  const [planType, setPlanType] = useState<"prebuilt" | "custom">("prebuilt")
  const [selectedFeatureGroups, setSelectedFeatureGroups] = useState<string[]>([])

  // Hierarchical selection state (removed - using selectedFeatureGroups instead)
  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    companyName: "",
    contactEmail: session?.user?.email || "",
    contactPhone: "",
    address: "",
    city: "",
    country: "",
    vatId: "",
    paymentMethod: "card",
    billingPlan: "monthly",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    cardName: "",
    acceptTerms: false,
    cardType: "unknown",
  })
  const [loading, setLoading] = useState(false)
  const [plans, setPlans] = useState<any[]>([])
  const [expandedPlans, setExpandedPlans] = useState<Set<string>>(new Set())
  const [currentDate, setCurrentDate] = useState<string>("")
  const [nextBillingDates, setNextBillingDates] = useState<{monthly: string, halfAnnual: string, annual: string}>({monthly: "", halfAnnual: "", annual: ""})

  // Toggle plan expansion
  const togglePlanExpansion = (planId: string) => {
    setExpandedPlans(prev => {
      const newSet = new Set(prev)
      if (newSet.has(planId)) {
        newSet.delete(planId)
      } else {
        newSet.add(planId)
      }
      return newSet
    })
  }

  // Card icon display
  const getCardIcon = () => {
    const iconClass = "w-8 h-5"
    switch (billingInfo.cardType) {
      case "visa":
        return (
          <div
            className={`${iconClass} bg-blue-600 text-white rounded flex items-center justify-center text-xs font-bold`}
          >
            VISA
          </div>
        )
      case "mastercard":
        return (
          <div
            className={`${iconClass} bg-red-600 text-white rounded flex items-center justify-center text-xs font-bold`}
          >
            MC
          </div>
        )
      case "amex":
        return (
          <div
            className={`${iconClass} bg-green-600 text-white rounded flex items-center justify-center text-xs font-bold`}
          >
            AMEX
          </div>
        )
      case "discover":
        return (
          <div
            className={`${iconClass} bg-orange-600 text-white rounded flex items-center justify-center text-xs font-bold`}
          >
            DISC
          </div>
        )
      default:
        return <CreditCard className={iconClass} />
    }
  }

  // Card input handlers
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    const cardType = detectCardType(formatted)

    setBillingInfo((prev) => ({
      ...prev,
      cardNumber: formatted,
      cardType: cardType,
      cardNumberError: ""
    }))
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value)
    setBillingInfo((prev) => ({
      ...prev,
      cardExpiry: formatted,
      cardExpiryError: ""
    }))
  }

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "")
    const maxLength = billingInfo.cardType === "amex" ? 4 : 3
    setBillingInfo((prev) => ({
      ...prev,
      cardCvc: value.substring(0, maxLength),
      cardCvcError: ""
    }))
  }

  // Check if user just registered and show success message
  useEffect(() => {
    // Check if user came from registration (check URL params or localStorage)
    const urlParams = new URLSearchParams(window.location.search);
    const fromRegister = urlParams.get('fromRegister');

    if (fromRegister === 'true') {
      // Show success message for new registration
      toast.success("Registration Successful! 🎉", {
        description: "Welcome to TechnoGate! Please select a plan to get started.",
        duration: 5000,
      });

      // Clean up URL parameter
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    }
  }, []);

  // Initialize date values on client side to avoid hydration mismatch
  useEffect(() => {
    const now = Date.now();
    setCurrentDate(new Date().toLocaleDateString());
    setNextBillingDates({
      monthly: new Date(now + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      halfAnnual: new Date(now + 180 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      annual: new Date(now + 365 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    });
  }, []);

  // Transform API data to plans
  useEffect(() => {
    if (service_plan) {
      // Raw service_plan data processed
      const transformedPlans = service_plan.map((plan, index) => ({
        planId: plan.id,
        name: plan.name || "",
        price: Number(plan.price) || 0,
        period: "month",
        popular: index === 1,
        // Include all plan details for modal
        packageType: plan.packageType,
        duration: plan.duration,
        durationType: plan.durationType,
        maxAdmins: plan.maxAdmins,
        maxSKUs: plan.maxSKUs,
        maxTryons: plan.maxTryons,
        maxAnalysis: plan.maxAnalysis,
        maxSimulations: plan.maxSimulations,
        maxLicenses: plan.maxLicenses,
        maxRecommendations: plan.maxRecommendations,
        languages: plan.languages,
        isAddonEnabled: plan.isAddonEnabled,
        addonPrice: plan.addonPrice,
        cycleType: plan.cycleType,
        resetFrequency: plan.resetFrequency,
        requestLimit: plan.requestLimit,
        custom: plan.custom,
        features: plan.planGroups.map((group) => ({
          featureId: group.group.id,
          name: group.group.name,
          isUnlimited: group.isUnlimited,
          limit: group.isUnlimited ? "unlimited" : group.requestLimit?.toString() || "0",
        })),
      }))
      // Transformed plans processed
      setPlans(transformedPlans)
    }
  }, [service_plan])

  const handleNext = () => {
    if (step < 6) {
      setStep(step + 1)
    }
  }

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const handlePlanSelect = (plan: any) => {
    // Plan selected and step updated
    // Set plan for checkout (not for modal)
    setSelectedPlanForCheckout(plan)
    setPlanType("prebuilt")
    setStep(3) // Go to checkout step
    // Step set to 3, plan selected
  }

  const handleCustomPlanSelect = () => {
    setPlanType("custom")
    setSelectedPlan(null)
    setStep(3) // Go to checkout step
  }

  const toggleFeatureGroup = (groupKey: string) => {
    setSelectedFeatureGroups(prev =>
      prev.includes(groupKey)
        ? prev.filter(key => key !== groupKey)
        : [...prev, groupKey]
    )
  }

  const calculateCustomPlanPrice = () => {
    if (!featureGroups || selectedFeatureGroups.length === 0) return 0

    const totalPrice = selectedFeatureGroups.reduce((total, groupKey) => {
      const group = featureGroups.find(g => g.key === groupKey)
      return total + (group?.price || 0)
    }, 0)

    return billingInfo.billingPlan === "annual" ? totalPrice * 10 : totalPrice
  }

  const calculatePrice = () => {
    if (planType === "custom") {
      return calculateCustomPlanPrice()
    }
    if (!selectedPlanForCheckout) return 0

    const basePrice = selectedPlanForCheckout.price

    // For prebuilt plans, price is fixed based on plan duration
    switch (selectedPlanForCheckout.cycleType) {
      case "ONE_TIME":
        return basePrice // Fixed price for one-time plans
      case "MONTHLY":
        return basePrice // Monthly price
      case "HALF_ANNUAL":
        return basePrice // 6-month price (already calculated)
      case "ANNUAL":
        return basePrice // Annual price (already calculated)
      default:
        return basePrice
    }
  }

  const handleSubscribe = async () => {
    if (!billingInfo.acceptTerms) return
    if (planType === "custom" && selectedFeatureGroups.length === 0) return
    if (planType === "prebuilt" && !selectedPlanForCheckout) return

    // Validate credit card if payment method is card
    if (billingInfo.paymentMethod === "card") {
      const errors: Record<string, string> = {}

      // Validate cardholder name
      if (!billingInfo.cardName?.trim()) {
        errors.cardNameError = "Cardholder name is required"
      }

      // Validate card number
      if (!billingInfo.cardNumber) {
        errors.cardNumberError = "Card number is required"
      } else {
        // Validating card number
        const isValid = isValidCardNumber(billingInfo.cardNumber)
        // Card number validation completed
        if (!isValid) {
          errors.cardNumberError = "Invalid card number"
        }
      }

      // Validate expiry date
      if (!billingInfo.cardExpiry) {
        errors.cardExpiryError = "Expiry date is required"
      } else if (!isValidExpiryDate(billingInfo.cardExpiry)) {
        errors.cardExpiryError = "Invalid or expired date"
      }

      // Validate CVC
      if (!billingInfo.cardCvc) {
        errors.cardCvcError = "CVC is required"
      } else if (!isValidCVV(billingInfo.cardCvc, billingInfo.cardType ?? "unknown")) {
        errors.cardCvcError = `CVC must be ${billingInfo.cardType === "amex" ? "4" : "3"} digits`
      }

      // If there are errors, update state and return
      if (Object.keys(errors).length > 0) {
        setBillingInfo(prev => ({ ...prev, ...errors }))
        toast.error("Please fix the errors in your credit card information")
        return
      }
    }

    setLoading(true)
    try {
      let payload: any

      if (planType === "custom") {
        // Custom plan - create with group selections only
        payload = {
          planId: null, // Will be handled by backend for custom plan
          price: calculatePrice(),
          periodInDays: billingInfo.billingPlan === "annual" ? 365 : 30,
          teamId: activeTeam?.id, // Include active team ID
          selections: {
            groups: selectedFeatureGroups.map(key => ({
              key,
              limit: 100
            })),
          },
          billingInfo,
          isCustomPlan: true,
        }
      } else {
        // Prebuilt plan - use actual plan duration
        const periodInDays = selectedPlanForCheckout.duration || 30

        payload = {
          planId: selectedPlanForCheckout.planId,
        price: calculatePrice(),
          periodInDays: periodInDays,
          teamId: activeTeam?.id, // Include active team ID
          selections: {
            groups: selectedPlanForCheckout.planGroups?.map((pg: any) => ({
              key: pg.group.key,
              limit: pg.requestLimit || 100
            })) || [],
          },
        billingInfo,
        }
      }

      // Submitting subscription payload
      await createSubscription.mutateAsync(payload)
      // Note: onSuccess callback will automatically move to step 6
    } catch (error) {
      console.error("Subscription error:", error)
      toast.error("Payment failed", {
        description: "There was an error processing your payment. Please try again.",
      })
    } finally {
      setLoading(false)
    }
  }

  const totalSteps = 2

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: stepTransitionStyles }} />
      <div className="min-h-screen bg-nova-dark relative overflow-hidden">
        {/* Background gradient blur effect */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[1064px] h-[405px] blur-3xl">
          <svg width="1264" height="505" viewBox="0 0 1264 505" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-10">
            <g filter="url(#filter0_f_bg)">
              <path d="M366.125 0L918.385 0L1164 405H100L366.125 0Z" fill="#0074FF" fillOpacity="0.1" />
            </g>
            <defs>
              <filter id="filter0_f_bg" x="0" y="-100" width="1264" height="605" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur" />
              </filter>
            </defs>
          </svg>
        </div>

        <div className="relative z-50">
          <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] pt-16 sm:pt-24 px-4 sm:p-6">
          {/* Background watermark based on step */}
          <div className="absolute inset-0 flex justify-center pointer-events-none">
            <h1 className="font-oxanium text-[80px] sm:text-[120px] md:text-[160px] lg:text-[220px] font-bold bg-gradient-to-r from-gray-800/40 via-blue-900/40 to-gray-800/40 bg-clip-text text-transparent leading-none -z-10">
              {step === 0 ? "Welcome" :
               step === 1 ? "Tutorial" :
               step === 2 ? "Pricing" :
               step === 3 ? "Checkout" :
               step === 4 ? "Payment" :
               step === 5 ? "Review" :
               step === 6 ? "Success" : "Welcome"}
            </h1>
          </div>

        {/* Welcome Steps */}
        {step < 2 && (
          <div className="w-full max-w-5xl mx-auto min-h-[400px] sm:min-h-[600px] flex flex-col justify-center step-enter">
            {/* Glassmorphism Container */}
            <div className="border border-white/20 rounded-2xl p-4 sm:p-6 md:p-8 relative overflow-hidden bg-white/10 backdrop-blur-xl">
              <div className={`flex items-center ${step < 2 ? 'justify-end' : 'justify-between'} mb-4`}>
                <div className={`flex gap-2 ${step < 2 ? 'hidden' : ''}`}>
                  {Array.from({ length: totalSteps }, (_, i) => (
                    <span
                      key={i}
                      className={`w-3 h-3 rounded-full ${i === step ? "bg-blue-600" : "bg-white/40"}`}
                    />
                  ))}
                </div>
                <button className="text-xs text-white/60 hover:text-white hover:underline transition-colors" onClick={() => setStep(2)}>
                  Skip
                </button>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 text-center text-white">{steps[step]?.title}</h3>
              <div className="mb-6 flex-1 flex items-center justify-center relative overflow-hidden min-h-[100px] sm:min-h-[120px] w-full">
                <div className="w-full flex justify-center text-white">{steps[step]?.content}</div>
              </div>
              <div className="flex justify-between mt-4">
                {step > 0 ? (
                  <Button variant="outline" onClick={handlePrev} className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:border-white/50 transition-all duration-200">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                ) : (
                  <div />
                )}
                <Button onClick={handleNext} className="bg-white/20 hover:bg-white/30 text-white border-white/20">
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Plan Selection */}
        {step === 2 && (
          <div className="w-full max-w-6xl mx-auto step-enter">
            {/* Glassmorphism Container dengan style pricing */}
            <div className="relative rounded-xl overflow-hidden transition-all duration-300">
              {/* Card Container dengan Conditional Styling seperti pricing */}
              <div className="relative bg-gradient-to-br from-gradient-start/10 to-gradient-end/10 backdrop-blur-lg border-0 p-[3px] rounded-xl">
                <div className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl shadow-lg p-4 sm:p-6">
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
                      <span className="text-xs text-white/60">TechnoGate Platform</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-white">Choose Your Technology Plan</h1>
                    <p className="text-sm sm:text-base text-white/80">Select the perfect plan to power your business with cutting-edge AI technology</p>
                  </div>

              {/* Plan Type Selection */}
              <div className="mb-6 sm:mb-8">
                <RadioGroup value={planType} onValueChange={(value: "prebuilt" | "custom") => setPlanType(value)}>
                  <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem
                        value="prebuilt"
                        id="prebuilt"
                        className="border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-blue-600"
                      />
                      <Label htmlFor="prebuilt" className="text-base sm:text-lg font-medium cursor-pointer text-white">Pre-built Plans</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem
                        value="custom"
                        id="custom"
                        className="border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-blue-600"
                      />
                      <Label htmlFor="custom" className="text-base sm:text-lg font-medium cursor-pointer text-white">Custom Plan</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              {isLoadingPlans ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {[...Array(3)].map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <CardHeader>
                        <div className="h-6 bg-gray-300 rounded mb-2" />
                        <div className="h-8 bg-gray-300 rounded" />
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {[...Array(4)].map((_, j) => (
                            <div key={j} className="h-4 bg-gray-200 rounded" />
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : planType === "prebuilt" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                  {plans.map((plan, idx) => (
                    <div
                      key={plan.planId}
                      className="relative transition-all duration-300 flex flex-col border border-gray-500/50 bg-transparent backdrop-blur-xl rounded-2xl p-4 sm:p-6 hover:shadow-2xl group"
                    >
                      {/* Rainbow border on hover */}
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 pointer-events-none"
                        style={{
                          background: 'linear-gradient(45deg, #22d3ee, #4ade80, #eab308, #fb923c, #ef4444)',
                          padding: '2px',
                          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                          WebkitMaskComposite: 'xor',
                          maskComposite: 'exclude'
                        }}
                      >
                        <div className="w-full h-full bg-transparent rounded-2xl"></div>
                      </div>

                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <Badge className="bg-red-600/80 text-white backdrop-blur-sm">Most Popular</Badge>
                        </div>
                      )}

                      <div className="text-center mb-4 sm:mb-6">
                        <h3 className="text-white text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                          {plan.name}
                        </h3>
                        <div className="text-2xl sm:text-3xl font-bold text-white mb-2">${plan.price}</div>
                        <p className="text-sm sm:text-base text-white/80">
                          {plan.duration === 14 ? 'for 2 weeks' :
                           plan.duration === 30 ? 'per month' :
                           plan.duration === 180 ? 'for 6 months' :
                           plan.duration === 365 ? 'per year' :
                           `per ${plan.duration ?? 30} days`}
                        </p>
                      </div>

                      <div className="flex-1 mb-4 sm:mb-6">
                        <ul className="space-y-1 sm:space-y-2">
                          {plan.features.slice(0, expandedPlans.has(plan.planId) ? plan.features.length : 3).map((feature: any, featureIdx: number) => (
                            <li key={featureIdx} className="flex items-center gap-2">
                              <div className="flex-shrink-0">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="url(#rainbowGradient)" viewBox="0 0 24 24">
                                  <defs>
                                    <linearGradient id="rainbowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                      <stop offset="0%" stopColor="#22d3ee" />
                                      <stop offset="20%" stopColor="#4ade80" />
                                      <stop offset="40%" stopColor="#eab308" />
                                      <stop offset="60%" stopColor="#fb923c" />
                                      <stop offset="80%" stopColor="#ef4444" />
                                      <stop offset="100%" stopColor="#a855f7" />
                                    </linearGradient>
                                  </defs>
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </div>
                              <span className="text-xs sm:text-sm text-white/90">{feature.name}</span>
                              {feature.limit && feature.limit !== 0 && feature.limit !== "0" && feature.limit !== "unlimited" ? (
                                <Badge variant="outline" className="text-xs border-white/30 text-white/80">
                                  {feature.limit}
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="text-xs border-green-400/30 text-green-400 bg-green-400/10">
                                  Unlimited
                                </Badge>
                              )}
                            </li>
                          ))}
                        </ul>

                        {/* Show "See Detail" button if there are more than 3 features */}
                        {plan.features.length > 3 && (
                          <div className="mt-3">
                            <button
                              onClick={() => togglePlanExpansion(plan.planId)}
                              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
                            >
                              <span>
                                {expandedPlans.has(plan.planId) ? 'Show Less' : `See Detail (${plan.features.length - 3} more)`}
                              </span>
                              <svg
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  expandedPlans.has(plan.planId) ? 'rotate-180' : ''
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                          </div>
                        )}
                      </div>

                                            <div className="space-y-3">
                        <div className="relative overflow-hidden inline-flex rounded-full bg-linear-to-r/increasing from-orange-600 to-teal-400 cursor-pointer w-full">
                          <div className="relative overflow-hidden inline-flex p-[2px] rounded-full bg-linear-to-b from-nova-dark from-55% to-transparent cursor-pointer w-full">
                            <button
                              className="bg-black/20 backdrop-blur-sm text-white w-full py-2 sm:py-3 rounded-full font-montserrat font-bold text-sm sm:text-base relative overflow-hidden hover:bg-black/30 transition-colors cursor-pointer"
                          onClick={() => handlePlanSelect(plan)}
                        >
                              Subscribe
                              <div className="absolute bottom-0 left-4 right-4 h-3 bg-nova-gradient nova-glow"></div>
                            </button>
                      </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Custom Plan Selection */
                <div className="space-y-6 sm:space-y-8">
                  <div className="text-center">
                    <h2 className="text-lg sm:text-xl font-semibold mb-2 text-white">Build Your Custom Plan</h2>
                    <p className="text-sm sm:text-base text-white/80">Select the technology groups you need and pay only for what you use</p>
                  </div>

                  {/* Feature Groups Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {featureGroups?.map((group) => (
                      <div
                        key={group.id}
                        className={`relative rounded-xl overflow-hidden transition-all duration-300 cursor-pointer group ${
                          selectedFeatureGroups.includes(group.key)
                            ? 'scale-105'
                            : 'hover:scale-105'
                        }`}
                        onClick={() => toggleFeatureGroup(group.key)}
                      >
                        {/* Rainbow border on hover/selected */}
                        <div
                          className={`absolute inset-0 rounded-xl transition-opacity duration-300 -z-10 pointer-events-none ${
                            selectedFeatureGroups.includes(group.key)
                              ? 'opacity-100'
                              : 'opacity-0 group-hover:opacity-100'
                          }`}
                          style={{
                            background: 'linear-gradient(45deg, #22d3ee, #4ade80, #eab308, #fb923c, #ef4444)',
                            padding: '2px',
                            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                            WebkitMaskComposite: 'xor',
                            maskComposite: 'exclude'
                          }}
                        >
                          <div className="w-full h-full bg-transparent rounded-xl"></div>
                        </div>

                        {/* Card content */}
                        <div className="relative bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl p-4 sm:p-6 h-full flex flex-col items-center justify-center text-center">
                          <div className="mb-4">
                            <Checkbox
                              checked={selectedFeatureGroups.includes(group.key)}
                              onChange={() => toggleFeatureGroup(group.key)}
                              className="border-white/30 data-[state=checked]:bg-white data-[state=checked]:text-blue-600 mb-3"
                            />
                            <h3 className="text-white text-base sm:text-lg font-semibold mb-2">{group.name}</h3>
                            <p className="text-white/60 text-sm">${(group.price || 0) / 1000}k</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Custom Plan Summary */}
                  {selectedFeatureGroups.length > 0 && (
                    <div className="relative rounded-xl overflow-hidden transition-all duration-300">
                      {/* Rainbow border */}
                      <div
                        className="absolute inset-0 rounded-xl opacity-100 transition-opacity duration-300 -z-10 pointer-events-none"
                        style={{
                          background: 'linear-gradient(45deg, #22d3ee, #4ade80, #eab308, #fb923c, #ef4444)',
                          padding: '2px',
                          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                          WebkitMaskComposite: 'xor',
                          maskComposite: 'exclude'
                        }}
                      >
                        <div className="w-full h-full bg-transparent rounded-xl"></div>
                      </div>

                      {/* Card content */}
                      <div className="relative bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl p-4 sm:p-6">
                        <div className="mb-4 sm:mb-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="flex items-center gap-2 px-2 py-1 bg-white/10 border border-white/20 rounded-lg">
                              <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                              <span className="text-white font-montserrat text-sm">Custom Plan Summary</span>
                            </div>
                          </div>
                          <h3 className="flex flex-col sm:flex-row sm:items-center justify-between text-white text-lg sm:text-xl font-semibold gap-2">
                            <span>Selected Technology Groups</span>
                            <Badge variant="outline" className="border-white/30 text-white/80">
                              {selectedFeatureGroups.length} groups
                            </Badge>
                          </h3>
                        </div>

                        <div className="space-y-3 sm:space-y-4">
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                            <span className="font-medium text-white/90 text-sm sm:text-base">Selected Groups:</span>
                            <span className="text-xs sm:text-sm text-white/80 text-start sm:text-end max-w-xs">
                              {selectedFeatureGroups.map(key => {
                                const group = featureGroups?.find(g => g.key === key)
                                return group?.name
                              }).filter(Boolean).join(", ")}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-white/90 text-sm sm:text-base">Monthly Price:</span>
                            <span className="text-lg sm:text-xl font-bold text-white">${calculateCustomPlanPrice() / 1000}k</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-white/90 text-sm sm:text-base">Annual Price (Save 2 months):</span>
                            <span className="text-lg sm:text-xl font-bold text-white">${(calculateCustomPlanPrice() * 10) / 1000}k</span>
                          </div>

                          <div className="relative overflow-hidden inline-flex rounded-full bg-linear-to-r/increasing from-orange-600 to-teal-400 cursor-pointer w-full mt-4 sm:mt-6">
                            <div className="relative overflow-hidden inline-flex p-[2px] rounded-full bg-linear-to-b from-nova-dark from-55% to-transparent cursor-pointer w-full">
                              <button
                                className="bg-black/20 backdrop-blur-sm text-white w-full py-2 sm:py-3 rounded-full font-montserrat font-bold text-sm sm:text-base relative overflow-hidden hover:bg-black/30 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={handleCustomPlanSelect}
                                disabled={selectedFeatureGroups.length === 0}
                              >
                                Continue with Custom Plan
                                <div className="absolute bottom-0 left-4 right-4 h-3 bg-nova-gradient nova-glow"></div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

                  <div className="flex justify-center mt-8">
                    <Button
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:border-white/50 transition-all duration-200"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Return to Tutorial
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Checkout & Subscription Setup */}
        {step === 3 && (selectedPlanForCheckout || planType === "custom") && (
          <div className="w-full max-w-4xl mx-auto step-enter">
            {/* Glassmorphism Container dengan style pricing */}
            <div className="relative rounded-xl overflow-hidden transition-all duration-300">
              {/* Card Container dengan Conditional Styling seperti pricing */}
              <div className="relative bg-gradient-to-br from-gradient-start/10 to-gradient-end/10 backdrop-blur-lg border-0 p-[3px] rounded-xl">
                <div className="">

              <div className="flex justify-center mb-6 sm:mb-8">
                    {/* Cart Summary dengan style pricing */}
                    <div className="w-full max-w-2xl">
                      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl">
              <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-white">Checkout & Subscription Setup</h1>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="flex items-center gap-2 px-2 py-1 bg-white/10 border border-white/20 rounded-lg">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                            <span className="text-white font-montserrat text-sm">Order Summary</span>
                          </div>
                        </div>

                    <div className="flex justify-between items-center">
                          <span className="font-medium text-white text-sm sm:text-base">
                        {planType === "custom" ? "Custom Plan" : selectedPlanForCheckout?.name + " Plan"}
                      </span>
                          <span className="text-white font-semibold text-sm sm:text-base">
                        {planType === "custom" ? (
                          `$${calculateCustomPlanPrice() / 1000}k`
                        ) : (
                          selectedPlanForCheckout?.cycleType === "ONE_TIME" ?
                            `$${selectedPlanForCheckout.price}k` :
                          selectedPlanForCheckout?.cycleType === "MONTHLY" ?
                            `$${selectedPlanForCheckout.price}k/month` :
                          selectedPlanForCheckout?.cycleType === "HALF_ANNUAL" ?
                            `$${selectedPlanForCheckout.price}k for 6 months` :
                          selectedPlanForCheckout?.cycleType === "ANNUAL" ?
                            `$${selectedPlanForCheckout.price}k/year` :
                            `$${selectedPlanForCheckout.price}k`
                        )}
                      </span>
                    </div>

                    {/* Plan Duration Info */}
                    <div className="space-y-2">
                          <Label className="text-white text-sm sm:text-base">Plan Duration</Label>
                          <div className="p-3 bg-white/10 rounded-lg border border-white/20">
                        <div className="flex justify-between items-center">
                              <span className="font-medium text-white text-sm sm:text-base">Duration:</span>
                              <span className="text-blue-400 font-semibold text-sm sm:text-base">
                            {planType === "custom" ? "Custom" :
                             selectedPlanForCheckout?.duration === 14 ? '2 weeks' :
                             selectedPlanForCheckout?.duration === 30 ? '1 month' :
                             selectedPlanForCheckout?.duration === 180 ? '6 months' :
                             selectedPlanForCheckout?.duration === 365 ? '1 year' :
                             `${selectedPlanForCheckout?.duration || 30} days`}
                          </span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                              <span className="text-xs sm:text-sm text-white/60">Cycle Type:</span>
                              <span className="text-xs sm:text-sm font-medium text-white">
                            {planType === "custom" ? "Monthly/Annual" :
                             selectedPlanForCheckout?.cycleType === "ONE_TIME" ? "One Time" :
                             selectedPlanForCheckout?.cycleType === "MONTHLY" ? "Monthly" :
                             selectedPlanForCheckout?.cycleType === "HALF_ANNUAL" ? "Half Annual" :
                             selectedPlanForCheckout?.cycleType === "ANNUAL" ? "Annual" : "Monthly"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Billing Options - Only show for plans that support it */}
                    {planType === "custom" ||
                     (selectedPlanForCheckout &&
                      (selectedPlanForCheckout.cycleType === "MONTHLY" ||
                       selectedPlanForCheckout.cycleType === "ANNUAL")) ? (
                      <div className="space-y-2">
                            <Label className="text-white">Billing Options</Label>
                      <RadioGroup
                        value={billingInfo.billingPlan}
                        onValueChange={(value: "monthly" | "annual") =>
                          setBillingInfo((prev) => ({ ...prev, billingPlan: value }))
                        }
                      >
                          {planType === "custom" && (
                            <>
                                  <div className="flex items-center space-x-2 p-3 bg-white/10 rounded-lg border border-white/20">
                          <RadioGroupItem
                            value="monthly"
                            id="monthly"
                            className="border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-blue-600"
                          />
                                    <Label htmlFor="monthly" className="text-white cursor-pointer">
                                  Monthly - ${calculateCustomPlanPrice() / 1000}k/month
                          </Label>
                        </div>
                                  <div className="flex items-center space-x-2 p-3 bg-white/10 rounded-lg border border-white/20">
                          <RadioGroupItem
                            value="annual"
                            id="annual"
                            className="border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-blue-600"
                          />
                                    <Label htmlFor="annual" className="text-white cursor-pointer">
                                  Annual - ${(calculateCustomPlanPrice() * 10) / 1000}k/year
                            <Badge className="ml-2 bg-green-100 text-green-800">Save 2 months!</Badge>
                          </Label>
                        </div>
                            </>
                          )}

                          {selectedPlanForCheckout?.cycleType === "MONTHLY" && (
                                <div className="flex items-center space-x-2 p-3 bg-white/10 rounded-lg border border-white/20">
                              <RadioGroupItem
                                value="monthly"
                                id="monthly"
                                checked
                                disabled
                                className="border-white/50 text-white/50 data-[state=checked]:bg-white/50 data-[state=checked]:text-blue-600/50"
                              />
                                  <Label htmlFor="monthly" className="text-white/60 cursor-pointer">
                                Monthly - ${selectedPlanForCheckout.price}k/month
                                    <span className="ml-2 text-sm text-white/50">(Fixed monthly billing)</span>
                              </Label>
                            </div>
                          )}

                          {selectedPlanForCheckout?.cycleType === "HALF_ANNUAL" && (
                                <div className="flex items-center space-x-2 p-3 bg-white/10 rounded-lg border border-white/20">
                              <RadioGroupItem
                                value="monthly"
                                id="monthly"
                                checked
                                disabled
                                className="border-white/50 text-white/50 data-[state=checked]:bg-white/50 data-[state=checked]:text-blue-600/50"
                              />
                                  <Label htmlFor="monthly" className="text-white/60 cursor-pointer">
                                6 Months - ${selectedPlanForCheckout.price}k for 6 months
                                    <span className="ml-2 text-sm text-white/50">(Fixed 6-month billing)</span>
                              </Label>
                            </div>
                          )}

                          {selectedPlanForCheckout?.cycleType === "ANNUAL" && (
                                <div className="flex items-center space-x-2 p-3 bg-white/10 rounded-lg border border-white/20">
                              <RadioGroupItem value="monthly" id="monthly" checked disabled />
                                  <Label htmlFor="monthly" className="text-white/60 cursor-pointer">
                                Annual - ${selectedPlanForCheckout.price}k/year
                                    <span className="ml-2 text-sm text-white/50">(Fixed annual billing)</span>
                              </Label>
                            </div>
                          )}

                          {selectedPlanForCheckout?.cycleType === "ONE_TIME" && (
                                <div className="flex items-center space-x-2 p-3 bg-white/10 rounded-lg border border-white/20">
                              <RadioGroupItem value="monthly" id="monthly" checked disabled />
                                  <Label htmlFor="monthly" className="text-white/60 cursor-pointer">
                                One Time - ${selectedPlanForCheckout.price}k
                                    <span className="ml-2 text-sm text-white/50">(Fixed one-time payment)</span>
                              </Label>
                            </div>
                          )}
                      </RadioGroup>
                    </div>
                    ) : null}

                        <Separator className="bg-white/20" />

                    <div className="space-y-2">
                          <h4 className="font-medium text-white">API Usage & Features</h4>
                      {planType === "custom" ? (
                        selectedFeatureGroups.map((groupKey) => {
                          const group = featureGroups?.find(g => g.key === groupKey)
                          return (
                            <div key={groupKey} className="flex justify-between text-sm">
                                  <span className="text-white">{group?.name}</span>
                                  <span className="text-white/60">100 requests/month</span>
                            </div>
                          )
                        })
                      ) : (
                        selectedPlanForCheckout?.features.map((feature: any, idx: number) => (
                        <div key={idx} className="flex justify-between text-sm">
                                <span className="text-white">{feature.name}</span>
                                <span className="text-white/60">{feature.limit}</span>
                        </div>
                        ))
                      )}
                    </div>

                    {planType === "custom" && (
                          <div className="bg-blue-50/20 backdrop-blur-sm p-3 rounded-lg border border-blue-200/30">
                            <p className="text-sm text-blue-200">
                          💡 Need more requests? You can add additional tokens later through the dashboard.
                        </p>
                      </div>
                    )}

                        <Separator className="bg-white/20" />

                    <div className="flex justify-between items-center font-bold text-lg">
                          <span className="text-white">Total</span>
                          <span className="text-white">
                        {planType === "custom" ? (
                          billingInfo.billingPlan === "annual" ?
                            `$${(calculatePrice() / 1000).toFixed(1)}k/year` :
                            `$${(calculatePrice() / 1000).toFixed(1)}k/month`
                        ) : (
                          selectedPlanForCheckout?.cycleType === "ONE_TIME" ?
                            `$${selectedPlanForCheckout.price}k` :
                          selectedPlanForCheckout?.cycleType === "MONTHLY" ?
                            `$${selectedPlanForCheckout.price}k/month` :
                          selectedPlanForCheckout?.cycleType === "HALF_ANNUAL" ?
                            `$${selectedPlanForCheckout.price}k for 6 months` :
                          selectedPlanForCheckout?.cycleType === "ANNUAL" ?
                            `$${selectedPlanForCheckout.price}k/year` :
                            `$${selectedPlanForCheckout.price}k`
                        )}
                      </span>
                    </div>
                      </div>
                    </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)} className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:border-white/50 transition-all duration-200">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Plans
                </Button>
                <Button onClick={() => setStep(4)} className="bg-white/20 hover:bg-white/30 text-white border-white/20">
                  Continue to Payment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Method */}
        {step === 4 && (
          <div className="w-full max-w-2xl mx-auto step-enter">
            {/* Glassmorphism Container dengan style pricing */}
            <div className="relative rounded-xl overflow-hidden transition-all duration-300">
              {/* Card Container dengan Conditional Styling seperti pricing */}
              <div className="relative bg-gradient-to-br from-gradient-start/10 to-gradient-end/10 backdrop-blur-lg border-0 p-[3px] rounded-xl">
                <div className="">

                  <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl">
              <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-white">Payment Method</h1>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center gap-2 px-2 py-1 bg-white/10 border border-white/20 rounded-lg">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                        <span className="text-white font-montserrat text-sm">Select Payment Method</span>
                      </div>
                    </div>

                  <RadioGroup
                    value={billingInfo.paymentMethod}
                    onValueChange={(value: "card" | "bank" | "invoice") =>
                      setBillingInfo((prev) => ({ ...prev, paymentMethod: value }))
                    }
                  >
                      <div className="flex items-center space-x-2 p-3 sm:p-4 bg-white/10 rounded-lg border border-white/20">
                      <RadioGroupItem
                        value="card"
                        id="card"
                        className="border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-blue-600"
                      />
                        <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer text-white text-sm sm:text-base">
                        <CreditCard className="h-4 w-4 sm:h-5 sm:w-5" />
                        Credit/Debit Card
                      </Label>
                    </div>
                      <div className="flex items-center space-x-2 p-3 sm:p-4 bg-white/10 rounded-lg border border-white/20">
                      <RadioGroupItem
                        value="bank"
                        id="bank"
                        className="border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-blue-600"
                      />
                        <Label htmlFor="bank" className="flex items-center gap-2 cursor-pointer text-white text-sm sm:text-base">
                        <Building className="h-4 w-4 sm:h-5 sm:w-5" />
                        Bank Transfer
                      </Label>
                    </div>
                      <div className="flex items-center space-x-2 p-3 sm:p-4 bg-white/10 rounded-lg border border-white/20">
                      <RadioGroupItem
                        value="invoice"
                        id="invoice"
                        className="border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-blue-600"
                      />
                        <Label htmlFor="invoice" className="flex items-center gap-2 cursor-pointer text-white text-sm sm:text-base">
                        <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
                        Invoice (Net 30)
                      </Label>
                    </div>
                  </RadioGroup>

                  {billingInfo.paymentMethod === "card" && (
                      <div className="space-y-3 sm:space-y-4 p-3 sm:p-4 bg-white/10 rounded-lg border border-white/20">
                      <div>
                          <Label htmlFor="cardName" className="text-white text-sm sm:text-base">Cardholder Name *</Label>
                        <Input
                          id="cardName"
                          value={billingInfo.cardName}
                          onChange={(e) => setBillingInfo((prev) => ({ ...prev, cardName: e.target.value }))}
                          placeholder="John Smith"
                            className={`${billingInfo.cardNameError ? "border-red-500" : ""} bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm sm:text-base`}
                        />
                        {billingInfo.cardNameError && (
                          <p className="text-red-500 text-xs mt-1">{billingInfo.cardNameError}</p>
                        )}
                      </div>
                      <div>
                          <Label htmlFor="cardNumber" className="text-white text-sm sm:text-base">Card Number *</Label>
                        <div className="relative">
                        <Input
                          id="cardNumber"
                          value={billingInfo.cardNumber}
                            onChange={(e) => handleCardNumberChange(e)}
                          placeholder="1234 5678 9012 3456"
                            maxLength={billingInfo.cardType === "amex" ? 17 : 19}
                              className={`${billingInfo.cardNumberError ? "border-red-500 pr-12" : "pr-12"} bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm sm:text-base`}
                          />
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                            {getCardIcon()}
                          </div>
                        </div>
                        {billingInfo.cardNumberError && (
                          <p className="text-red-500 text-xs mt-1">{billingInfo.cardNumberError}</p>
                        )}
                        {billingInfo.cardType && billingInfo.cardType !== "unknown" && !billingInfo.cardNumberError && (
                            <p className="text-green-400 text-xs mt-1 flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            {billingInfo.cardType.charAt(0).toUpperCase() + billingInfo.cardType.slice(1)} detected
                          </p>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div>
                            <Label htmlFor="cardExpiry" className="text-white text-sm sm:text-base">Expiry Date *</Label>
                          <Input
                            id="cardExpiry"
                            value={billingInfo.cardExpiry}
                            onChange={(e) => handleExpiryChange(e)}
                            placeholder="MM/YY"
                            maxLength={5}
                              className={`${billingInfo.cardExpiryError ? "border-red-500" : ""} bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm sm:text-base`}
                          />
                          {billingInfo.cardExpiryError && (
                            <p className="text-red-500 text-xs mt-1">{billingInfo.cardExpiryError}</p>
                          )}
                        </div>
                        <div>
                            <Label htmlFor="cardCvc" className="text-white text-sm sm:text-base">CVC *</Label>
                          <Input
                            id="cardCvc"
                            type="password"
                            value={billingInfo.cardCvc}
                            onChange={(e) => handleCvcChange(e)}
                            placeholder={billingInfo.cardType === "amex" ? "1234" : "123"}
                            maxLength={billingInfo.cardType === "amex" ? 4 : 3}
                              className={`${billingInfo.cardCvcError ? "border-red-500" : ""} bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm sm:text-base`}
                          />
                          {billingInfo.cardCvcError && (
                            <p className="text-red-500 text-xs mt-1">{billingInfo.cardCvcError}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      checked={billingInfo.acceptTerms}
                      onCheckedChange={(checked) =>
                        setBillingInfo((prev) => ({ ...prev, acceptTerms: checked as boolean }))
                      }
                      className="mt-1"
                    />
                      <Label htmlFor="terms" className="text-xs sm:text-sm text-white leading-relaxed">
                      I accept the{" "}
                        <a href="#" className="text-blue-400 hover:underline">
                        Terms & Conditions
                      </a>{" "}
                      and{" "}
                        <a href="#" className="text-blue-400 hover:underline">
                        Privacy Policy
                      </a>
                    </Label>
                  </div>
                  </div>

              <div className="flex justify-between mt-8">
                <Button variant="outline" onClick={handlePrev} className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:border-white/50 transition-all duration-200">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <Button onClick={() => setStep(5)} disabled={!billingInfo.acceptTerms} className="bg-white/20 hover:bg-white/30 text-white border-white/20">
                  Review Order
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Order Review */}
        {step === 5 && (
          <div className="w-full max-w-2xl mx-auto step-enter">
            {/* Glassmorphism Container dengan style pricing */}
            <div className="relative rounded-xl overflow-hidden transition-all duration-300">
              {/* Card Container dengan Conditional Styling seperti pricing */}
              <div className="relative bg-gradient-to-br from-gradient-start/10 to-gradient-end/10 backdrop-blur-lg border-0 p-[3px] rounded-xl">
                <div className="">

                  <div className="p-4 sm:p-6 space-y-3 sm:space-y-4 backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl">
              <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-white">Review Your Order</h1>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center gap-2 px-2 py-1 bg-white/10 border border-white/20 rounded-lg">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                        <span className="text-white font-montserrat text-sm">Order Summary</span>
                      </div>
                    </div>

                  <div className="flex justify-between">
                      <span className="text-white text-sm sm:text-base">Plan:</span>
                      <span className="font-medium text-white text-sm sm:text-base">
                      {planType === "custom" ? "Custom Plan" : selectedPlanForCheckout?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                      <span className="text-white text-sm sm:text-base">Duration:</span>
                      <span className="font-medium text-white text-sm sm:text-base">
                      {planType === "custom" ?
                        (billingInfo.billingPlan === "annual" ? "Annual" : "Monthly") :
                        selectedPlanForCheckout?.duration === 14 ? '2 weeks' :
                        selectedPlanForCheckout?.duration === 30 ? '1 month' :
                        selectedPlanForCheckout?.duration === 180 ? '6 months' :
                        selectedPlanForCheckout?.duration === 365 ? '1 year' :
                        `${selectedPlanForCheckout?.duration || 30} days`
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                      <span className="text-white text-sm sm:text-base">Payment Method:</span>
                      <span className="font-medium capitalize text-white text-sm sm:text-base">{billingInfo.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                      <span className="text-white text-sm sm:text-base">Company:</span>
                      <span className="font-medium text-white text-sm sm:text-base">{billingInfo.companyName}</span>
                  </div>

                  {planType === "custom" && (
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                        <span className="text-white text-sm sm:text-base">Features:</span>
                        <span className="font-medium text-xs sm:text-sm text-start sm:text-end text-white">
                        {selectedFeatureGroups.map(key => {
                          const group = featureGroups?.find(g => g.key === key)
                          return group?.name
                        }).join(", ")}
                      </span>
                    </div>
                  )}

                    <Separator className="bg-white/20" />

                  <div className="flex justify-between text-base sm:text-lg font-bold">
                      <span className="text-white">Total:</span>
                      <span className="text-white">${calculatePrice() / 1000}k</span>
                  </div>
                  </div>

              <div className="flex justify-between mt-8">
                <Button variant="outline" onClick={handlePrev} className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:border-white/50 transition-all duration-200">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <Button onClick={handleSubscribe} disabled={loading} className="bg-white/20 hover:bg-white/30 text-white border-white/20">
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Shield className="w-4 h-4 mr-2" />
                      Complete Payment
                    </>
                  )}
                </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Confirmation */}
        {step === 6 && (
          <div className="w-full max-w-2xl mx-auto step-enter">
            {/* Glassmorphism Container dengan style pricing */}
            <div className="relative rounded-xl overflow-hidden transition-all duration-300 text-center">
              {/* Card Container dengan Conditional Styling seperti pricing */}
              <div className="relative bg-gradient-to-br from-gradient-start/10 to-gradient-end/10 backdrop-blur-lg border-0 p-[3px] rounded-xl">
                <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl shadow-lg p-4 sm:p-8">
              <div className="mb-6 sm:mb-8">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border border-green-200/30">
                  <Check className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-green-400 mb-2">Payment Successful!</h1>
                <p className="text-sm sm:text-base text-white/80">
                  Welcome to TechnoGate! Your subscription is now active.
                </p>
              </div>

                  <div className="mx-auto max-w-4xl p-4 sm:p-6 space-y-3 sm:space-y-4 backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl text-start">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center gap-2 px-2 py-1 bg-white/10 border border-white/20 rounded-lg">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                        <span className="text-white font-montserrat text-sm">Order Summary</span>
                      </div>
                    </div>

                  <div className="flex justify-between">
                      <span className="text-white text-sm sm:text-base">Plan:</span>
                      <span className="font-medium text-white text-sm sm:text-base">
                      {planType === "custom" ? "Custom Plan" : selectedPlanForCheckout?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                      <span className="text-white text-sm sm:text-base">Subscription Start Date:</span>
                      <span className="font-medium text-white text-sm sm:text-base">{currentDate || "Loading..."}</span>
                  </div>
                  <div className="flex justify-between">
                      <span className="text-white text-sm sm:text-base">Next Billing Date:</span>
                      <span className="font-medium text-white text-sm sm:text-base">
                      {planType === "custom" ? (
                        billingInfo.billingPlan === "annual" ? nextBillingDates.annual : nextBillingDates.monthly
                      ) : (
                        selectedPlanForCheckout?.cycleType === "ONE_TIME" ? "N/A (One-time payment)" :
                        selectedPlanForCheckout?.cycleType === "MONTHLY" ?
                          nextBillingDates.monthly :
                        selectedPlanForCheckout?.cycleType === "HALF_ANNUAL" ?
                          nextBillingDates.halfAnnual :
                        selectedPlanForCheckout?.cycleType === "ANNUAL" ?
                          nextBillingDates.annual :
                          nextBillingDates.monthly
                      ) || "Loading..."}
                    </span>
                  </div>
                  <div className="flex justify-between">
                      <span className="text-white text-sm sm:text-base">Access to Technologies:</span>
                      <span className="font-medium text-white text-sm sm:text-base">Immediate</span>
                  </div>

                    <Separator className="bg-white/20" />

                  <div>
                      <h4 className="font-medium mb-2 text-white text-sm sm:text-base">Available Features:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {planType === "custom" ? (
                        selectedFeatureGroups.map((groupKey) => {
                          const group = featureGroups?.find(g => g.key === groupKey)
                          return (
                            <div key={groupKey} className="flex items-center gap-2 text-xs sm:text-sm">
                                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 flex-shrink-0" />
                                <span className="truncate text-white">{group?.name} - 100 requests/month</span>
                            </div>
                          )
                        })
                      ) : (
                        selectedPlanForCheckout?.features.map((feature: any, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm">
                            <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 flex-shrink-0" />
                            <span className="truncate text-white">{feature.name} - {feature.limit}</span>
                        </div>
                        ))
                      )}
                    </div>
                  </div>
                  </div>

              <div className="mt-6 sm:mt-8 mb-6 sm:mb-8 space-y-3 sm:space-y-4">
                <Button onClick={() => router.push("/dashboard")} className="w-full bg-white/20 hover:bg-white/30 text-white border-white/20 text-sm sm:text-base py-2 sm:py-3">
                  Go to Dashboard
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/dashboard/technology-subscriptions")}
                  className="w-full gap-2 border-white/30 text-white bg-white/10 hover:bg-white/20 hover:border-white/50 transition-all duration-200 text-sm sm:text-base py-2 sm:py-3"
                >
                  <Settings className="w-4 h-4" />
                  Manage Subscription
                </Button>
                <p className="text-xs sm:text-sm text-white/60 text-center">
                  View usage, upgrade plans, and manage your technology subscriptions
                </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Plan Details Modal */}
        <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
          <DialogContent className="sm:max-w-4xl max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Crown className="h-5 w-5 text-blue-600" />
                {selectedPlan?.name} - Plan Details
              </DialogTitle>
            </DialogHeader>

            {selectedPlan && (
              <div className="space-y-6 overflow-y-auto max-h-[calc(90vh-120px)] pr-2">
                {/* Plan Overview */}
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <div className="text-center">
                                      <div className="text-3xl font-bold text-blue-600">${selectedPlan.price}</div>
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedPlan.duration === 14 ? 'for 2 weeks' :
                     selectedPlan.duration === 30 ? 'per month' :
                     selectedPlan.duration === 180 ? 'for 6 months' :
                     selectedPlan.duration === 365 ? 'per year' :
                     `per ${selectedPlan.duration ?? 30} days`}
                  </p>
                    {selectedPlan.popular && (
                      <Badge className="mt-2 bg-blue-600 text-white">Most Popular</Badge>
        )}
      </div>
    </div>

                {/* Plan Features */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Included Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedPlan.features.map((feature: any, idx: number) => (
                      <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-800 rounded">
                        <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                        <div className="flex-1">
                          <span className="text-sm font-medium">{feature.name}</span>
                          {feature.limit && (
                            <p className="text-xs text-gray-500">
                              Limit: {feature.limit}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan Specifications */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Plan Specifications</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Package Type</div>
                      <div className="font-medium">
                        {(selectedPlan.packageType || 'Standard')
                          .split('_')
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                          .join(' ')}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Duration</div>
                      <div className="font-medium">
                        {selectedPlan.duration === 14 ? '2 weeks' :
                         selectedPlan.duration === 30 ? '1 month' :
                         selectedPlan.duration === 180 ? '6 months' :
                         selectedPlan.duration === 365 ? '1 year' :
                         `${selectedPlan.duration || 30} days`}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Duration Type</div>
                      <div className="font-medium">
                        {(selectedPlan.durationType || 'DAYS')
                          .split('_')
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                          .join(' ')}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Cycle Type</div>
                      <div className="font-medium">
                        {(selectedPlan.cycleType || 'ONE_TIME')
                          .split('_')
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                          .join(' ')}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Reset Frequency</div>
                      <div className="font-medium">
                        {(selectedPlan.resetFrequency || 'NEVER')
                          .split('_')
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                          .join(' ')}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Max Admins</div>
                      <div className="font-medium">
                        {selectedPlan.maxAdmins === -1 ? 'Unlimited' : selectedPlan.maxAdmins || 1}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Languages</div>
                      <div className="font-medium">
                        {selectedPlan.languages?.join(', ') || 'English'}
                      </div>
                    </div>
                    {selectedPlan.maxSKUs && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max SKUs</div>
                        <div className="font-medium">{selectedPlan.maxSKUs}</div>
                      </div>
                    )}
                    {selectedPlan.maxTryons && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Try-ons</div>
                        <div className="font-medium">{selectedPlan.maxTryons.toLocaleString()}</div>
                      </div>
                    )}
                    {selectedPlan.maxAnalysis && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Analysis</div>
                        <div className="font-medium">{selectedPlan.maxAnalysis.toLocaleString()}</div>
                      </div>
                    )}
                    {selectedPlan.maxSimulations && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Simulations</div>
                        <div className="font-medium">{selectedPlan.maxSimulations.toLocaleString()}</div>
                      </div>
                    )}
                    {selectedPlan.maxLicenses && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Licenses</div>
                        <div className="font-medium">{selectedPlan.maxLicenses}</div>
                      </div>
                    )}
                    {selectedPlan.maxRecommendations && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Recommendations</div>
                        <div className="font-medium">{selectedPlan.maxRecommendations} per concern</div>
                      </div>
                    )}
                    {selectedPlan.requestLimit && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Request Limit</div>
                        <div className="font-medium">{selectedPlan.requestLimit.toLocaleString()}</div>
                      </div>
                    )}
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Custom Plan</div>
                      <div className="font-medium">{selectedPlan.custom ? 'Yes' : 'No'}</div>
                    </div>
                  </div>
                </div>

                {/* Add-ons Info */}
                {selectedPlan.isAddonEnabled && selectedPlan.features.some((f: any) => !f.isUnlimited) && (
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2 text-green-800 dark:text-green-200">
                      Add-ons Available
                    </h3>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      This plan supports add-ons at ${selectedPlan.addonPrice || 100} per feature.
                      You can purchase additional features as needed.
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedPlan(null)}
                    className="w-full"
                  >
                    Close
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
      </>
  )
}
