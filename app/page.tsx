"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Multiplayer Matchmaking System (In Progress)",
    desc: "Designing a real-time matchmaking system for multiplayer sessions.",
    points: [
      "Low-latency matchmaking using WebSockets",
      "Session state management using Redis",
      "Event-driven architecture for real-time updates",
      "Handling concurrent players and session lifecycle",
    ],
    tech: ["Node.js", "WebSockets", "Redis", "Kafka"],
  },
  {
    title: "API Gateway & Rate Limiting System (Planned)",
    desc: "Building a secure API gateway with authentication and traffic control.",
    points: [
      "JWT-based authentication and authorization",
      "Distributed rate limiting using Redis",
      "Request logging and monitoring",
      "Protection against abuse and traffic spikes",
    ],
    tech: ["Node.js", "Redis", "JWT", "Middleware"],
  },
];

export default function Home() {
  return (
    <main className="px-6 md:px-20 text-white bg-[#0B0F19]">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center">
        <motion.h1
          className="text-4xl md:text-6xl font-bold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Nikhil Sai Pulivarthi
        </motion.h1>

        <motion.p
          className="mt-4 text-lg text-gray-400 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Senior Backend Engineer building real-time distributed systems and
          performance-critical platforms.
        </motion.p>

        <p className="mt-3 text-gray-500">
          Java • Kafka • Redis • Distributed Systems • System Design
        </p>

        {/* CTA */}
        <div className="mt-6 flex gap-4">
          <a
            href="#projects"
            className="bg-indigo-600 px-6 py-2 rounded-xl hover:bg-indigo-500"
          >
            View Projects
          </a>
          <a
            href="/Nikhil_Sai_Backend_Engineer_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-600 px-6 py-2 rounded-xl hover:border-indigo-500"
          >
            View Resume
          </a>
        </div>

        {/* QUICK LINKS */}
        <div className="mt-6 flex gap-6 text-sm text-gray-400 flex-wrap">
          <a href="mailto:nsai2001@gmail.com" className="hover:text-indigo-500">
            Email
          </a>
          <a
            href="http://www.linkedin.com/in/nikhil-sai-pulivarthi-364968167"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-500"
          >
            LinkedIn
          </a>
          <a
            href="https://leetcode.com/u/NikhilSai214/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-500"
          >
            LeetCode (800+)
          </a>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20">
        <h2 className="text-3xl font-semibold mb-10">Projects</h2>

        <div className="space-y-10">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl bg-white/5 border border-white/10"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-gray-400 mt-2">{project.desc}</p>

              <ul className="mt-4 list-disc list-inside text-gray-300 space-y-1">
                {project.points.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-sm px-3 py-1 bg-indigo-600/20 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="py-20">
        <h2 className="text-3xl font-semibold mb-10">Experience</h2>

        <div className="border-l border-gray-700 pl-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold">
              Senior Software Developer
            </h3>
            <p className="text-gray-400">
              Siemens EDA • Dec 2023 – Present
            </p>

            <p className="text-gray-500 mt-2 max-w-xl">
              Enterprise engineering platform handling performance-sensitive workflows
              and large-scale datasets for automotive and aerospace systems.
            </p>

            <ul className="mt-3 list-disc list-inside text-gray-300 space-y-1">
              <li>Improved system execution performance by ~4x by optimizing rendering pipeline</li>
              <li>Identified and resolved memory leaks in large-scale workflows</li>
              <li>Designed integration APIs between enterprise systems</li>
              <li>Proposed architecture improvements to decouple services</li>
              <li>Led production issue triage and mentored engineers</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="py-20">
        <h2 className="text-3xl font-semibold mb-10">Skills</h2>

        <div className="grid md:grid-cols-2 gap-6 text-gray-300">
          <div>
            <h3 className="font-semibold">Backend</h3>
            <p>Java, Node.js, Spring Boot</p>
          </div>

          <div>
            <h3 className="font-semibold">Systems</h3>
            <p>Kafka, Redis, Distributed Systems</p>
          </div>

          <div>
            <h3 className="font-semibold">Databases</h3>
            <p>PostgreSQL, MongoDB</p>
          </div>

          <div>
            <h3 className="font-semibold">Concepts</h3>
            <p>System Design, Caching, Performance Optimization</p>
          </div>
        </div>
      </section>

      {/* EXPLORATIONS */}
      <section className="py-20">
        <h2 className="text-3xl font-semibold mb-6">Explorations</h2>

        <div className="text-gray-400 space-y-2">
          <p>🎮 Real-time multiplayer system design</p>
          <p>🔐 API security, authentication, and rate limiting</p>
          <p>☁️ Distributed scaling and caching strategies</p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-semibold mb-4">Let’s Connect</h2>
        <p className="text-gray-400 mb-6">
          Open to backend, distributed systems, and high-scale engineering roles.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          <a href="mailto:nsai2001@gmail.com" className="hover:text-indigo-500">
            Email
          </a>

          <a
            href="http://www.linkedin.com/in/nikhil-sai-pulivarthi-364968167"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-500"
          >
            LinkedIn
          </a>

          <a
            href="https://leetcode.com/u/NikhilSai214/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-500"
          >
            LeetCode (800+)
          </a>
        </div>
      </section>

    </main>
  );
}