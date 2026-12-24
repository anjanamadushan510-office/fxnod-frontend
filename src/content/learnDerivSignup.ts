/**
 * Opening a Deriv account. Deriv's sign-up page was walked through, without
 * creating an account, on the date in `SIGNUP_CHECKED`. Deriv changes that
 * page without notice: walk through it again before editing the steps.
 */
import { RISK_NOTE, type Guide } from "./guides";

export const SIGNUP_CHECKED = "25 December 2026";

export const DERIV_SIGNUP_GUIDES: Guide[] = [
  {
    slug: "how-to-create-a-deriv-account",
    title: "How to create a Deriv account, step by step",
    description:
      "How to open a Deriv account: choose your country, sign up with Google, Facebook, Apple, email or phone, start on demo, and what to prepare for verification.",
    tag: "Deriv questions",
    published: "2026-12-25",
    updated: "2026-12-25",
    image: "/assets/login-slide-1.jpg",
    signupFirst: true,
    answer:
      "To create a Deriv account, open Deriv's sign-up page, select the country you live in, then sign up with Google, Facebook, Apple, an email address or a phone number. Opening an account is free and needs no deposit. You must be 18 or older, and you can practise on the demo account with virtual funds before adding any money.",
    body: [
      { type: "h2", text: "Create the account" },
      {
        type: "steps",
        items: [
          { title: "Open Deriv's sign-up page", text: "Use the button on this page or type deriv.com yourself. The address bar should show a deriv.com address before you enter anything." },
          { title: "Select your country or region", text: "Deriv shows the products and services it offers where you live. Choose the country you really live in, because verification documents have to match it." },
          { title: "Choose how to sign up", text: "Deriv offers Google, Facebook and Apple, or an email address or phone number. You will need the same method to log in later, so pick one you will keep." },
          { title: "Follow the steps on Deriv's screen", text: "Use your own legal name and details, exactly as they appear on your identity document." },
          { title: "Start on the demo account", text: "It holds virtual funds. Learn how one contract behaves before you think about a deposit." },
        ],
      },
      { type: "h2", text: "What you need" },
      {
        type: "table",
        head: ["What", "When"],
        rows: [
          ["An email address, phone number, or a Google, Facebook or Apple account", "To sign up"],
          ["To be 18 or older", "To sign up"],
          ["A deposit", "Only to trade real money, not for demo"],
          ["Identity card, driving licence or passport", "When Deriv asks you to verify your identity"],
          ["Proof of address, such as a utility bill or bank statement", "When Deriv asks you to verify your address"],
        ],
      },
      { type: "h2", text: "If your country is not in the list" },
      {
        type: "p",
        text: "Deriv accepts residents of certain countries only, and that can change. If you cannot select yours, Deriv does not offer you an account. Do not choose another country or use a VPN: verification asks for documents that show where you live, and an account opened against the terms can be closed.",
      },
      { type: "h2", text: "One account per person" },
      {
        type: "p",
        text: "Deriv's help centre says each person can have only one Deriv account. Demo and real trading accounts sit inside it. If you signed up before, log in or recover that account instead of opening a second one.",
      },
      { type: "h2", text: "Forex, options or synthetic indices?" },
      {
        type: "p",
        text: "One Deriv login leads to several products. Options, such as Rise/Fall, risk a fixed stake. CFDs on forex and other markets are traded on Deriv MT5 and Deriv cTrader and use leverage. Synthetic indices are simulated markets that run at all hours. What you see depends on your country. Try each on demo first.",
      },
      { type: "h2", text: "After you sign up" },
      {
        type: "list",
        items: [
          "Trade by hand on Deriv's own platforms, on the demo account.",
          "Or connect the account to a tool. FXNOD is a separate terminal for Deriv accounts, with manual trading, a no-code bot builder and ready-made bots. You approve the connection on Deriv's page, and your balance stays at Deriv.",
          "Set the most you are willing to lose before any deposit.",
        ],
      },
      RISK_NOTE,
    ],
    faq: [
      { q: "Is it free to open a Deriv account?", a: "Yes. Deriv says creating an account is free and that you need funds only when you are ready to trade real money." },
      { q: "Can I create a Deriv account without a deposit?", a: "Yes. You can open the account and use the demo account's virtual funds without depositing." },
      { q: "Can I sign up to Deriv with Google or Apple?", a: `Yes. On ${SIGNUP_CHECKED} Deriv's sign-up page offered Google, Facebook, Apple, and an email address or phone number.` },
      { q: "How old do I have to be?", a: "18 or older." },
      { q: "Do I need a Deriv account to use FXNOD?", a: "Yes, to trade with it. FXNOD places trades on your own Deriv account, demo or real, after you approve the connection on Deriv's page." },
    ],
    related: ["how-to-trade-on-deriv-for-beginners", "deriv-account-verification", "deriv-demo-account-explained", "connect-deriv-account"],
  },
];
