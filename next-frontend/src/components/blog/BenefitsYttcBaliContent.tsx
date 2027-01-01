import Link from "next/link";
import Image from "next/image";
import { getBali200Price } from "@/config/bali200";
import { courseData } from "@/constants/courses";

// Early-bird prices for the 200 hour Bali course, from src/config/bali200.ts.
const usd = (name: string) => `$${getBali200Price(name).sale.toLocaleString("en-US")}`;
const tuitionFrom = usd("Tuition Only");
const tripleFrom = usd("Triple Sharing");
const doubleFrom = usd("Double Sharing");
const privateFrom = usd("Private Room");
const course = courseData["200-hour"];

export default function BenefitsYttcBaliContent() {
  return (
    <>
      <p>A yoga teacher training is usually sold as a way to become a yoga teacher. In practice, most people sign up for other reasons too: to deepen their own practice, to understand what they are doing on the mat, to take a real break from work, or to find out who they are without their usual routine. Doing it in Bali adds rice fields, temples and a warm, welcoming culture to those four weeks.</p>
      <p>This guide covers the real benefits of yoga teacher training, what is special about training in Bali, the honest downsides, and who it suits. We run a <Link href="/200-hour-yoga-teacher-training-in-bali">200 hour yoga teacher training in Bali</Link> near Ubud every month, so we have added what we see in our students along the way.</p>

      <div className="quick-answer"><h2>Quick answer</h2><ul>
      <li><strong>Main benefits:</strong> a deeper and safer personal practice, the skills and confidence to teach, a recognised certificate, and four weeks of full immersion.</li>
      <li><strong>Why Bali:</strong> a calm, green setting near Ubud, a strong yoga community, healthy food and a living spiritual culture.</li>
      <li><strong>Certificate:</strong> after a 200 hour course with a Yoga Alliance registered school, you are eligible to register as an RYT 200.</li>
      <li><strong>Beginners:</strong> welcome. You need a regular practice and an open mind, not advanced poses.</li>
      <li><strong>Our course:</strong> 24 days, 8 to 10 students, tuition from {tuitionFrom} or residential from {tripleFrom} (early-bird prices).</li>
      </ul></div>

      <nav className="toc"><p><strong>In this guide</strong></p><ol>
      <li><a href="#what-is">What a yoga teacher training in Bali involves</a></li>
      <li><a href="#benefits">10 benefits of yoga teacher training in Bali</a></li>
      <li><a href="#compare">Bali training vs a training at home</a></li>
      <li><a href="#worth-it">Is it worth it? The honest downsides</a></li>
      <li><a href="#who">Who it suits (and who should wait)</a></li>
      <li><a href="#yogagarhi">What our 200 hour course in Bali includes</a></li>
      <li><a href="#choose">How to choose a school</a></li>
      <li><a href="#faq">FAQs</a></li>
      </ol></nav>

      <h2 id="what-is">What a yoga teacher training in Bali involves</h2>
      <p>Most trainings in Bali are residential 200 hour courses that run for three to four weeks. You live on site or nearby, practise twice a day, and study the theory behind yoga between classes. A typical day starts around 6:00 AM with pranayama and meditation and ends with an evening meditation or kirtan around 8:00 PM. For an hour-by-hour example, see our <Link href="/blogs/yoga-teacher-training-schedule">yoga teacher training schedule</Link>.</p>
      <p>Over the course you will usually cover:</p>
      <ul>
        <li><strong>Asana:</strong> postures, sequencing and alignment, often across several styles such as Hatha, Vinyasa and Ashtanga.</li>
        <li><strong>Pranayama and meditation:</strong> breathing practices, bandhas and different meditation techniques.</li>
        <li><strong>Philosophy:</strong> the Yoga Sutras of Patanjali, the eight limbs of yoga and how they apply to daily life.</li>
        <li><strong>Anatomy:</strong> how muscles, joints and the breath work, and how to keep students safe.</li>
        <li><strong>Teaching methodology and practicum:</strong> cueing, class structure and teaching your fellow students under supervision.</li>
      </ul>
      <p>If you want a detailed week-by-week picture, read <Link href="/blogs/what-to-expect-200hr">what to expect in a 200 hour YTTC in Bali</Link>.</p>

      <h2 id="benefits">10 benefits of yoga teacher training in Bali</h2>

      <h3>1. Your own practice goes much deeper</h3>
      <p>This is the benefit almost every graduate mentions first. Practising twice a day for three to four weeks, with feedback from teachers, changes your practice more than months of drop-in classes. You learn why a pose is built the way it is, how to modify it for your body, and how breath and attention change the experience. Many students who never plan to teach still say this alone made the training worth it.</p>

      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/yoga-teacher-training-students-shoulder-stretch.jpg"
            alt="Yoga teacher training students practising a standing shoulder and triceps stretch with hands clasped behind the head"
            width={900}
            height={1198}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </figure>

      <h3>2. You learn how to teach, and gain confidence speaking</h3>
      <p>Teaching methodology is a core part of any 200 hour course. You learn to sequence a class, give clear verbal cues, demonstrate and observe, and hold space for a group. Then you practise teaching your classmates and get feedback. For many people this is also their first real training in public speaking, and the confidence carries over into work and everyday life.</p>

      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/yoga-teacher-training-students-practise-assists.jpg"
            alt="Trainee yoga teachers practising assisted leg stretches on classmates while a lead teacher watches and gives feedback"
            width={900}
            height={1198}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </figure>

      <h3>3. A certificate that lets you register as an RYT 200</h3>
      <p>When you complete a 200 hour course with a Yoga Alliance Registered Yoga School (RYS 200), you are eligible to register with Yoga Alliance as a Registered Yoga Teacher (RYT 200). This is the most widely recognised entry-level credential for yoga teachers, and many studios, gyms and retreats ask for it. Our guide <Link href="/blogs/what-is-ryt-200">what is RYT 200?</Link> explains how registration works and what it does and does not mean.</p>

      <h3>4. You understand anatomy and alignment, so you practise and teach more safely</h3>
      <p>Anatomy sessions cover the muscles, joints, the respiratory and nervous systems and how they behave in different postures. Alignment classes teach you to see a student&apos;s body, use props, offer modifications and give safe, consent-based hands-on assists. This knowledge protects your own body too: many students find old aches make sense for the first time.</p>

      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/yoga-teacher-assisting-student-shoulder-stretch.jpg"
            alt="Yoga teacher guiding a student's arms and shoulders in a standing overhead shoulder stretch during a teacher training class"
            width={900}
            height={1198}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </figure>

      <h3>5. Philosophy, breathwork and meditation you can use every day</h3>
      <p>A good training is not only about postures. You study the Yoga Sutras, the eight limbs, the three gunas and the koshas, and you practise pranayama, cleansing techniques (shatkarma) and several styles of meditation. Students often say these are the tools they still use years later, for stress, sleep and difficult conversations, long after they have forgotten a sequence.</p>

      <h3>6. Full immersion, away from your normal life</h3>
      <p>Weekend trainings at home fit around a job, but your phone, work and habits come with you. A residential course in Bali removes most of that for a few weeks. You eat, practise and study on a simple routine, and that rhythm is often where the real change happens: better sleep, less screen time, and clearer thinking about what you want next.</p>

      <h3>7. Bali&apos;s nature and culture support the practice</h3>
      <p>Central Bali, around Ubud, is green, quiet and full of rice terraces, rivers and temples. Balinese Hindu culture is part of daily life, from the small offerings placed outside homes each morning to temple ceremonies and traditional dance. Many trainings, including ours, include outings such as a rice field trek, a water temple visit and a Balinese dance performance, so you see the island as well as the shala. Read our guide to <Link href="/blogs/yoga-in-ubud">yoga in Ubud</Link> for more on the area.</p>

      <h3>8. A small group and friends from around the world</h3>
      <p>Bali attracts students from Australia, Europe, the Americas and Asia, so your group is usually international. In a small group you get more personal corrections and more time to teach and be observed. Our batches are limited to 8 to 10 students for exactly this reason. Many graduates stay in touch for years, and some go on to teach or run retreats together.</p>

      <h3>9. Good value for a residential course</h3>
      <p>A month-long residential training in Bali, with accommodation, meals and outings, often costs about the same as a part-time studio training at home that has no accommodation at all. Prices in Bali vary widely by school, room type and group size, so compare what is included rather than just the headline price. Our guide to <Link href="/blogs/yoga-teacher-training-cost-bali">yoga teacher training costs in Bali</Link> breaks this down.</p>

      <h3>10. A starting point for teaching, retreats or further study</h3>
      <p>After 200 hours, graduates go in many directions: teaching a few classes a week alongside another job, teaching friends and colleagues, assisting at retreats, or simply keeping a strong home practice. Others continue to a <Link href="/300-hour-yoga-teacher-training-in-bali">300 hour advanced training</Link>, which together with a 200 hour course and 100 hours of teaching after your training leads towards RYT 500. Not sure which level you need? See <Link href="/blogs/200-vs-300-hour-yoga-teacher-training">200 vs 300 hour yoga teacher training</Link>.</p>

      <h2 id="compare">Bali training vs a training at home</h2>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th>Factor</th><th>Residential training in Bali</th><th>Part-time training at home</th></tr></thead>
       <tbody>
        <tr><td>Format</td><td>Full time, 3 to 4 weeks</td><td>Weekends or evenings over several months</td></tr>
        <tr><td>Immersion</td><td>Daily practice and study, away from work</td><td>Fits around work and family</td></tr>
        <tr><td>Accommodation and meals</td><td>Usually included in residential packages</td><td>Not included</td></tr>
        <tr><td>Setting</td><td>Rice fields, temples, nature</td><td>Your local studio</td></tr>
        <tr><td>Group</td><td>International, often small</td><td>Local, size varies</td></tr>
        <tr><td>Extra costs</td><td>Flights, visa, insurance</td><td>Travel to classes</td></tr>
        <tr><td>Best for</td><td>Deep focus and a real break</td><td>People who cannot take a month off</td></tr>
       </tbody>
      </table>
      </div>
      <p>Also comparing destinations? Our <Link href="/blogs/bali-vs-rishikesh-yoga-teacher-training">Bali vs Rishikesh yoga teacher training</Link> guide compares the two most popular places to train.</p>

      <h2 id="worth-it">Is yoga teacher training in Bali worth it? The honest downsides</h2>
      <p>For most people who want to deepen their practice or start teaching, yes. But it is not right for everyone, and it helps to know the trade-offs before you book:</p>
      <ul>
        <li><strong>It is intensive.</strong> Early starts, two practices a day and long study sessions are tiring, especially in the first week.</li>
        <li><strong>200 hours is a foundation.</strong> You will be ready to teach simple, safe classes, but good teachers keep learning for years.</li>
        <li><strong>A certificate is not a job.</strong> Teaching income depends on where you live, how much you teach and how you build your classes. Most new teachers start part time. Our guide to <Link href="/blogs/how-much-do-yoga-teachers-make">how much yoga teachers make</Link> has real pay figures by country.</li>
        <li><strong>The weather matters.</strong> Bali is warm and humid all year, and the wetter months bring heavy afternoon showers. See <Link href="/blogs/bali-weather-by-month">Bali weather by month</Link> before you choose dates.</li>
        <li><strong>You need time off.</strong> Plan for about a month away, plus travel days.</li>
      </ul>
      <p>If these sound manageable, the benefits above usually far outweigh them.</p>

      <h2 id="who">Who it suits (and who should wait)</h2>
      <p><strong>It suits you if</strong> you have a regular practice (even a few classes a week), you are curious about yoga beyond the poses, you want to teach or simply understand yoga properly, and you can take about a month off. You do not need to be very flexible or able to do advanced postures. Our course is designed for beginner to intermediate students.</p>
      <p><strong>Consider waiting if</strong> you are recovering from a serious injury or surgery, you are going through a very difficult period and need medical or mental health support first, or you are only looking for a holiday. In that last case, a shorter <Link href="/retreat/bali">yoga retreat in Bali</Link> may suit you better.</p>
      <p>If you are new to yoga and want a gentler start, our free <Link href="/pre-yttc-prep">Pre-YTTC preparation</Link> helps you arrive ready, or you can begin with the <Link href="/100-hour-yoga-teacher-training-in-bali">100 hour course in Bali</Link>.</p>

      <h2 id="yogagarhi">What our 200 hour course in Bali includes</h2>
      <p>Our <Link href="/200-hour-yoga-teacher-training-in-bali">200 hour yoga teacher training in Bali</Link> runs at {course.location}. Here is a summary:</p>
      <div className="table-wrapper table-readable">
      <table>
       <thead><tr><th>Detail</th><th>What you get</th></tr></thead>
       <tbody>
        <tr><td>Duration</td><td>24 days (23 nights), from the 1st to the 24th of every month from May 2027</td></tr>
        <tr><td>Group size</td><td>8 to 10 students per batch</td></tr>
        <tr><td>Level</td><td>{course.level}</td></tr>
        <tr><td>Styles</td><td>Hatha, Vinyasa, Ashtanga primary series and Iyengar alignment, plus Yin, sound healing and Ayurveda sessions</td></tr>
        <tr><td>Theory</td><td>Philosophy, anatomy, pranayama, meditation, bandhas, mantra and teaching methodology</td></tr>
        <tr><td>Certificate</td><td>Certificate from our Yoga Alliance registered school (RYS 200); you can then register as an RYT 200</td></tr>
        <tr><td>Price (early-bird)</td><td>Tuition only {tuitionFrom}; triple sharing {tripleFrom}; double sharing {doubleFrom}; private room {privateFrom}</td></tr>
        <tr><td>Residential packages include</td><td>Accommodation, 3 vegetarian meals a day, airport pickup, course manuals, cultural outings and a Balinese massage</td></tr>
        <tr><td>Extras</td><td>Free online Pre-YTTC preparation, our 35+ sequence book and lifetime re-attendance</td></tr>
       </tbody>
      </table>
      </div>
      <p>Flights, visa and travel insurance are not included. Most nationalities can enter Indonesia on a visa on arrival, which covers a 24-day course, but always check the current rules for your passport.</p>

      <h2 id="choose">How to choose a yoga teacher training school in Bali</h2>
      <ul>
        <li><strong>Check the registration.</strong> Look the school up on the Yoga Alliance directory to confirm it is an RYS 200.</li>
        <li><strong>Ask about group size.</strong> Smaller groups mean more feedback and more teaching practice.</li>
        <li><strong>Meet the teachers.</strong> Read their background and how many years they have taught teacher trainings.</li>
        <li><strong>Read the daily schedule.</strong> Make sure there is real teaching practice, not just classes.</li>
        <li><strong>Compare full costs.</strong> Check what is included: room, meals, airport pickup, manuals, outings.</li>
        <li><strong>Read the cancellation policy</strong> and how deposits can be moved to another date.</li>
      </ul>
      <p>For a deeper checklist, see our guide to <Link href="/blogs/yoga-instructor-certification-bali">yoga instructor certification in Bali</Link>. If you are curious about the tradition behind our teaching, read about the <Link href="/blogs/himalayan-roots-yoga">Himalayan roots of yoga</Link>.</p>

      <h2 id="faq">Frequently asked questions</h2>

      <h3>What are the benefits of yoga teacher training?</h3>
      <p>A deeper and safer personal practice, the skills and confidence to teach, a recognised certificate, a solid understanding of anatomy and philosophy, and tools such as breathwork and meditation that help with stress in daily life.</p>

      <h3>Is yoga teacher training in Bali worth it?</h3>
      <p>For most people who want to deepen their practice or start teaching, yes. You get weeks of full immersion in a calm, green setting, usually with accommodation and meals included. It is intensive, though, and a 200 hour certificate is a starting point, not the end of learning.</p>

      <h3>Can I do yoga teacher training as a beginner?</h3>
      <p>Yes, if you have a regular practice and are willing to work hard. You do not need advanced postures or great flexibility. Our 200 hour course in Bali is designed for beginner to intermediate students, and our free Pre-YTTC preparation helps you get ready.</p>

      <h3>Will I be a certified yoga teacher after 200 hours?</h3>
      <p>After completing a 200 hour course with a Yoga Alliance registered school, you receive a certificate and are eligible to register with Yoga Alliance as an RYT 200, the standard entry-level credential for teaching yoga.</p>

      <h3>How long is yoga teacher training in Bali?</h3>
      <p>Most 200 hour trainings in Bali run for three to four weeks. Ours lasts 24 days (23 nights) and starts on the 1st of every month from May 2027.</p>

      <h3>How much does yoga teacher training in Bali cost?</h3>
      <p>It varies by school and room type. At YogaGarhi the early-bird price is {tuitionFrom} for tuition only, and residential packages with accommodation and meals start from {tripleFrom}. Flights, visa and insurance are extra.</p>

      <h3>Do I have to teach after the training?</h3>
      <p>No. Many students join only to deepen their own practice and understanding of yoga. The teaching skills are there if you decide to use them later.</p>

      <h3>When is the best time for yoga teacher training in Bali?</h3>
      <p>Bali is warm all year. The drier months, roughly April to October, are the most popular, while November to March is greener and wetter. Our 200 hour course runs every month from May 2027, so you can choose the dates that suit you.</p>

      <h3>Should I train in Bali or India?</h3>
      <p>Both are good choices. Bali offers a tropical, nature-focused setting near Ubud, while India, for example <Link href="/200-hour-yoga-teacher-training-in-rishikesh">Rishikesh</Link>, offers yoga&apos;s traditional roots, usually at a lower price. We run trainings in both.</p>

      <p><em>Written by Rahul Singh Kotiyal, co-founder of YogaGarhi, which runs yoga teacher trainings and retreats in Bali, Rishikesh and Varkala. Prices are early-bird rates and can change; check the course page for current dates and prices.</em></p>
    </>
  );
}
