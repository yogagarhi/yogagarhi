import Link from "next/link";
import { RETREATS_DATA } from "@/constants/retreats";

// Cheapest 7-day Bali private room in src/constants/retreats.ts (campusPricing).
// Retreat prices are per person (the retreat page shows "/ person"), so two guests pay double.
const privateFrom7 = Math.min(
  ...(RETREATS_DATA["bali-7-days"].campusPricing ?? [])
    .filter((room) => room.roomType.startsWith("Private"))
    .map((room) => Number(room.discountedPrice.replace(/[^0-9.]/g, "")))
);
const privatePerPerson = `US$${privateFrom7.toLocaleString("en-US")}`;
const privateForTwo = `US$${(privateFrom7 * 2).toLocaleString("en-US")}`;

export default function CouplesRetreatBaliContent() {
  return (
    <>
      <p>A couples retreat in Bali is a chance to slow down together: shared mornings on the mat, simple healthy food, rice fields instead of screens, and time to actually talk. It can be a honeymoon, an anniversary, a reset after a busy year, or simply a holiday that leaves you both feeling better rather than more tired.</p>
      <p>This guide explains the different kinds of couples retreats in Bali, what a yoga retreat for two looks like day to day, how to choose between Ubud and the coast, what it costs, and the things couples should check before booking. We run <Link href="/retreat/bali">Bali yoga retreats</Link> at our ashram near Ubud and regularly welcome couples, so we have added what works well for them.</p>

      <div className="quick-answer"><h2>Quick answer</h2><ul>
      <li><strong>What is it?</strong> A retreat you join together, usually with daily yoga and meditation, healthy meals and free time to explore.</li>
      <li><strong>Room:</strong> book a <strong>private room</strong> so you have your own space. At YogaGarhi, private rooms are available for couples.</li>
      <li><strong>Do both partners need yoga experience?</strong> No. Most yoga retreats welcome complete beginners.</li>
      <li><strong>Where?</strong> Ubud for calm, nature and culture; the coast for beaches and nightlife.</li>
      <li><strong>How long?</strong> 7 days is the sweet spot for most couples; 3 days works as a short reset.</li>
      <li><strong>When?</strong> The drier months, roughly April to October, are the most popular.</li>
      </ul></div>

      <nav className="toc"><p><strong>In this guide</strong></p><ol>
      <li><a href="#types">Types of couples retreats in Bali</a></li>
      <li><a href="#why-yoga">Why a yoga retreat works so well for couples</a></li>
      <li><a href="#day">What a day looks like</a></li>
      <li><a href="#different-levels">When one of you is a beginner</a></li>
      <li><a href="#where">Ubud or the coast?</a></li>
      <li><a href="#activities">Things to do together near Ubud</a></li>
      <li><a href="#cost">How much does a couples retreat in Bali cost?</a></li>
      <li><a href="#yogagarhi">Couples at YogaGarhi</a></li>
      <li><a href="#when">Best time to go</a></li>
      <li><a href="#checklist">Questions to ask before you book</a></li>
      <li><a href="#faq">FAQs</a></li>
      </ol></nav>

      <h2 id="types">Types of couples retreats in Bali</h2>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th>Type</th><th>What happens</th><th>Best for</th></tr></thead>
       <tbody>
        <tr><td>Yoga and meditation retreat</td><td>Daily yoga, meditation and breathwork in a small group, healthy meals, free afternoons</td><td>Couples who want a calm routine and to feel healthier together</td></tr>
        <tr><td>Romantic spa / honeymoon package</td><td>Couples massages, flower baths, private dinners, pool villa</td><td>Pure relaxation and celebration; bigger budgets</td></tr>
        <tr><td>Relationship / therapy retreat</td><td>Guided communication workshops with a therapist or coach</td><td>Couples working through a specific challenge</td></tr>
        <tr><td>Tantra / partner retreat</td><td>Partner exercises, connection practices, workshops</td><td>Couples who want an intimate, workshop-based program</td></tr>
        <tr><td>Adventure retreat</td><td>Hikes, surfing, diving, volcano sunrise treks</td><td>Active couples</td></tr>
       </tbody>
      </table>
      </div>
      <p>This guide focuses on yoga retreats, which combine structure, rest and shared experience without asking you to work through your relationship in front of a group.</p>

      <h2 id="why-yoga">Why a yoga retreat works so well for couples</h2>
      <ul>
      <li><strong>A shared rhythm:</strong> you wake, practise, eat and rest at the same times, which most couples rarely do at home.</li>
      <li><strong>Time together and apart:</strong> you share the mat and meals, but you also have quiet time, and each of you can join an activity the other skips.</li>
      <li><strong>No planning:</strong> meals, classes and the schedule are sorted, so you are not negotiating every decision.</li>
      <li><strong>Healthy habits you can take home:</strong> a short morning practice together is one of the best things couples bring back.</li>
      <li><strong>A gentle social side:</strong> a small group means good conversations at dinner, without the pressure of a party resort.</li>
      </ul>

      <h2 id="day">What a day on a couples yoga retreat looks like</h2>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th>Time</th><th>Activity</th></tr></thead>
       <tbody>
        <tr><td>Early morning</td><td>Meditation and pranayama (breathwork)</td></tr>
        <tr><td>Morning</td><td>Yoga class, then a healthy breakfast</td></tr>
        <tr><td>Midday</td><td>Free time: rest, a massage, a walk through the rice fields</td></tr>
        <tr><td>Afternoon</td><td>Second session: gentle yoga, yin, a workshop or philosophy talk</td></tr>
        <tr><td>Evening</td><td>Dinner together, then a quiet night</td></tr>
       </tbody>
      </table>
      </div>
      <p>Exact times vary by retreat. Our own sample timetable is in our <Link href="/blogs/yoga-teacher-training-schedule">yoga schedule guide</Link>.</p>

      <h2 id="different-levels">When one of you is a beginner</h2>
      <p>This is the most common worry we hear: &quot;My partner practises yoga, I have never done it.&quot; It is rarely a problem.</p>
      <ul>
      <li>Good teachers give options for every pose, so you can practise side by side at different levels.</li>
      <li>Meditation and breathwork are new for most people, so you start them together.</li>
      <li>Choose a retreat that clearly welcomes beginners, and tell the teachers your levels when you arrive.</li>
      <li>Avoid comparing. The point is to share the experience, not to match each other.</li>
      </ul>
      <p>Our guide to <Link href="/blogs/yoga-retreats-for-beginners">yoga retreats for beginners</Link> explains what to expect on day one.</p>

      <h2 id="where">Ubud or the coast?</h2>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th></th><th>Ubud and central Bali</th><th>Seminyak / Canggu / Uluwatu</th></tr></thead>
       <tbody>
        <tr><td>Mood</td><td>Green, peaceful, spiritual</td><td>Beach clubs, sunsets, nightlife</td></tr>
        <tr><td>Best for</td><td>Yoga, meditation, culture, slow days</td><td>Beach time, surfing, social evenings</td></tr>
        <tr><td>Evenings</td><td>Quiet and early</td><td>Lively</td></tr>
        <tr><td>Romantic highlights</td><td>Rice terraces, jungle views, temple visits</td><td>Ocean sunsets, cliff-top dinners</td></tr>
       </tbody>
      </table>
      </div>
      <p>Many couples do both: a retreat in Ubud, then a few beach days before flying home. Read more about the area in our guide to <Link href="/blogs/yoga-in-ubud">yoga in Ubud</Link>.</p>

      <h2 id="activities">Things to do together near Ubud</h2>
      <ul>
      <li><strong>Tegallalang rice terraces:</strong> go early in the morning, before the crowds and the heat.</li>
      <li><strong>Campuhan Ridge Walk:</strong> an easy walk along a grassy ridge, beautiful at sunrise or sunset.</li>
      <li><strong>Tirta Empul water temple:</strong> a traditional water purification ritual. Wear a sarong and follow local guidance.</li>
      <li><strong>A Balinese cooking class:</strong> a fun, hands-on morning, and a skill to take home.</li>
      <li><strong>A couples massage:</strong> Balinese massage is gentle and widely available in Ubud.</li>
      <li><strong>Waterfalls:</strong> several are within a short drive of Ubud; go on a weekday morning.</li>
      <li><strong>Mount Batur sunrise:</strong> an early-start hike for active couples.</li>
      </ul>
      <p>Rest is part of the retreat too, so choose one or two outings rather than filling every afternoon.</p>

      <h2 id="cost">How much does a couples retreat in Bali cost?</h2>
      <p>Prices depend mostly on the room, the length and how much is included. A guide:</p>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th>Type</th><th>Length</th><th>What to expect</th></tr></thead>
       <tbody>
        <tr><td>Ashram yoga retreat, private room (YogaGarhi)</td><td>7 days</td><td>From {privatePerPerson} per person ({privateForTwo} for two), including yoga, meditation and meals</td></tr>
        <tr><td>Mid-range yoga retreat, private room</td><td>7 days</td><td>Usually a few thousand US dollars per couple</td></tr>
        <tr><td>Luxury resort honeymoon or spa package</td><td>5 to 7 days</td><td>Often well above US$5,000 per couple</td></tr>
       </tbody>
      </table>
      </div>
      <p>Always check whether a price is <strong>per person or per couple</strong>; this is the most common confusion. Flights, visa and insurance are extra. For full numbers in USD and AUD, see our guide to <Link href="/blogs/bali-yoga-retreat-cost">Bali yoga retreat costs</Link>.</p>

      <h2 id="yogagarhi">Couples at YogaGarhi</h2>
      <p>Our Bali ashram is in Gianyar, a short drive from central Ubud, surrounded by greenery. Couples join our regular small-group retreats:</p>
      <ul>
      <li><strong>Private rooms for couples:</strong> you have your own room together.</li>
      <li><strong>Beginners welcome:</strong> no experience needed for either of you.</li>
      <li><strong>Daily yoga and meditation</strong> with experienced teachers, plus healthy vegetarian meals.</li>
      <li><strong>Free time</strong> each day to rest or explore Ubud together.</li>
      </ul>
      <p>Choose your length:</p>
      <ul>
      <li><Link href="/retreat/bali/3-days">3 day retreat in Bali</Link>: a long-weekend reset for two.</li>
      <li><Link href="/retreat/bali/7-days">7 day yoga retreat in Ubud</Link>: our most popular choice for couples.</li>
      <li><Link href="/retreat/bali/14-days">14 day retreat</Link>: for couples who want a real lifestyle reset.</li>
      </ul>
      <p>Some couples go further and train together. Our <Link href="/100-hour-yoga-teacher-training-in-bali">100 hour yoga course in Bali</Link> is a good first step, and the full <Link href="/200-hour-yoga-teacher-training-in-bali">200 hour yoga teacher training in Bali</Link> is a month you will never forget.</p>
      <p>Travelling alone instead? See our <Link href="/blogs/womens-retreat-bali">guide for women travelling solo in Bali</Link>.</p>

      <h2 id="when">Best time for a couples retreat in Bali</h2>
      <p>Bali is warm all year. The drier months, roughly April to October, are the most popular, with July and August the busiest. November to March is the wet season: short, heavy showers, fewer crowds and very green scenery. Our <Link href="/blogs/bali-weather-by-month">Bali weather by month</Link> guide helps you choose.</p>

      <h2 id="checklist">Questions couples should ask before booking</h2>
      <ol>
      <li>Is the price per person or per couple?</li>
      <li>Is a private room with a double bed available, and what does it cost?</li>
      <li>Is the retreat suitable for complete beginners?</li>
      <li>Can one partner skip a session or join a different activity?</li>
      <li>What is included: meals, airport transfer, excursions, massages?</li>
      <li>How big is the group?</li>
      <li>What is the deposit and cancellation policy?</li>
      <li>Can we talk to the team before booking?</li>
      </ol>

      <h2>Considering India instead?</h2>
      <p>If you would like a more traditional, spiritual setting, our <Link href="/retreat/rishikesh">yoga retreats in Rishikesh</Link> are on the banks of the Ganges. Our <Link href="/blogs/bali-vs-rishikesh-yoga-teacher-training">Bali vs Rishikesh comparison</Link> explains the differences.</p>
      <p>Ready to plan? <Link href="/contact-us">Message us</Link> about private rooms and dates, or <Link href="/apply-now">apply now</Link> to hold your place.</p>

      <h2 id="faq">Frequently asked questions</h2>

      <h3>Is Bali good for a couples retreat?</h3>
      <p>Yes. Bali combines warm weather, beautiful nature, a strong yoga culture and good-value retreats, which makes it one of the most popular places in the world for couples to travel and practise together.</p>

      <h3>Can couples share a room at a yoga retreat?</h3>
      <p>Usually, yes, in a private room. At YogaGarhi, couples can book a private room together.</p>

      <h3>Do we both need yoga experience?</h3>
      <p>No. Most yoga retreats welcome complete beginners, and teachers offer options so partners at different levels can practise side by side.</p>

      <h3>How much does a couples retreat in Bali cost?</h3>
      <p>It depends on the room, the length and what is included. Simple yoga retreats are far cheaper than luxury resort packages. Always check whether the price is per person or per couple.</p>

      <h3>Is Ubud or Seminyak better for couples?</h3>
      <p>Ubud suits couples who want yoga, nature and quiet evenings. Seminyak, Canggu and Uluwatu suit couples who want beaches, sunsets and nightlife.</p>

      <h3>Is a yoga retreat good for a honeymoon?</h3>
      <p>Yes, for couples who want a calm, healthy start rather than a party trip. Many honeymooners combine a week of retreat in Ubud with a few beach days.</p>

      <h3>How long should a couples retreat be?</h3>
      <p>Seven days is ideal for most couples. Three days works as a short reset, and fourteen days gives time for real change in habits.</p>

      <h3>When is the best time for a couples retreat in Bali?</h3>
      <p>The drier months, roughly April to October, are the most popular. The wet season, November to March, is quieter and greener.</p>

      <p><em>Written by Rahul Singh Kotiyal, co-founder of YogaGarhi, which runs yoga retreats and teacher trainings in Bali, Rishikesh and Varkala. Prices and options can change; contact us for current availability.</em></p>
    </>
  );
}
