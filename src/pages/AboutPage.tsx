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
          <span className="inline-block px-4 py-1.5 rounded-full bg-theme-primary-light border border-theme-primary/20 text-theme-primary text-sm font-medium mb-6 shadow-sm">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-theme-text">
            We're building the<br /><span className="bg-gradient-to-r from-theme-primary to-purple-500 bg-clip-text text-transparent">future of dev platforms</span>
          </h1>
          <p className="text-theme-muted text-lg max-w-2xl mx-auto leading-relaxed">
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
            <h2 className="text-3xl font-bold mb-4 text-theme-text">Our Mission</h2>
            <p className="text-theme-muted leading-relaxed mb-4">
              To eliminate the friction between having an idea and shipping it to production.
              We believe great software shouldn't require weeks of setup — it should start with a
              single clone.
            </p>
            <p className="text-theme-muted leading-relaxed">
              Every decision in MTM — from the JWT implementation to the Tailwind design tokens — is
              made with one question in mind: <em className="text-theme-text font-medium">does this make the developer's life better?</em>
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
              <div key={s.label} className="bg-white rounded-[24px] p-6 text-center shadow-sm border border-theme-primary-light/30">
                <p className="text-3xl font-extrabold text-theme-primary">{s.value}</p>
                <p className="text-sm text-theme-muted mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3 text-theme-text">What we stand for</h2>
          <p className="text-theme-muted">The principles that guide every line of code we write.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-white rounded-[32px] p-8 shadow-sm border border-theme-primary-light/30 hover:shadow-md hover:border-theme-primary-light transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-theme-primary-light/50 flex items-center justify-center mb-6 group-hover:bg-theme-primary-light transition-colors">
                <v.icon size={24} className="text-theme-primary" />
              </div>
              <h3 className="font-bold text-theme-text mb-3 text-xl">{v.title}</h3>
              <p className="text-theme-muted leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3 text-theme-text">Meet the team</h2>
          <p className="text-theme-muted">The humans behind MTM.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-white rounded-[32px] p-8 text-center shadow-sm border border-theme-primary-light/30 hover:shadow-md hover:border-theme-primary-light transition-all"
            >
              <div className="w-20 h-20 rounded-full bg-theme-primary-light flex items-center justify-center text-2xl font-bold text-theme-primary mx-auto mb-6">
                {member.initials}
              </div>
              <h3 className="font-bold text-theme-text text-lg">{member.name}</h3>
              <p className="text-sm text-theme-muted mt-1 font-medium">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default AboutPage;
