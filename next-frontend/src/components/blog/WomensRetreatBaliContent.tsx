import Link from "next/link";
import Image from "next/image";
import { RETREATS_DATA } from "@/constants/retreats";

// Cheapest 7-day private room in src/constants/retreats.ts (campusPricing), e.g. "US$700".
const privateFrom7 = (() => {
  const prices = (RETREATS_DATA["bali-7-days"].campusPricing ?? [])
    .filter((room) => room.roomType.startsWith("Private"))
    .map((room) => Number(room.discountedPrice.replace(/[^0-9.]/g, "")));
  return `US$${Math.min(...prices).toLocaleString("en-US")}`;
})();

export default function WomensRetreatBaliContent() {
  return (
    <>
      <p>Bali is one of the most popular places in the world for women travelling alone, and a retreat is often the easiest way to do it: your room, meals, classes and company are sorted before you land. But &quot;women&apos;s retreat&quot; can mean very different things, from a luxury villa week with spa treatments to a simple ashram stay built around daily yoga and meditation.</p>
      <p>This guide explains the main types of women&apos;s retreats in Bali, how to stay safe as a solo woman, where to go, what it really costs in Australian and US dollars, and the questions to ask before you pay a deposit. We run <Link href="/retreat/bali">yoga retreats in Bali</Link> at our ashram near Ubud, where many of our guests are women travelling alone, so we have included what we see every week.</p>

      <div className="quick-answer"><h2>Quick answer</h2><ul>
      <li><strong>Is Bali good for a women&apos;s retreat?</strong> Yes. It is generally considered safe for solo women, with common-sense precautions (see the <a href="#safety">safety section</a>).</li>
      <li><strong>Women-only or mixed?</strong> Women-only retreats focus on circle work and connection; mixed yoga retreats focus on practice. Many women choose a mixed retreat with <strong>female-only shared rooms</strong>.</li>
      <li><strong>Where?</strong> Ubud for yoga, nature and culture; Canggu, Seminyak or Uluwatu for the beach.</li>
      <li><strong>Cost:</strong> from about US$650 (A$975) for a 7-day shared-room yoga retreat at our ashram, to A$3,000+ for small luxury villa retreats.</li>
      <li><strong>Best time:</strong> the drier months, roughly April to October.</li>
      </ul></div>

      <nav className="toc"><p><strong>In this guide</strong></p><ol>
      <li><a href="#types">Types of women&apos;s retreats in Bali</a></li>
      <li><a href="#women-only-vs-mixed">Women-only or mixed: which suits you?</a></li>
      <li><a href="#safety">Is Bali safe for solo women?</a></li>
      <li><a href="#where">Ubud or the beach?</a></li>
      <li><a href="#cost">How much does a women&apos;s retreat in Bali cost?</a></li>
      <li><a href="#yogagarhi">What a women&apos;s stay looks like at YogaGarhi</a></li>
      <li><a href="#when">Best time to go</a></li>
      <li><a href="#checklist">10 questions to ask before you book</a></li>
      <li><a href="#packing">What to pack</a></li>
      <li><a href="#faq">FAQs</a></li>
      </ol></nav>

      <h2 id="types">Types of women&apos;s retreats in Bali</h2>
      <p>Search &quot;women&apos;s retreat Bali&quot; and you will see everything from week-long healing programs to fitness bootcamps. Most fall into one of these groups:</p>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th>Type</th><th>What happens</th><th>Who it suits</th><th>Typical setting</th></tr></thead>
       <tbody>
        <tr><td>Yoga and meditation retreat</td><td>Daily yoga, meditation, breathwork, healthy meals, some free time</td><td>Women who want a calm routine and real practice, beginners included</td><td>Ubud, ashrams, jungle retreats</td></tr>
        <tr><td>Women&apos;s circle / feminine retreat</td><td>Sharing circles, journaling, ceremonies, embodiment work</td><td>Women looking for emotional connection and group support</td><td>Private villas, often women-only</td></tr>
        <tr><td>Luxury wellness / spa retreat</td><td>Massages, spa, pool time, some yoga, fine food</td><td>Rest and pampering; bigger budgets</td><td>Seminyak, Uluwatu, Ubud resorts</td></tr>
        <tr><td>Fitness retreat</td><td>Workouts, hikes, nutrition plans</td><td>Women with a fitness goal</td><td>Canggu, beach villas</td></tr>
        <tr><td>Healing / spiritual retreat</td><td>Energy work, sound healing, Balinese blessings, silence</td><td>Women going through change, grief or burnout</td><td>Ubud and the hills</td></tr>
        <tr><td>Yoga teacher training</td><td>3 to 4 weeks of intensive study and certification</td><td>Women who want to go deeper or teach</td><td>Ubud and nearby</td></tr>
       </tbody>
      </table>
      </div>
      <p>If you want silence and inner work above all, see our guide to <Link href="/blogs/meditation-retreat-bali">meditation retreats in Bali</Link>. If you think you may want to teach one day, a <Link href="/200-hour-yoga-teacher-training-in-bali">200 hour teacher training in Bali</Link> gives you a month of practice plus a certificate.</p>

      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/bali-retreat-water-purification-ritual.jpg"
            alt="Retreat guest at a Balinese water purification ritual, guided by a local woman in traditional dress"
            width={853}
            height={1280}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </figure>

      <h2 id="women-only-vs-mixed">Women-only or mixed: which suits you?</h2>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th></th><th>Women-only retreat</th><th>Mixed yoga retreat with female-only rooms</th></tr></thead>
       <tbody>
        <tr><td>Group</td><td>Women only, often small (6 to 12)</td><td>Men and women in classes; women share rooms only with women</td></tr>
        <tr><td>Focus</td><td>Connection, sharing, feminine themes</td><td>Yoga, meditation, rest, culture</td></tr>
        <tr><td>Dates</td><td>Usually a few fixed dates a year</td><td>Often weekly or flexible start dates</td></tr>
        <tr><td>Price</td><td>Often higher (private villas, small groups)</td><td>Usually lower per night</td></tr>
        <tr><td>Best for</td><td>Women who want a sisterhood experience</td><td>Women who want a structured practice, flexible dates and value</td></tr>
       </tbody>
      </table>
      </div>
      <p>Many solo women tell us the thing they actually wanted was <strong>not</strong> a women-only program, but a safe, friendly place where they would not have to share a room with a stranger of the opposite sex and would not be alone at dinner. A mixed yoga retreat with female-only shared rooms gives you exactly that, usually at a lower price and with more start dates.</p>

      <h2 id="safety">Is Bali safe for solo women?</h2>
      <p>Generally, yes. Thousands of women travel alone in Bali every year, and most visits are trouble-free. Most real risks are the same for everyone: road accidents, unsafe alcohol, theft and the sea. But it is worth being informed.</p>
      <p>Australia&apos;s government travel advice, Smartraveller, currently advises a <a href="https://www.smartraveller.gov.au/destinations/asia/indonesia" target="_blank" rel="noopener">high degree of caution for Indonesia overall</a> (Level 2 of 4), mainly for security reasons. Check the latest advice before you travel, and the equivalent advice from your own government.</p>
      <h3>Practical safety tips for women in Bali</h3>
      <ul>
      <li><strong>Drinks:</strong> drink spiking and methanol poisoning have been reported in Bali. Avoid cheap spirits, free shots and arak cocktails, watch your drink being made and never leave it alone.</li>
      <li><strong>Getting around:</strong> use a ride-hailing app such as Grab or Gojek, or the retreat&apos;s own driver, especially at night. Only ride a scooter if you are licensed, wear a helmet and your insurance covers it.</li>
      <li><strong>At night:</strong> avoid walking alone on dark, quiet roads. Ubud is calm in the evenings, but streets outside the centre are poorly lit.</li>
      <li><strong>Belongings:</strong> keep your bag on the side away from the road, as bag snatching from scooters happens in busy areas.</li>
      <li><strong>Animals:</strong> do not touch street dogs or feed monkeys; rabies is present in Bali. Get advice on vaccinations before you go.</li>
      <li><strong>The sea:</strong> swim only at patrolled beaches; currents can be strong.</li>
      <li><strong>Insurance:</strong> take travel insurance with medical cover.</li>
      <li><strong>Trust your instincts:</strong> a good retreat will always have someone you can call.</li>
      </ul>
      <p>One of the biggest advantages of a retreat is that most of this is handled for you: transport, food, a safe place to sleep and people who know you.</p>

      <h2 id="where">Ubud or the beach?</h2>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th></th><th>Ubud and central Bali</th><th>Canggu / Seminyak / Uluwatu</th></tr></thead>
       <tbody>
        <tr><td>Feel</td><td>Green, spiritual, quiet; rice fields and temples</td><td>Lively beach towns, cafés, nightlife, surf</td></tr>
        <tr><td>Best for</td><td>Yoga, meditation, healing, culture</td><td>Beach time, fitness, social trips</td></tr>
        <tr><td>Evenings</td><td>Calm; early nights</td><td>Busier; more bars and clubs</td></tr>
        <tr><td>Weather</td><td>Slightly cooler, a little more rain</td><td>Hotter, drier, sea breeze</td></tr>
       </tbody>
      </table>
      </div>
      <p>For a yoga-focused women&apos;s retreat, most women choose Ubud. Read more in our guide to <Link href="/blogs/yoga-in-ubud">yoga in Ubud</Link>.</p>

      <h2 id="cost">How much does a women&apos;s retreat in Bali cost?</h2>
      <p>Prices vary hugely with the type of room, the group size and how much is included. These ranges are a guide only.</p>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th>Type</th><th>Length</th><th style={{ textAlign: "right" }}>Approx. price (USD)</th><th style={{ textAlign: "right" }}>Approx. price (AUD)</th></tr></thead>
       <tbody>
        <tr><td>Ashram yoga retreat, shared room (YogaGarhi)</td><td>7 days</td><td style={{ textAlign: "right" }}>from US$650</td><td style={{ textAlign: "right" }}>about A$975</td></tr>
        <tr><td>Mid-range yoga retreat</td><td>7 days</td><td style={{ textAlign: "right" }}>US$1,000 to 2,000</td><td style={{ textAlign: "right" }}>A$1,500 to 3,000</td></tr>
        <tr><td>Women-only villa / wellness retreat</td><td>5 to 8 days</td><td style={{ textAlign: "right" }}>US$2,000 to 4,000+</td><td style={{ textAlign: "right" }}>A$3,000 to 6,000+</td></tr>
        <tr><td>Luxury resort wellness program</td><td>7 days</td><td style={{ textAlign: "right" }}>US$4,000+</td><td style={{ textAlign: "right" }}>A$6,000+</td></tr>
       </tbody>
      </table>
      </div>
      <p>AUD figures use about A$1.50 per US$1 and are rounded. Flights, visa and insurance are extra. For a full breakdown, see our guide to <Link href="/blogs/bali-yoga-retreat-cost">Bali yoga retreat costs</Link>.</p>

      <h2 id="yogagarhi">What a women&apos;s stay looks like at YogaGarhi</h2>
      <p>We are not a women-only retreat, and we would rather say that clearly. Our retreats are mixed, but they are designed so that women travelling alone feel comfortable from the first day:</p>
      <ul>
      <li><strong>Female-only shared rooms:</strong> if you book a shared room, you share only with other women.</li>
      <li><strong>Private rooms</strong> are available if you prefer your own space, from {privateFrom7} for 7 days.</li>
      <li><strong>A small, friendly group:</strong> meals are eaten together, so nobody is left alone at dinner.</li>
      <li><strong>Daily structure:</strong> morning yoga and meditation, healthy vegetarian meals, an afternoon session, free time to rest or explore.</li>
      <li><strong>A quiet location:</strong> our ashram is in Gianyar, a short drive from central Ubud, surrounded by greenery.</li>
      <li><strong>Beginners welcome:</strong> no experience needed. If it is your first retreat, read <Link href="/blogs/yoga-retreats-for-beginners">yoga retreats for beginners</Link>.</li>
      </ul>
      <p>Choose the length that fits your time:</p>
      <ul>
      <li><Link href="/retreat/bali/3-days">3 day Bali retreat</Link>: a long weekend reset.</li>
      <li><Link href="/retreat/bali/7-days">7 day yoga retreat in Ubud</Link>: our most popular, enough time to settle into a routine.</li>
      <li><Link href="/retreat/bali/14-days">14 day retreat</Link>: for real change in habits, energy and practice.</li>
      </ul>
      <p>Want more than a retreat? Our <Link href="/100-hour-yoga-teacher-training-in-bali">100 hour yoga course in Bali</Link> is a great middle step, and many women go on to earn a <Link href="/blogs/yoga-instructor-certification-bali">yoga instructor certification in Bali</Link>.</p>
      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/bali-retreat-women-blessing-ceremony.jpg"
            alt="Balinese woman giving a water blessing to women kneeling at a retreat in Bali"
            width={853}
            height={1280}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </figure>

      <h2 id="when">The best time for a women&apos;s retreat in Bali</h2>
      <p>Bali is warm all year. The drier months, roughly April to October, are the most popular, with July and August the busiest. November to March is the wet season, with short heavy showers, greener landscapes and fewer visitors. See our <Link href="/blogs/bali-weather-by-month">Bali weather by month</Link> guide to pick your dates.</p>

      <h2 id="checklist">10 questions to ask before you book</h2>
      <ol>
      <li>Is the group women-only or mixed? How many people are usually in a group?</li>
      <li>Who will I share a room with? Are shared rooms female-only?</li>
      <li>Who are the teachers, and what are their qualifications?</li>
      <li>What is the daily schedule? How much free time is there?</li>
      <li>What exactly is included: meals, airport transfer, excursions, massages?</li>
      <li>What is the deposit, and what is the cancellation and refund policy?</li>
      <li>Is it suitable for complete beginners?</li>
      <li>Are there any physical or medical requirements?</li>
      <li>Is there someone on site 24 hours a day if I need help?</li>
      <li>Can I talk to a real person before booking, and read genuine reviews?</li>
      </ol>
      <p>Be careful with retreats that cannot answer clearly, push for full payment immediately, or have no reviews you can verify.</p>

      <h2 id="packing">What to pack for a women&apos;s retreat in Bali</h2>
      <ul>
      <li>Light, breathable yoga clothes and a few loose, modest outfits</li>
      <li>A sarong (needed to enter temples, and useful everywhere else)</li>
      <li>A light rain jacket, especially from November to March</li>
      <li>Reef-safe sunscreen, insect repellent and a hat</li>
      <li>Sandals plus one pair of closed shoes for walks</li>
      <li>A refillable water bottle and a small first-aid kit</li>
      <li>A journal, and a light layer for cooler mornings in Ubud</li>
      </ul>

      <h2>Not sure Bali is right for you?</h2>
      <p>Some women prefer India for a more traditional, spiritual experience. Our <Link href="/retreat/rishikesh">yoga retreats in Rishikesh</Link> sit on the banks of the Ganges, and our guide to <Link href="/blogs/yoga-teacher-training-retreat-abroad">yoga retreats abroad</Link> compares more destinations. Coming with a partner instead? Read our guide to a <Link href="/blogs/couples-retreat-bali">Bali retreat for couples</Link>.</p>
      <p>Have questions about rooms, safety or dates? <Link href="/contact-us">Message our team</Link>, or <Link href="/apply-now">apply now</Link> to hold your place.</p>

      <h2 id="faq">Frequently asked questions</h2>

      <h3>Is Bali safe for a woman travelling alone?</h3>
      <p>Generally yes. Most risks are the same for everyone: road accidents, unsafe alcohol, theft and strong currents. Use ride-hailing apps at night, watch your drinks and check your government&apos;s latest travel advice.</p>

      <h3>Are there women-only retreats in Bali?</h3>
      <p>Yes, many are run as small groups in private villas, usually on fixed dates. Mixed yoga retreats with female-only shared rooms are another option, often with more dates and lower prices.</p>

      <h3>Does YogaGarhi offer female-only rooms?</h3>
      <p>Yes. Our retreats are mixed, but shared rooms are female-only for women, so you only share with other women.</p>

      <h3>How much does a women&apos;s retreat in Bali cost?</h3>
      <p>From about US$650 (around A$975) for a 7-day shared-room yoga retreat at our ashram, to A$3,000 or more for small luxury villa retreats. Flights are extra.</p>

      <h3>Can I join a women&apos;s retreat in Bali as a complete beginner?</h3>
      <p>Yes. Most yoga and wellness retreats welcome beginners and adapt the practice to each person.</p>

      <h3>Is Ubud or Canggu better for a women&apos;s retreat?</h3>
      <p>Ubud suits yoga, meditation and culture, with calm evenings. Canggu and the coast suit beach time, fitness and a more social scene.</p>

      <h3>When is the best time to go?</h3>
      <p>The drier months, roughly April to October, are the most popular. November to March is wetter but greener and quieter.</p>

      <h3>How long should a women&apos;s retreat be?</h3>
      <p>Three days is a reset, seven days lets you settle into a routine, and fourteen days gives time for deeper change.</p>

      <p><em>Written by Rahul Singh Kotiyal, co-founder of YogaGarhi, which runs yoga retreats and teacher trainings in Bali, Rishikesh and Varkala. Prices are a guide and can change; safety information is general, so always check official travel advice before you go.</em></p>
    </>
  );
}
