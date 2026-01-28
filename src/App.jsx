import { useState } from "react";
import InputComponent from "../components/InputComponent";
import useCurrencyInfo from "../hooks/useCurrencyInfo";
import { Typewriter } from "react-simple-typewriter";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("pkr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currency = useCurrencyInfo(from);
  const currencyOptions = Object.keys(currency);

  const swapCurrency = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    setConvertedAmount(amount * currency[to]);
  };

  return (
    <div className="min-h-screen pt-15 bg-linear-to-br from-gray-900 via-gray-800 to-black flex flex-col items-center">
      <h3 className="text-amber-400 text-center text-5xl font-bold tracking-wide ">
        Exchange Rates Made Simple
      </h3>
      <p className="text-gray-200 text-center text-2xl mt-8">
        <Typewriter
          words={[
            "Check live currency rates and convert amounts instantly.",
            "No confusion. No delays. Just accurate results.",
          ]}
          loop={0}
          cursor
          cursorStyle="|"
          typeSpeed={50}
          deleteSpeed={50}
          delaySpeed={1000}
        />
      </p>

      <div className="w-full mt-16 flex justify-center px-4">
        <div className="w-full max-w-md rounded-2xl p-6 bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
            className="space-y-3"
          >
            <InputComponent
              label="From"
              amount={amount}
              currencyOptions={currencyOptions}
              onCurrencyChange={(currency) => setFrom(currency)}
              onAmountChange={(amount) => setAmount(amount)}
              selectCurrency={from}
            />

            <div className="flex justify-center">
              <button
                type="button"
                onClick={swapCurrency}
                className="px-4 py-1.5 text-sm font-semibold
              bg-linear-to-r from-blue-500 to-indigo-600
              text-white rounded-full shadow-lg
              hover:scale-105 active:scale-95 transition"
              >
                ⇅ Swap
              </button>
            </div>

            <InputComponent
              label="To"
              amount={convertedAmount}
              currencyOptions={currencyOptions}
              onCurrencyChange={(currency) => setTo(currency)}
              selectCurrency={to}
            />

            <button
              type="submit"
              className="w-full mt-2 py-3 text-md font-semibold rounded-xl
            bg-linear-to-r from-blue-600 to-indigo-600
            text-white shadow-xl
            hover:from-blue-500 hover:to-indigo-500
            active:scale-[0.90] transition"
            >
              Convert {from.toUpperCase()} → {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
export default App;
