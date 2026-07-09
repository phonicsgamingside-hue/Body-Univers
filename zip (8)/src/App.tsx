/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="bg-bg text-white font-sans overflow-x-hidden w-full">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/60 border-b border-white/5">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 lg:px-8 py-4">
          <a href="#" className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-accent text-black">
              <i className="fa-solid fa-dumbbell"></i>
            </span>
            <div className="leading-tight">
              <div className="font-display text-xl tracking-wider">BODY UNIVERSE</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/50">शरीर ग्रह जिम</div>
            </div>
          </a>
          <ul className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <li><a href="#about" className="hover:text-accent transition">About</a></li>
            <li><a href="#facilities" className="hover:text-accent transition">Facilities</a></li>
            <li><a href="#testimonials" className="hover:text-accent transition">Reviews</a></li>
            <li><a href="#contact" className="hover:text-accent transition">Contact</a></li>
          </ul>
          <a href="tel:09431217717" className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full btn-primary font-semibold text-black text-sm">
            <i className="fa-solid fa-phone"></i> <span className="hidden sm:inline">Join Now</span>
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero-bg relative min-h-screen flex items-center pt-28 pb-16 grain">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 w-full relative z-10">
          <div className="max-w-3xl">
            <span className="chip inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
              Kishanganj's #1 Fitness Destination
            </span>
            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.95] mt-6 glow-text">
              UNLEASH THE <span className="text-accent">BEAST</span><br/> INSIDE YOU.
            </h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              Step into Body Universe Gym — where cutting-edge equipment, elite trainers, and a relentless
              atmosphere fuel every rep. This isn't just a gym. It's your transformation ground.
            </p>

            {/* Rating */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex text-accent text-lg">
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star-half-stroke"></i>
              </div>
              <span className="text-white/80 font-semibold">4.7/5</span>
              <span className="text-white/50 text-sm">Rated by 218+ members</span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-primary text-black font-bold px-8 py-4 rounded-full text-center uppercase tracking-wider flex items-center justify-center">
                <i className="fa-solid fa-bolt mr-2"></i> Join Now
              </a>
              <a href="tel:09431217717" className="btn-ghost text-white font-semibold px-8 py-4 rounded-full text-center uppercase tracking-wider flex items-center justify-center">
                <i className="fa-solid fa-phone mr-2"></i> Call: 094312 17717
              </a>
            </div>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg border-t border-white/10 pt-8">
              <div>
                <div className="font-display text-4xl text-accent">218+</div>
                <div className="text-xs uppercase tracking-widest text-white/50 mt-1">Happy Members</div>
              </div>
              <div>
                <div className="font-display text-4xl text-accent">4.7★</div>
                <div className="text-xs uppercase tracking-widest text-white/50 mt-1">Google Rating</div>
              </div>
              <div>
                <div className="font-display text-4xl text-accent">10PM</div>
                <div className="text-xs uppercase tracking-widest text-white/50 mt-1">Open Daily Till</div>
              </div>
            </div>
          </div>
        </div>

        {/* scroll indicator */}
        <a href="#about" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 hover:text-accent text-sm flex flex-col items-center gap-2">
          <span className="uppercase tracking-[0.3em] text-xs">Scroll</span>
          <i className="fa-solid fa-chevron-down animate-bounce"></i>
        </a>
      </section>

      {/* MARQUEE */}
      <div className="bg-accent text-black py-4 overflow-hidden border-y-4 border-black flex">
        <div className="flex whitespace-nowrap marquee font-display text-2xl tracking-widest min-w-full justify-around shrink-0">
          <span className="mx-8">NO EXCUSES</span><i className="fa-solid fa-dumbbell mx-4 self-center"></i>
          <span className="mx-8">TRAIN HARD</span><i className="fa-solid fa-fire mx-4 self-center"></i>
          <span className="mx-8">STAY STRONG</span><i className="fa-solid fa-bolt mx-4 self-center"></i>
          <span className="mx-8">BUILD YOUR UNIVERSE</span><i className="fa-solid fa-star mx-4 self-center"></i>
        </div>
        <div className="flex whitespace-nowrap marquee font-display text-2xl tracking-widest min-w-full justify-around shrink-0" aria-hidden="true">
          <span className="mx-8">NO EXCUSES</span><i className="fa-solid fa-dumbbell mx-4 self-center"></i>
          <span className="mx-8">TRAIN HARD</span><i className="fa-solid fa-fire mx-4 self-center"></i>
          <span className="mx-8">STAY STRONG</span><i className="fa-solid fa-bolt mx-4 self-center"></i>
          <span className="mx-8">BUILD YOUR UNIVERSE</span><i className="fa-solid fa-star mx-4 self-center"></i>
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="accent-line mb-6"></div>
            <h2 className="font-display text-5xl lg:text-6xl leading-none">
              THE BEST FITNESS<br/> DESTINATION IN <span className="text-accent">KISHANGANJ</span>
            </h2>
            <p className="mt-6 text-white/70 text-lg leading-relaxed">
              At Body Universe Gym, we've built more than a workout space — we've built a community.
              From day one, our mission has been simple: deliver an uncompromising fitness experience
              with spotless hygiene, world-class equipment, and trainers who truly care about your goals.
            </p>
            <p className="mt-4 text-white/70 text-lg leading-relaxed">
              Whether you're chasing your first pull-up or your next personal record, our energetic,
              motivating atmosphere pushes you further every single day. Step in as a beginner. Leave as a beast.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <i className="fa-solid fa-check text-accent mt-1"></i>
                <span className="text-white/80">Spotless & hygienic</span>
              </div>
              <div className="flex items-start gap-3">
                <i className="fa-solid fa-check text-accent mt-1"></i>
                <span className="text-white/80">Expert trainers</span>
              </div>
              <div className="flex items-start gap-3">
                <i className="fa-solid fa-check text-accent mt-1"></i>
                <span className="text-white/80">Ample workout space</span>
              </div>
              <div className="flex items-start gap-3">
                <i className="fa-solid fa-check text-accent mt-1"></i>
                <span className="text-white/80">Positive atmosphere</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden border border-white/10">
              <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80" alt="Gym floor" className="w-full h-[520px] object-cover"/>
            </div>
            <div className="absolute -bottom-8 -left-6 sm:-left-10 bg-accent text-black p-6 rounded-2xl shadow-2xl max-w-[240px]">
              <div className="font-display text-5xl leading-none">4.7★</div>
              <div className="text-xs uppercase tracking-widest mt-2 font-semibold">Google Verified<br/>218+ Reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section id="facilities" className="py-24 lg:py-32 bg-panel border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl">
            <div className="accent-line mb-6"></div>
            <h2 className="font-display text-5xl lg:text-6xl leading-none">
              OUR <span className="text-accent">FACILITIES</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg">
              Every square foot engineered for performance. Every machine chosen for results.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {/* Card */}
            <div className="card rounded-2xl p-7">
              <div className="w-14 h-14 rounded-xl bg-accent/15 text-accent flex items-center justify-center text-2xl">
                <i className="fa-solid fa-heart-pulse"></i>
              </div>
              <h3 className="font-display text-2xl mt-6 tracking-wide">TOP-TIER CARDIO</h3>
              <p className="text-white/60 text-sm mt-3 leading-relaxed">
                Premium treadmills, ellipticals, and bikes to push your endurance to the next level.
              </p>
            </div>

            <div className="card rounded-2xl p-7">
              <div className="w-14 h-14 rounded-xl bg-accent/15 text-accent flex items-center justify-center text-2xl">
                <i className="fa-solid fa-weight-hanging"></i>
              </div>
              <h3 className="font-display text-2xl mt-6 tracking-wide">HEAVY-DUTY POWERLIFTING</h3>
              <p className="text-white/60 text-sm mt-3 leading-relaxed">
                Dedicated section with Olympic bars, plates, and racks built for serious strength athletes.
              </p>
            </div>

            <div className="card rounded-2xl p-7">
              <div className="w-14 h-14 rounded-xl bg-accent/15 text-accent flex items-center justify-center text-2xl">
                <i className="fa-solid fa-dumbbell"></i>
              </div>
              <h3 className="font-display text-2xl mt-6 tracking-wide">MODERN EQUIPMENT</h3>
              <p className="text-white/60 text-sm mt-3 leading-relaxed">
                Well-maintained, cutting-edge machines that keep your workouts safe and effective.
              </p>
            </div>

            <div className="card rounded-2xl p-7">
              <div className="w-14 h-14 rounded-xl bg-accent/15 text-accent flex items-center justify-center text-2xl">
                <i className="fa-solid fa-user-tie"></i>
              </div>
              <h3 className="font-display text-2xl mt-6 tracking-wide">EXPERT TRAINING</h3>
              <p className="text-white/60 text-sm mt-3 leading-relaxed">
                Certified, friendly trainers ready to guide, correct, and push you toward your goals.
              </p>
            </div>
          </div>

          {/* Extra highlights */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 p-6 rounded-xl border border-white/10">
              <i className="fa-solid fa-broom text-accent text-2xl"></i>
              <div>
                <div className="font-semibold">Spotless & Hygienic</div>
                <div className="text-sm text-white/50">Cleaned daily, sanitized always</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 rounded-xl border border-white/10">
              <i className="fa-solid fa-expand text-accent text-2xl"></i>
              <div>
                <div className="font-semibold">Spacious Layout</div>
                <div className="text-sm text-white/50">Never crowded, even at peak hours</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 rounded-xl border border-white/10">
              <i className="fa-solid fa-fire-flame-curved text-accent text-2xl"></i>
              <div>
                <div className="font-semibold">Energetic Atmosphere</div>
                <div className="text-sm text-white/50">Motivation you can feel walking in</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl">
            <div className="accent-line mb-6"></div>
            <h2 className="font-display text-5xl lg:text-6xl leading-none">
              WHAT OUR <span className="text-accent">MEMBERS</span> SAY
            </h2>
            <p className="mt-5 text-white/70 text-lg">Real reviews. Real transformations. Real people.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-14">
            {/* Review 1 */}
            <div className="review-card rounded-2xl p-7 flex flex-col">
              <div className="flex text-accent mb-4">
                <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
              </div>
              <p className="text-white/80 leading-relaxed flex-1">
                "The environment is very motivating and positive. The trainers are friendly and always ready to help. The equipment is modern and well-maintained. Highly recommended!"
              </p>
              <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-11 h-11 rounded-full bg-accent text-black flex items-center justify-center font-bold">SP</div>
                <div>
                  <div className="font-semibold">Shakti Panday</div>
                  <div className="text-xs text-white/50">Verified Member</div>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="review-card rounded-2xl p-7 flex flex-col">
              <div className="flex text-accent mb-4">
                <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
              </div>
              <p className="text-white/80 leading-relaxed flex-1">
                "Easily the best gym in the area. It's spotlessly clean. They have a fantastic range of equipment, from top-tier cardio machines to a heavy-duty powerlifting section."
              </p>
              <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-11 h-11 rounded-full bg-accent text-black flex items-center justify-center font-bold">DK</div>
                <div>
                  <div className="font-semibold">Deepanshu Kumar Singh</div>
                  <div className="text-xs text-white/50">Verified Member</div>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="review-card rounded-2xl p-7 flex flex-col">
              <div className="flex text-accent mb-4">
                <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
              </div>
              <p className="text-white/80 leading-relaxed flex-1">
                "My experience has been really good. The environment is very positive and motivating, and equipments are well maintained."
              </p>
              <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-11 h-11 rounded-full bg-accent text-black flex items-center justify-center font-bold">SK</div>
                <div>
                  <div className="font-semibold">Saurabh Kumar</div>
                  <div className="text-xs text-white/50">Verified Member</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="rounded-3xl p-10 lg:p-16 bg-gradient-to-br from-accent to-accent2 text-black relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 text-black/10 text-[200px]">
              <i className="fa-solid fa-dumbbell"></i>
            </div>
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div>
                <h3 className="font-display text-4xl lg:text-6xl leading-none">READY TO TRANSFORM?</h3>
                <p className="mt-4 text-black/80 text-lg max-w-xl">
                  Walk in today. Get a personalized tour, meet our trainers, and start your journey with Kishanganj's most trusted gym.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <a href="tel:09431217717" className="bg-black text-white font-bold px-8 py-4 rounded-full uppercase tracking-wider hover:bg-neutral-800 transition text-center flex items-center justify-center">
                  <i className="fa-solid fa-phone mr-2"></i> 094312 17717
                </a>
                <a href="#contact" className="border-2 border-black text-black font-bold px-8 py-4 rounded-full uppercase tracking-wider hover:bg-black hover:text-white transition text-center flex items-center justify-center">
                  Visit Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <section id="contact" className="pt-16 lg:pt-24 bg-panel border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="accent-line mb-6"></div>
            <h2 className="font-display text-5xl lg:text-6xl leading-none">
              VISIT <span className="text-accent">BODY UNIVERSE</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg">
              Come see what makes us Kishanganj's favorite training ground.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/15 text-accent flex items-center justify-center text-lg shrink-0">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">Address</div>
                  <div className="text-white/90 mt-1 leading-relaxed">
                    Ganga Complex, Hospital Rd, near HDFC Bank,<br/>
                    Day Market, Kochadhaman, Kishanganj,<br/>
                    Bihar 855107
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/15 text-accent flex items-center justify-center text-lg shrink-0">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">Phone</div>
                  <a href="tel:09431217717" className="text-white/90 mt-1 block hover:text-accent transition">094312 17717</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/15 text-accent flex items-center justify-center text-lg shrink-0">
                  <i className="fa-solid fa-clock"></i>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">Opening Hours</div>
                  <div className="text-white/90 mt-1">Open Daily · Closes at 10:00 PM</div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-3">
              <a href="#" aria-label="Instagram" className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" aria-label="Facebook" className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" aria-label="YouTube" className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition"><i className="fa-brands fa-youtube"></i></a>
              <a href="https://wa.me/919431217717" aria-label="WhatsApp" className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition"><i className="fa-brands fa-whatsapp"></i></a>
            </div>
          </div>

          {/* Google Maps placeholder */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-white/10 h-full min-h-[420px] bg-panel2 relative">
              <div className="absolute inset-0 flex items-center justify-center text-white/40 text-sm">
                <div className="text-center">
                  <i className="fa-solid fa-map-location-dot text-4xl text-accent"></i>
                  <p className="mt-3">Google Maps iframe placeholder</p>
                  <p className="text-xs mt-1">Embed your map here</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-white/10 mt-16">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-accent text-black text-xs">
                <i className="fa-solid fa-dumbbell"></i>
              </span>
              <span>© 2025 Body Universe Gym · शरीर ग्रह जिम</span>
            </div>
            <div>Built for beasts. Made in Kishanganj, Bihar.</div>
          </div>
        </div>
      </section>
    </div>
  );
}
