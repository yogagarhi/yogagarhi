import Link from "next/link";
import Image from "next/image";
import { getCloudinaryImage } from "@/utils/cloudinary";
import { RETREATS_DATA } from "@/constants/retreats";

// A class on the open-air deck of the Bali ashram.
const ubudClassImage = getCloudinaryImage("hero-yoga-bali-new.jpg");

// "From $650": the shared-room price of the 7-day Bali retreat (src/constants/retreats.ts).
const bali7DayPrice = RETREATS_DATA["bali-7-days"].priceShared;

export default function YogaInUbudContent() {
  return (
    <>
      <p>
        Ubud is the heart of yoga in Bali. In a small town surrounded by rice fields and jungle, you can take a drop-in class before breakfast, join a week-long retreat, or spend a month becoming a certified teacher. The choice is wonderful, and for a first-time visitor it can also be overwhelming.
      </p>
      <p>
        We run a yoga ashram in Gianyar, a short drive from central Ubud, with{" "}
        <Link href="/retreat/bali">short yoga retreats</Link> and a monthly{" "}
        <Link href="/200-hour-yoga-teacher-training-in-bali">200 hour teacher training</Link>, so we know the area well. This guide explains how <strong>yoga in Ubud</strong> works: the well-known studios, what classes cost, how a retreat differs from a drop-in class, and how to choose what fits you. We have tried to be fair, including about places that are not ours.
      </p>

      <div className="quick-answer">
        <h2>Quick answer</h2>
        <ul>
          <li><strong>Drop-in classes:</strong> many studios in and around central Ubud, usually 60 to 90 minutes, roughly 150,000 IDR (about US$10) per class. Prices change, so check each studio.</li>
          <li><strong>Best-known studios:</strong> The Yoga Barn, Radiantly Alive, Alchemy Yoga, Intuitive Flow, Ubud Yoga House and Ubud Yoga Centre.</li>
          <li><strong>Retreats:</strong> 3, 7 or 14 days of daily practice, meals and rest in one place. Better than drop-in classes if you want real progress or a proper reset.</li>
          <li><strong>Teacher training:</strong> 100, 200 and 300 hour courses run in and around Ubud all year.</li>
          <li><strong>Beginners:</strong> very welcome. Choose smaller classes labelled gentle, basic, hatha or beginners.</li>
        </ul>
      </div>

      <nav className="toc">
        <p><strong>In this guide</strong></p>
        <ol>
          <li><a href="#why-ubud">Why Ubud is famous for yoga</a></li>
          <li><a href="#three-ways">Three ways to practise: class, retreat or training</a></li>
          <li><a href="#studios">Well-known yoga studios in Ubud</a></li>
          <li><a href="#cost">What yoga classes in Ubud cost</a></li>
          <li><a href="#styles">Yoga styles you will find</a></li>
          <li><a href="#retreats">Yoga retreats in Ubud</a></li>
          <li><a href="#training">Yoga teacher training in Ubud</a></li>
          <li><a href="#where">Central Ubud or the quiet countryside?</a></li>
          <li><a href="#when">Best time for yoga in Ubud</a></li>
          <li><a href="#beyond-ubud">Beyond Ubud: Rishikesh and Kerala</a></li>
          <li><a href="#tips">Practical tips</a></li>
          <li><a href="#faq">FAQs</a></li>
        </ol>
      </nav>

      <h2 id="why-ubud">Why is Ubud so famous for yoga?</h2>
      <ul>
        <li><strong>A living spiritual culture.</strong> Balinese Hinduism is part of daily life here: offerings on every doorstep, temple ceremonies, incense in the morning air. Practice feels natural in that setting.</li>
        <li><strong>Nature.</strong> Rice terraces, river valleys and jungle surround the town. Many shalas are open-air, so you practise to the sound of birds and rain.</li>
        <li><strong>A long wellness tradition.</strong> Ubud has drawn artists, healers and teachers for decades, and yoga studios have been part of the town since the 2000s.</li>
        <li><strong>Everything in one place.</strong> Healthy cafés, massage, sound healing, meditation and Ayurveda are all a short walk or scooter ride apart.</li>
        <li><strong>A warm climate all year.</strong> You can practise in any month. Our <Link href="/blogs/bali-weather-by-month">Bali weather by month guide</Link> shows what each season feels like.</li>
      </ul>

      <h2 id="three-ways">Three ways to practise yoga in Ubud</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th><span className="sr-only">Factor</span></th><th>Drop-in classes</th><th>Yoga retreat</th><th>Teacher training</th></tr>
          </thead>
          <tbody>
            <tr><td>Best for</td><td>Travellers who want a class or two</td><td>A reset, or real progress in a short time</td><td>Learning to teach, or deep study</td></tr>
            <tr><td>Length</td><td>60 to 90 minutes</td><td>3 to 14 days</td><td>About 2 to 4 weeks</td></tr>
            <tr><td>Teachers</td><td>Different every class</td><td>The same teachers all week</td><td>The same teachers all month</td></tr>
            <tr><td>Includes</td><td>The class only</td><td>Classes, meals, room, excursions</td><td>Full course, meals, room, certificate</td></tr>
            <tr><td>Experience needed</td><td>None</td><td>None</td><td>A regular practice helps</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        A simple rule: if you have two or three days in Ubud, take drop-in classes. If you have a week or more and want to feel a real change, a retreat gives you far more than the same number of single classes, because the same teachers get to know your body.
      </p>

      <h2 id="studios">Well-known yoga studios in Ubud</h2>
      <p>
        These are the studios visitors ask about most. We are not affiliated with any of them. Schedules and prices change often, so always check a studio&apos;s own website before you go.
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>Studio</th><th>Area</th><th>Known for</th><th>Good to know</th></tr>
          </thead>
          <tbody>
            <tr><td>The Yoga Barn</td><td>Peliatan, south of the centre</td><td>The biggest schedule in town, with many styles, meditation and ecstatic dance</td><td>Classes can be large and busy; arrive early</td></tr>
            <tr><td>Radiantly Alive</td><td>Central Ubud</td><td>Strong vinyasa and a long-standing reputation</td><td>Many classes assume some experience</td></tr>
            <tr><td>Alchemy Yoga &amp; Meditation Center</td><td>Penestanan</td><td>Bamboo shalas, classes themed by the five elements</td><td>A full wellness centre with a restaurant</td></tr>
            <tr><td>Intuitive Flow</td><td>Penestanan</td><td>A quiet open-air shala with gentle and basic classes</td><td>Friendly for beginners</td></tr>
            <tr><td>Ubud Yoga House</td><td>Rice fields north of the main road</td><td>Small classes with rice-field views</td><td>Good for beginners and intermediates</td></tr>
            <tr><td>Ubud Yoga Centre</td><td>South of the centre</td><td>Hot yoga, plus other styles</td><td>The place to go if you want heated classes</td></tr>
            <tr><td>Taksu Yoga</td><td>Central Ubud</td><td>Very small classes inside a spa garden</td><td>Personal attention, smaller schedule</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Drop-in studios are ideal when you want variety. Their limit is that you rarely see the same teacher twice, so nobody follows your progress. That is where retreats and trainings differ.
      </p>
      <figure>
        <div className="img-wrapper">
          <Image
            src={ubudClassImage}
            alt="Morning yoga class in an open-air shala near Ubud, Bali"
            width={1024}
            height={684}
            sizes="(max-width: 768px) 100vw, 728px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </figure>

      <h2 id="cost">What do yoga classes in Ubud cost?</h2>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Option</th><th>Typical cost</th></tr></thead>
          <tbody>
            <tr><td>Single drop-in class</td><td>Roughly 110,000 to 165,000 IDR (about US$7 to $11)</td></tr>
            <tr><td>Class passes (5, 10 or 20 classes)</td><td>Lower price per class; offered by most larger studios</td></tr>
            <tr><td>Monthly unlimited pass</td><td>Offered by the biggest studios</td></tr>
            <tr><td>Private class</td><td>From around 1,000,000 IDR for an hour</td></tr>
            <tr><td>7-day retreat with room and meals</td><td>Varies widely; ours start from {bali7DayPrice}</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        These are general ranges from recent visitor guides, not fixed prices. Most studios provide mats and props, so you do not need to bring your own.
      </p>

      <h2 id="styles">Yoga styles you will find in Ubud</h2>
      <ul>
        <li><strong>Hatha:</strong> slower, with time in each pose. The best starting point for beginners.</li>
        <li><strong>Vinyasa:</strong> flowing movement linked to breath. Ranges from gentle to very strong.</li>
        <li><strong>Ashtanga:</strong> a set sequence, physically demanding, often taught Mysore-style in the early morning.</li>
        <li><strong>Yin and restorative:</strong> long, still holds and deep relaxation. Lovely in the evening.</li>
        <li><strong>Kundalini:</strong> breath, movement and mantra together.</li>
        <li><strong>Hot yoga:</strong> a heated room, available at one main studio.</li>
        <li><strong>Meditation, pranayama and sound healing:</strong> widely available, and a big part of Ubud&apos;s appeal.</li>
      </ul>
      <p>
        At our ashram we teach a traditional multi-style approach rooted in the Himalayan lineage: hatha and ashtanga, with pranayama, meditation and philosophy alongside the postures.
      </p>

      <h2 id="retreats">Yoga retreats in Ubud</h2>
      <p>
        A retreat puts your accommodation, meals, classes and rest in one place, with the same teachers throughout. In Ubud you will find everything from luxury wellness resorts to simple ashram-style stays.
      </p>
      <p>What to look for in an Ubud yoga retreat:</p>
      <ul>
        <li>A small group, so teachers can give you personal attention</li>
        <li>A clear daily schedule with free time built in</li>
        <li>A quiet location; central Ubud can be noisy with traffic</li>
        <li>Exactly what is included: room type, meals, excursions, massage</li>
      </ul>
      <p>
        Our own <Link href="/retreat/bali">yoga retreats in Bali</Link> take place at the Gianyar ashram, among rice fields about 15 km from central Ubud, in three lengths:
      </p>
      <ul>
        <li><Link href="/retreat/bali/3-days">3 day yoga retreat near Ubud</Link>: a short reset that fits into a holiday</li>
        <li><Link href="/retreat/bali/7-days">7 day yoga retreat in Bali</Link>: a full week of practice, meditation and Sattvic food; the most popular choice</li>
        <li><Link href="/retreat/bali/14-days">14 day Bali yoga retreat</Link>: two weeks to build a lasting habit</li>
      </ul>
      <p>
        New to all this? Our guide to <Link href="/blogs/yoga-retreats-for-beginners">yoga retreats for beginners</Link> explains what to expect and how to prepare. Planning a{" "}
        <Link href="/blogs/couples-retreat-bali">yoga retreat for two</Link>? Our couples guide covers private rooms and what to do together.
      </p>

      <h2 id="training">Yoga teacher training in Ubud</h2>
      <p>Ubud is one of the most popular places in the world to become a yoga teacher. Courses usually come in three levels:</p>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Course</th><th>For whom</th><th>Length</th></tr></thead>
          <tbody>
            <tr><td>100 hour</td><td>A first taste, or half of a 200 hour course</td><td>About 2 weeks</td></tr>
            <tr><td>200 hour</td><td>The foundation certificate for new teachers</td><td>About 3 to 4 weeks</td></tr>
            <tr><td>300 hour</td><td>Advanced training for 200 hour graduates</td><td>About 4 weeks</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        When you compare schools, ask for the written daily timetable, the maximum group size, the lead teachers&apos; backgrounds, and whether the school is registered with Yoga Alliance. Our <Link href="/blogs/yoga-instructor-certification-bali">guide to yoga instructor certification in Bali</Link> explains how certification works, and our <Link href="/blogs/yoga-teacher-training-cost-bali">Bali teacher training cost guide</Link> shows what prices to expect.
      </p>
      <p>At YogaGarhi, a Yoga Alliance registered school (RYS 200 and RYS 300), we keep batches small, at 8 to 10 students:</p>
      <ul>
        <li><Link href="/200-hour-yoga-teacher-training-in-bali">200 hour yoga teacher training in Bali</Link>: 24 days, from the 1st to the 24th of every month from May 2027, tuition from $999 and residential packages from $1,750</li>
        <li><Link href="/300-hour-yoga-teacher-training-in-bali">300 hour yoga teacher training in Bali</Link>: 28 days of advanced study, from $2,499</li>
        <li><Link href="/100-hour-yoga-teacher-training-in-bali">100 hour yoga teacher training in Bali</Link>: a shorter course if you cannot take a full month</li>
      </ul>
      <p>
        Curious what the days look like? See our <Link href="/blogs/yoga-teacher-training-schedule">sample teacher training schedule</Link>. Wondering whether a month of training is worth it? Read about the{" "}
        <Link href="/blogs/benefits-yttc-bali">benefits of yoga teacher training in Bali</Link>.
      </p>

      <h2 id="where">Central Ubud or the quiet countryside?</h2>
      <div className="table-wrapper">
        <table>
          <thead><tr><th><span className="sr-only">Factor</span></th><th>Central Ubud</th><th>Countryside (Penestanan, Tegallalang, Gianyar)</th></tr></thead>
          <tbody>
            <tr><td>Atmosphere</td><td>Lively: cafés, shops, markets</td><td>Quiet: rice fields, villages, birdsong</td></tr>
            <tr><td>Traffic and noise</td><td>Busy, especially in peak season</td><td>Calm</td></tr>
            <tr><td>Best for</td><td>Drop-in classes and exploring</td><td>Retreats, training and deep rest</td></tr>
            <tr><td>Getting around</td><td>On foot</td><td>Scooter or driver for trips into town</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        If your goal is to sample studios and enjoy the town, stay centrally. If your goal is to go deep, with early mornings and silence, a quieter base outside the centre serves you better, and you can still visit Ubud on your free day.
      </p>

      <h2 id="when">Best time for yoga in Ubud</h2>
      <p>
        You can practise all year. The drier months, roughly May to September, are sunniest and busiest. The wetter months, roughly November to March, are quieter and greener, with showers that usually come in the afternoon. Ubud gets more rain than Bali&apos;s coast and is a little cooler at night, so bring a light layer. April, May, June and September often give the best balance of weather and space.
      </p>

      <h2 id="beyond-ubud">Beyond Ubud: yoga in Rishikesh and Kerala</h2>
      <p>
        Many people who fall in love with yoga in Ubud want to see where the practice began. If that is you, India is the natural next step, and it offers two very different settings:
      </p>
      <ul>
        <li><strong>Rishikesh</strong>, on the Ganges in the Himalayan foothills, is the traditional home of yoga study, with ashrams, river ceremonies and a strong focus on philosophy and meditation. We run a <Link href="/200-hour-yoga-teacher-training-in-rishikesh">200 hour yoga teacher training in Rishikesh</Link> and a <Link href="/retreat/rishikesh/7-days">yoga retreat in Rishikesh</Link>.</li>
        <li><strong>Varkala, Kerala</strong>, is a quiet clifftop beach town in South India, known for Ayurveda and a slow pace. See our <Link href="/200-hour-yoga-teacher-training-in-varkala">yoga teacher training in Kerala</Link> and our <Link href="/retreat/varkala/7-days">yoga retreat in Varkala</Link>.</li>
      </ul>
      <p>
        Bali is usually the gentler first trip; India is more intense and more traditional. Our guide to <Link href="/blogs/yoga-teacher-training-in-india">yoga teacher training in India</Link> compares the two in detail.
      </p>

      <h2 id="tips">Practical tips for yoga in Ubud</h2>
      <ul>
        <li><strong>Check schedules online first.</strong> They change often.</li>
        <li><strong>Arrive 15 to 20 minutes early</strong> at popular studios, especially in peak season.</li>
        <li><strong>Practise early.</strong> Mornings are cooler and calmer.</li>
        <li><strong>Tell the teacher</strong> if you are a beginner or have an injury.</li>
        <li><strong>Drink plenty of water</strong> and take the heat seriously in your first days.</li>
        <li><strong>Dress modestly outside class</strong>, and cover shoulders and knees at temples.</li>
        <li><strong>Carry cash</strong> in rupiah; some smaller studios do not take cards.</li>
        <li><strong>Do not overbook.</strong> One or two classes a day is plenty. Rest is part of the practice.</li>
      </ul>

      <h2 id="faq">Frequently asked questions</h2>

      <h3>Is Ubud good for yoga?</h3>
      <p>Yes. Ubud is Bali&apos;s main yoga centre, with many studios, retreats and teacher training schools in a setting of rice fields, temples and jungle.</p>

      <h3>How much is a yoga class in Ubud?</h3>
      <p>A drop-in class usually costs roughly 110,000 to 165,000 IDR, about US$7 to $11. Class passes bring the price per class down. Check each studio for current prices.</p>

      <h3>What is the most famous yoga studio in Ubud?</h3>
      <p>The Yoga Barn is the best known, with the largest schedule in town. Radiantly Alive, Alchemy and Intuitive Flow are also popular.</p>

      <h3>Is yoga in Ubud suitable for beginners?</h3>
      <p>Yes. Look for classes labelled beginners, basic, gentle or hatha, and prefer smaller studios where the teacher can help you. A beginner-friendly retreat is another good way to start.</p>

      <h3>Do I need to book yoga classes in Ubud in advance?</h3>
      <p>Often you can simply turn up, but popular classes fill quickly in peak season. Check the studio&apos;s website and arrive early.</p>

      <h3>Where can I do a yoga retreat near Ubud?</h3>
      <p>There are many options around Ubud. YogaGarhi runs 3, 7 and 14 day retreats at its ashram in Gianyar, a short drive from the town.</p>

      <h3>Can I do yoga teacher training in Ubud?</h3>
      <p>Yes. Schools in and around Ubud run 100, 200 and 300 hour courses all year. Compare group size, teachers, the written schedule and Yoga Alliance registration before you book.</p>

      <h3>Is it better to stay in Ubud or Canggu for yoga?</h3>
      <p>Ubud is quieter, greener and more traditional, and suits retreats and study. Canggu is a beach town with a surf and café scene. For a yoga-focused trip, most people choose Ubud.</p>

      <p>
        Have a question about practising in Bali? <Link href="/contact-us">Ask us</Link>. We are happy to help, whether or not you train with us.
      </p>

      <p>
        <em>
          Written by Rahul Singh Kotiyal, co-founder of YogaGarhi, which runs yoga retreats and teacher trainings in Bali, Rishikesh and Varkala. Studio details and prices are general, based on recent visitor guides, and can change; please check each studio&apos;s website.
        </em>
      </p>
    </>
  );
}
