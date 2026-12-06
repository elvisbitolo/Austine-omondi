"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaCommentDots, FaTimes, FaPaperPlane, FaWhatsapp } from "react-icons/fa";
import { SITE, SOCIAL, DONATE } from "../_lib/constants";
import styles from "./Chatbot.module.css";

const KNOWLEDGE = [
  { terms: ["hello", "hi", "hey", "jambo", "habari", "mambo", "sasa"], answer: "Jambo! Karibu. I'm the campaign assistant. I can help with Austine's background, manifesto, events, volunteering, voter information and campaign contacts." },
  { terms: ["who", "austine", "candidate", "aspirant", "background", "about"], answer: "Austine Omondi is an MCA aspirant for Karura Ward in the 2027 Kenyan General Elections. He is an educator, youth leader, environmentalist and philanthropist, and founded Brilliant Angels CBO in Githogoro.", link: ["/about", "Read Austine's biography"] },
  { terms: ["mca", "county assembly", "role", "responsibility"], answer: "An MCA (Member of County Assembly) represents a ward in the County Assembly. The role includes representing residents, participating in county law-making, oversight of the county executive and approving county plans and budgets." },
  { terms: ["manifesto", "promise", "policy", "agenda", "plan", "vision", "priority"], answer: "The manifesto covers education and youth empowerment, environmental conservation, healthcare and social welfare, infrastructure, jobs and SME support, transparency, sports and talent, and community security.", link: ["/manifesto", "Explore the manifesto"] },
  { terms: ["event", "rally", "meeting", "registration", "id card", "calendar"], answer: "Campaign events and community activities are published on the Events page. Check there for the latest confirmed information.", link: ["/events", "View campaign events"] },
  { terms: ["election", "vote", "2027", "general election", "when"], answer: "The next Kenyan General Election is scheduled for August 2027. The homepage countdown tracks the scheduled election date." },
  { terms: ["whatsapp", "group", "chat"], answer: "You can contact the campaign team directly or join its WhatsApp community using the official campaign link." , external: [SOCIAL.whatsapp, "Join WhatsApp group"] },
  { terms: ["volunteer", "support", "join", "help", "involved", "participate"], answer: "Thank you for your interest. The campaign welcomes people who want to volunteer, share ideas or support community activities. Use the contact page to get in touch.", link: ["/contact", "Volunteer or contact the team"] },
  { terms: ["where", "karura", "location", "nairobi", "westlands", "ward"], answer: "Karura Ward is in Westlands Constituency, Nairobi City County, Kenya." },
  { terms: ["contact", "phone", "call", "email", "number", "reach"], answer: `You can reach the campaign on ${SITE.phone[0]} or ${SITE.phone[1]}, or email ${SITE.email}.`, link: ["/contact", "Open contact page"] },
  { terms: ["brilliant", "cbo", "school", "githogoro", "sulwe", "adopt a child"], answer: "Brilliant Angels CBO was founded by Austine and works in Githogoro through community education and mentorship initiatives.", external: ["https://brilliant-angel-cbo.vercel.app", "Visit Brilliant Angels"] },
  { terms: ["mpesa", "donate", "donation", "contribute", "bank", "paybill", "fund"], answer: `The website lists the campaign's M-Pesa and bank contribution instructions. M-Pesa: ${DONATE.mpesa}. KCB Paybill: ${DONATE.bank.paybill}; account: ${DONATE.bank.account}. Please verify payment details with the campaign team before sending.`, link: ["/support", "View support information"] },
  { terms: ["polling", "station", "registered voter", "voter", "registration"], answer: "The Voter Information page contains the polling-centre and station breakdown currently published on this website. These figures are historical 2022 register data, not live registration totals.", link: ["/voters", "View voter information"] },
  { terms: ["education", "bursary", "school", "youth", "jobs", "health", "road", "security", "environment", "sports"], answer: "These topics are addressed in the campaign manifesto. It outlines proposals covering education, youth opportunities, healthcare, infrastructure, environmental conservation, sports and community safety.", link: ["/manifesto", "Read the manifesto"] },
];

const QUICK_QUESTIONS = ["Who is Austine?", "What is an MCA?", "What's in the manifesto?", "How can I volunteer?", "How do I contact the team?", "How can I support?"];
const GREETING = "Jambo! I'm the campaign website assistant. Ask me about Austine, the manifesto, campaign events, volunteering or contact details.";
const STOP_WORDS = new Set(["the", "a", "an", "is", "are", "what", "how", "can", "i", "do", "for", "to", "of", "and", "in", "on", "me", "my", "please", "tell", "about"]);

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function getReply(message) {
  const query = normalize(message);
  const tokens = query.split(" ").filter((word) => word.length > 2 && !STOP_WORDS.has(word));
  let best = null;
  let bestScore = 0;

  for (const item of KNOWLEDGE) {
    const score = item.terms.reduce((total, term) => {
      const normalizedTerm = normalize(term);
      if (query.includes(normalizedTerm)) return total + (normalizedTerm.includes(" ") ? 3 : 2);
      return total + (tokens.includes(normalizedTerm) ? 1 : 0);
    }, 0);
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }

  return bestScore > 0 ? best : null;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, thinking, open]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  function send(value) {
    const clean = value.trim();
    if (!clean || thinking) return;
    setMessages((current) => [...current, { role: "user", text: clean }]);
    setInput("");
    setThinking(true);

    timerRef.current = window.setTimeout(() => {
      const match = getReply(clean);
      const response = match
        ? { role: "bot", text: match.answer, link: match.link, external: match.external }
        : { role: "bot", text: "I don't have a verified answer for that yet. Try asking about Austine, his manifesto, events, volunteering, voter information, contributions or contact details. You can also reach the campaign team directly." };
      setMessages((current) => [...current, response]);
      setThinking(false);
    }, 180);
  }

  function openPanel() {
    setOpen(true);
    if (messages.length === 0) setMessages([{ role: "bot", text: GREETING }]);
  }

  const whatsappHref = `https://wa.me/254${SITE.phone[0].slice(1)}?text=${encodeURIComponent("Hello Austine, I have a question about the campaign.")}`;

  return (
    <>
      {open && (
        <section className={styles.panel} role="dialog" aria-modal="false" aria-label="Campaign assistant">
          <div className={styles.header}>
            <div className={styles.headerInfo}>
              <span className={styles.avatar}><FaCommentDots /></span>
              <div><p className={styles.headerTitle}>Campaign Assistant</p><p className={styles.headerSub}>Karura Ward · Website help</p></div>
            </div>
            <button className={styles.close} onClick={() => setOpen(false)} aria-label="Close chat"><FaTimes /></button>
          </div>
          <div className={styles.body} aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={message.role === "user" ? styles.msgUser : styles.msgBot}>
                <span>{message.text}</span>
                {message.link && <Link href={message.link[0]} className={styles.answerLink}>{message.link[1]}</Link>}
                {message.external && <a href={message.external[0]} target="_blank" rel="noopener noreferrer" className={styles.answerLink}>{message.external[1]}</a>}
              </div>
            ))}
            {thinking && <div className={styles.msgBot} aria-label="Assistant is thinking"><span className={styles.dots}><span /><span /><span /></span></div>}
            {messages.length <= 1 && <div className={styles.quick}>{QUICK_QUESTIONS.map((question) => <button key={question} className={styles.quickBtn} onClick={() => send(question)}>{question}</button>)}</div>}
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.handoff}><FaWhatsapp /> Contact campaign team</a>
            <div ref={endRef} />
          </div>
          <form className={styles.inputRow} onSubmit={(event) => { event.preventDefault(); send(input); }}>
            <input className={styles.input} type="text" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask a campaign question…" aria-label="Type your question" maxLength={300} />
            <button type="submit" className={styles.send} aria-label="Send message" disabled={thinking || !input.trim()}><FaPaperPlane /></button>
          </form>
        </section>
      )}
      <button className={`${styles.toggle} ${open ? styles.hide : ""}`} onClick={openPanel} aria-label="Open campaign assistant chat" aria-expanded={open}><FaCommentDots /></button>
    </>
  );
}
