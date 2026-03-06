"use client"
import type React from "react"
import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CreditCard, Check } from "lucide-react"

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

// Luhn algorithm for card validation
const isValidCardNumber = (number: string) => {
    const cleanNumber = number.replace(/\D/g, "")
    let sum = 0
    let isEven = false

    for (let i = cleanNumber.length - 1; i >= 0; i--) {
        let digit = Number.parseInt(cleanNumber.charAt(i))

        if (isEven) {
            digit *= 2
            if (digit > 9) {
                digit -= 9
            }
        }

        sum += digit
        isEven = !isEven
    }

    return sum % 10 === 0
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

export default function DialogUpgradePlan({
    isOpen,
    onOpenChange,
    onCreate,
    onCancel,
    dataDialog,
    setCC,
}: {
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    onCreate: () => void
    onCancel: () => void
    dataDialog: {
        username_cc?: string
        number_cc?: number | string
        expiry_date?: string
        cvv?: string
        billing_address?: string
        city?: string
        postal_code?: string
        country?: string
    }
    setCC: React.Dispatch<React.SetStateAction<any>>
}) {
    const [errors, setErrors] = useState<{ [key: string]: string }>({})
    const [cardType, setCardType] = useState<string>("unknown")
    const [isFormValid, setIsFormValid] = useState(false)

    // Update card type when number changes
    useEffect(() => {
        if (dataDialog.number_cc) {
            const type = detectCardType(dataDialog.number_cc.toString())
            setCardType(type)
        }
    }, [dataDialog.number_cc])

    // Validate form
    useEffect(() => {
        const newErrors: { [key: string]: string } = {}

        // Validate cardholder name
        if (!dataDialog.username_cc?.trim()) {
            newErrors.username_cc = "Cardholder name is required"
        }

        // Validate card number
        if (!dataDialog.number_cc) {
            newErrors.number_cc = "Card number is required"
        } else if (!isValidCardNumber(dataDialog.number_cc.toString())) {
            // newErrors.number_cc = "Invalid card number"
        }

        // Validate expiry date
        if (!dataDialog.expiry_date) {
            newErrors.expiry_date = "Expiry date is required"
        } else if (!isValidExpiryDate(dataDialog.expiry_date)) {
            newErrors.expiry_date = "Invalid or expired date"
        }

        // Validate CVV
        if (!dataDialog.cvv) {
            newErrors.cvv = "CVV is required"
        } else if (!isValidCVV(dataDialog.cvv, cardType)) {
            newErrors.cvv = `CVV must be ${cardType === "amex" ? "4" : "3"} digits`
        }

        // // Validate billing address
        // if (!dataDialog.billing_address?.trim()) {
        //     newErrors.billing_address = "Billing address is required"
        // }

        // // Validate city
        // if (!dataDialog.city?.trim()) {
        //     newErrors.city = "City is required"
        // }

        // // Validate postal code
        // if (!dataDialog.postal_code?.trim()) {
        //     newErrors.postal_code = "Postal code is required"
        // }

        // // Validate country
        // if (!dataDialog.country?.trim()) {
        //     newErrors.country = "Country is required"
        // }

        setErrors(newErrors)
        setIsFormValid(Object.keys(newErrors).length === 0)
    }, [dataDialog, cardType])

    const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatCardNumber(e.target.value)
        setCC((prev: any) => ({ ...prev, number_cc: formatted }))
    }

    const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatExpiryDate(e.target.value)
        setCC((prev: any) => ({ ...prev, expiry_date: formatted }))
    }

    const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, "")
        const maxLength = cardType === "amex" ? 4 : 3
        setCC((prev: any) => ({ ...prev, cvv: value.substring(0, maxLength) }))
    }

    const getCardIcon = () => {
        const iconClass = "w-8 h-5"
        switch (cardType) {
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

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent
                className="max-w-lg max-h-[90vh] overflow-y-auto"
                onInteractOutside={(e) => e.preventDefault()}
                onPointerDownOutside={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5" />
                        Credit Card Information
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Cardholder Name */}
                    <div>
                        <Label htmlFor="cardholderName" className="text-sm font-medium">
                            Cardholder Name *
                        </Label>
                        <Input
                            id="cardholderName"
                            className={`mt-1 ${errors.username_cc ? "border-red-500" : ""}`}
                            value={dataDialog.username_cc || ""}
                            onChange={(e) => setCC((prev: any) => ({ ...prev, username_cc: e.target.value }))}
                            placeholder="John Smith"
                        />
                        {errors.username_cc && <p className="text-red-500 text-xs mt-1">{errors.username_cc}</p>}
                    </div>

                    {/* Card Number */}
                    <div>
                        <Label htmlFor="cardNumber" className="text-sm font-medium">
                            Card Number *
                        </Label>
                        <div className="relative">
                            <Input
                                id="cardNumber"
                                className={`mt-1 pr-12 ${errors.number_cc ? "border-red-500" : ""}`}
                                value={dataDialog.number_cc || ""}
                                onChange={handleCardNumberChange}
                                placeholder="1234 5678 9012 3456"
                                maxLength={cardType === "amex" ? 17 : 19}
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">{getCardIcon()}</div>
                        </div>
                        {errors.number_cc && <p className="text-red-500 text-xs mt-1">{errors.number_cc}</p>}
                        {cardType !== "unknown" && !errors.number_cc && (
                            <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                {cardType.charAt(0).toUpperCase() + cardType.slice(1)} detected
                            </p>
                        )}
                    </div>

                    {/* Expiry Date and CVV */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="expiryDate" className="text-sm font-medium">
                                Expiry Date *
                            </Label>
                            <Input
                                id="expiryDate"
                                className={`mt-1 ${errors.expiry_date ? "border-red-500" : ""}`}
                                value={dataDialog.expiry_date || ""}
                                onChange={handleExpiryChange}
                                placeholder="MM/YY"
                                maxLength={5}
                            />
                            {errors.expiry_date && <p className="text-red-500 text-xs mt-1">{errors.expiry_date}</p>}
                        </div>

                        <div>
                            <Label htmlFor="cvv" className="text-sm font-medium">
                                CVV *
                            </Label>
                            <Input
                                id="cvv"
                                type="password"
                                className={`mt-1 ${errors.cvv ? "border-red-500" : ""}`}
                                value={dataDialog.cvv || ""}
                                onChange={handleCVVChange}
                                placeholder={cardType === "amex" ? "1234" : "123"}
                                maxLength={cardType === "amex" ? 4 : 3}
                            />
                            {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                        </div>
                    </div>

                    {/* <div>
                        <Label htmlFor="billingAddress" className="text-sm font-medium">
                            Billing Address *
                        </Label>
                        <Input
                            id="billingAddress"
                            className={`mt-1 ${errors.billing_address ? "border-red-500" : ""}`}
                            value={dataDialog.billing_address || ""}
                            onChange={(e) => setCC((prev: any) => ({ ...prev, billing_address: e.target.value }))}
                            placeholder="123 Main Street"
                        />
                        {errors.billing_address && <p className="text-red-500 text-xs mt-1">{errors.billing_address}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="city" className="text-sm font-medium">
                                City *
                            </Label>
                            <Input
                                id="city"
                                className={`mt-1 ${errors.city ? "border-red-500" : ""}`}
                                value={dataDialog.city || ""}
                                onChange={(e) => setCC((prev: any) => ({ ...prev, city: e.target.value }))}
                                placeholder="New York"
                            />
                            {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                        </div>

                        <div>
                            <Label htmlFor="postalCode" className="text-sm font-medium">
                                Postal Code *
                            </Label>
                            <Input
                                id="postalCode"
                                className={`mt-1 ${errors.postal_code ? "border-red-500" : ""}`}
                                value={dataDialog.postal_code || ""}
                                onChange={(e) => setCC((prev: any) => ({ ...prev, postal_code: e.target.value }))}
                                placeholder="10001"
                            />
                            {errors.postal_code && <p className="text-red-500 text-xs mt-1">{errors.postal_code}</p>}
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="country" className="text-sm font-medium">
                            Country *
                        </Label>
                        <Input
                            id="country"
                            className={`mt-1 ${errors.country ? "border-red-500" : ""}`}
                            value={dataDialog.country || ""}
                            onChange={(e) => setCC((prev: any) => ({ ...prev, country: e.target.value }))}
                            placeholder="United States"
                        />
                        {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
                    </div> */}

                    {/* Security Notice */}
                    Your payment information is encrypted and secure. We never store your credit card details.

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                        <Button onClick={onCreate} className="flex-1 cursor-pointer" disabled={!isFormValid}>
                            Upgrade Plan
                        </Button>
                        <Button variant="outline" onClick={onCancel} className="cursor-pointer bg-transparent">
                            Cancel
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
