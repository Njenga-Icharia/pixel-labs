import ResearchContext from "@/components/ResearchContext";

export default function ResearchContextPart2() {
  return (
    <ResearchContext
      sectionBg="bg-[#050208]"
      cardBg="bg-[#0e0817]"
      cardHoverBg="hover:bg-[#150c24]"
      borderColor="border-purple-500/20"
      cardHoverBorder="hover:border-cyan-400/50"
      headingColor="text-white"
      bodyColor="text-slate-300"
      accentText="text-cyan-300"
      accentBarBg="bg-gradient-to-r from-cyan-400 to-[#9333ea]"
      badgeClass="border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
      activeTabClass="border-cyan-400/70 bg-[#150c24]"
      rowHoverClass="hover:bg-purple-500/10"
      eyebrow="Part 02 — Problem Domain & Research"
      title="Investigating Mobile Money at the Desk"
      subtitle="While M-PESA, MTN MoMo, and Airtel Money excel at quick phone transfers, small businesses and chama treasurers managing frequent payments at a computer face hidden fees, fragmented records, and irreversible errors."
      usersHeading="Primary & Accessible User Profiles"
      users={[
        {
          role: "Small Business Owner / Trader",
          goals: "Receive customer payments, pay suppliers, and reconcile daily sales.",
          constraints: "Busy and frequently interrupted; moderate digital skill; uses mid-range or shared laptops.",
        },
        {
          role: "Chama (Group) Treasurer",
          goals: "Track member contributions, execute payouts, and share transparent group records.",
          constraints: "High accountability to group members; many repeat transactions; zero tolerance for miscalculations.",
        },
        {
          role: "Freelancer or Salaried Worker",
          goals: "Receive client payouts, settle monthly bills, and manage savings.",
          constraints: "Comfortable with technology; prioritizes fast execution and low, predictable fees.",
        },
        {
          role: "Less Confident or Low-Vision User",
          goals: "Complete everyday transfers independently with confidence.",
          constraints: "Requires large scalable text, plain language, clear icons, and predictable step-by-step flows.",
        },
      ]}
      contextHeading="Context of Use"
      contexts={[
        { aspect: "Physical", description: "Shops, offices, cybercafes, and homes with frequent interruptions." },
        { aspect: "Technical", description: "Mid- and low-cost laptops, shared computers, slow internet, and occasional power cuts." },
        { aspect: "Social", description: "Money is sensitive; trust is critical and phishing/scam anxiety is high." },
        { aspect: "Timing", description: "Working hours, month-end reconciliation, and urgent supplier deadlines." },
        { aspect: "Risk", description: "Mistakes involve real money and are hard to reverse, making error cost severe." },
      ]}
      systemHeading="Assessment of Existing Systems (M-PESA Baseline)"
      systemIntro="Using M-PESA (My OneApp, USSD *334#, Till, Paybill, and Pochi la Biashara) as our East African baseline alongside MTN Mobile Money and Airtel Money:"
      systemRows={[
        { aspect: "Reach & Trust", strength: "Massive user base across USSD and mobile apps.", friction: "USSD menus are strictly linear and text-only." },
        { aspect: "Business Wallets", strength: "Till, Paybill, and Pochi separate business funds.", friction: "Multiple routes confuse users about where funds sit." },
        { aspect: "Feedback", strength: "SMS and in-app confirmation messages.", friction: "Unclear pending states cause accidental duplicate sends." },
        { aspect: "Fees & Limits", strength: "Published tariff sheets and KES 250k/500k limits.", friction: "Fees often appear late after transaction details are entered." },
        { aspect: "Records", strength: "Digital statements and history exist.", friction: "Searching, filtering, and exporting on a phone is slow." },
        { aspect: "Error Recovery", strength: "PIN check and recipient name confirmation.", friction: "Fixing a wrong number relies on recipient goodwill or support." },
      ]}
    />
  );
}
