/**
 * The landing page's questions. One list feeds both the visible FAQ and the
 * FAQPage structured data, so the two cannot say different things.
 *
 * Every answer here is a public statement about what the product does today.
 * Change it in the same commit that changes the product.
 */
export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: "What is FXNOD?",
    a: "FXNOD is a web trading terminal for Deriv accounts. It has three tools: Trade Pilot for placing trades by hand, Bot Forge for building your own bot without code, and Auto Hub for starting a ready-made bot. FXNOD is an independent product and is not owned, operated or endorsed by Deriv.",
  },
  {
    q: "How do I get started?",
    a: "Create an FXNOD account with your email and confirm it with the code FXNOD emails you. All three tools are free and open at once. Then connect your Deriv account from Connected Accounts. You sign in on Deriv's own page, so FXNOD never sees your Deriv password. Start on your Deriv demo account to try every tool with virtual funds.",
  },
  {
    q: "Is FXNOD free?",
    a: "Yes, FXNOD is completely free to use. Trade Pilot, Bot Forge and Auto Hub are open to every account, on demo and real Deriv accounts, with no package, subscription or sign-up fee. On a real account your own stake is still at risk on every trade.",
  },
  {
    q: "Do I need to pay or add a card?",
    a: "No. FXNOD asks for no card, and you do not need to top up your FXNOD Wallet to use the tools. You trade with the balance in your own Deriv account, which you fund on Deriv.",
  },
  {
    q: "What is the difference between Bot Forge and Auto Hub?",
    a: "In Bot Forge you design the bot: what it buys, when it enters, how it sizes each stake and when it stops. In Auto Hub the strategy is already built by FXNOD, and you choose a market and one of its fixed plans.",
  },
  {
    q: "Does FXNOD work with Binance or Bybit?",
    a: "Not yet. Deriv is the only venue that is live. Tools for Bybit and Binance are planned and are marked coming soon.",
  },
  {
    q: "Can I send FXNOD Wallet funds to Deriv?",
    a: "Not yet; transfers to Deriv are coming soon. You do not need the FXNOD Wallet to use the tools. Every trade uses the balance in your own Deriv account.",
  },
  {
    q: "Can a trading bot guarantee a profit?",
    a: "No. A bot follows its rules without getting tired or emotional, and that is all it does. It can lose every trade it places. Set a stop loss, test on a demo account first, and only trade money you can afford to lose.",
  },
];
