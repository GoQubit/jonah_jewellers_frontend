"use client"

interface AmountSelectorProps {
  monthlyAmount: number
  setMonthlyAmount: (amount: number) => void
}

export function AmountSelector({ monthlyAmount, setMonthlyAmount }: AmountSelectorProps) {
  const popularAmounts = [2000, 3000, 5000]
  // TEMP for live autopay testing: set back to 2000 after the test.
  const MIN_KITTY_AMOUNT = 1

  // 🧠 Handle input with validation
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    // ✅ Regex: only digits (no negative or special chars)
    const regex = /^[0-9]*$/
    if (!regex.test(value)) return

    const num = Number(value)

    // ✅ Restrict range MIN_KITTY_AMOUNT–100000
    if (num < 0) return // ignore negatives
    if (num > 100000) return // ignore above 1 lakh

    setMonthlyAmount(num)
  }

  return (
    <div>
      <label className="block text-sm font-medium text-ink mb-2">
        Monthly Kitty Account*
      </label>

      <div className="relative mb-4 font-nunito">
        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
          ₹
        </span>
        <input
          type="text"
          value={monthlyAmount === 0 ? "" : monthlyAmount}
          onChange={handleChange}
          className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-brand"
          placeholder="5,000"
        />
      </div>

      <p className="text-sm text-muted-foreground mb-4 font-nunito">
        *Minimum investment: ₹{MIN_KITTY_AMOUNT} per month
      </p>

      <div>
        <p className="text-sm text-muted-foreground mb-2 font-nunito">
          Quick select popular amounts:
        </p>
        <div className="flex gap-2 md:gap-4">
          {popularAmounts.map((amount) => (
            <button
              key={amount}
              onClick={() => setMonthlyAmount(amount)}
              className={`px-6 py-2 rounded-lg text-sm transition-colors font-nunito ${
                monthlyAmount === amount
                  ? "bg-ink text-white shadow-soft"
                  : "bg-white text-ink shadow-soft hover:bg-gold-50"
              }`}
            >
              ₹{amount.toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      {/* ⚠️ Optional hint for user */}
      {monthlyAmount > 0 && monthlyAmount < MIN_KITTY_AMOUNT && (
        <p className="text-red-500 text-sm mt-2 font-nunito">
          Minimum amount should be ₹{MIN_KITTY_AMOUNT}
        </p>
      )}
      {monthlyAmount > 100000 && (
        <p className="text-red-500 text-sm mt-2 font-nunito">
          Maximum allowed is ₹1,00,000
        </p>
      )}
    </div>
  )
}
