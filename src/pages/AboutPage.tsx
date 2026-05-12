import { motion } from 'framer-motion';
import { Code2, Users, Globe, Award } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const values = [
  { icon: Code2,  title: 'Engineering First',    desc: 'We obsess over code quality, architecture, and developer experience.' },
  { icon: Users,  title: 'Community Driven',     desc: 'Built with and for the developer community worldwide.'                },
  { icon: Globe,  title: 'Open & Transparent',   desc: 'We believe in open communication and clear product decisions.'        },
  { icon: Award,  title: 'Quality without Compromise', desc: 'Every feature is shipped with tests, docs, and love.'           },
];

const team = [
  { name: 'Alex Morgan',  role: 'Founder & CEO',       initials: 'AM' },
  { name: 'Priya Sharma', role: 'Lead Backend Engineer', initials: 'PS' },
  { name: 'Tom Reeves',   role: 'Frontend Architect',   initials: 'TR' },
  { name: 'Lena Cruz',    role: 'UX Designer',          initials: 'LC' },
];

const AboutPage = () => (
  <div className="min-h-screen">
    <Navbar />

    <main className="pt-24 pb-20 px-4">
      {/* Hero */}
      <section className="max-w-4xl mx-auto text-center mb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-600/20 border border-brand-500/30 text-brand-300 text-sm font-medium mb-6">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
            We're building the<br /><span className="gradient-text">future of dev platforms</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            MTM was born from the frustration of setting up the same boilerplate on every project.
            We set out to create a production-ready full-stack foundation that lets teams ship faster
            without cutting corners.
          </p>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto mb-24">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              To eliminate the friction between having an idea and shipping it to production.
              We believe great software shouldn't require weeks of setup — it should start with a
              single clone.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Every decision in MTM — from the JWT implementation to the Tailwind design tokens — is
              made with one question in mind: <em className="text-white">does this make the developer's life better?</em>
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: '2024',  label: 'Founded'          },
              { value: '10k+',  label: 'Developers'       },
              { value: '50+',   label: 'Countries'        },
              { value: '4.9★',  label: 'Avg. Rating'      },
            ].map((s) => (
              <div key={s.label} className="card text-center">
                <p className="text-3xl font-extrabold gradient-text">{s.value}</p>
                <p className="text-sm text-slate-500 mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">What we stand for</h2>
          <p className="text-slate-400">The principles that guide every line of code we write.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="card hover:border-brand-600/30 transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-600/20 flex items-center justify-center mb-4 group-hover:bg-brand-600/30 transition-colors">
                <v.icon size={20} className="text-brand-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">{v.title}</h3>
              <p className="text-sm text-slate-400">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Meet the team</h2>
          <p className="text-slate-400">The humans behind MTM.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="card text-center hover:border-brand-600/30 transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-violet-600 flex items-center justify-center text-xl font-bold text-white mx-auto mb-4">
                {member.initials}
              </div>
              <h3 className="font-semibold text-white">{member.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default AboutPage;
