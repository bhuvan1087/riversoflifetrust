export const homeContent = {
  hero: {
    eyebrow: "RIVERS OF LIFE TRUST",
    title: "Flowing Compassion, Transforming Lives",
    description:
      "A registered non-profit charitable organization serving communities across Telangana and Andhra Pradesh through sustainable community development, humanitarian assistance, education, healthcare, women's empowerment, child welfare, and compassionate care.",
    image: {
      src: "/images/partnership-hands.jpg",
      alt: "Children smiling together in a community setting"
    },
    actions: [
      { label: "OUR INITIATIVES", href: "#soul", variant: "primary" },
      { label: "GET INVOLVED", href: "#get-involved", variant: "secondary" }
    ]
  },
  indicators: [
    "Community Development",
    "Humanitarian Service",
    "Volunteer Engagement",
    "Multiple Focus Areas"
  ],
  soul: {
    eyebrow: "SOUL",
    title: "Service of Unconditional Love",
    description:
      "SOUL is the flagship humanitarian initiative of Rivers of Life Trust, established to restore dignity, hope, and compassion at every stage of human life.",
    image: {
      src: "/images/soul-service.jpg",
      alt: "Community members gathered during a service initiative"
    },
    initiatives: [
      {
        title: "SOUL Seva Kendras",
        description:
          "Community service centres that connect volunteers with local communities and provide humanitarian assistance."
      },
      {
        title: "SOUL Akali Tereche Kendras",
        description:
          "Hunger relief centres committed to ensuring that no one sleeps hungry by serving nutritious meals with dignity."
      },
      {
        title: "SOUL Sensory Hub",
        description:
          "A future centre dedicated to children with Autism Spectrum Disorder and developmental disabilities, providing therapy, learning support, and family guidance."
      },
      {
        title: "SOUL Final Dignity Centre",
        description:
          "A compassionate initiative ensuring that every individual receives a respectful and dignified final journey, while supporting families during difficult times."
      }
    ]
  },
  about: {
    eyebrow: "Who We Are",
    title: "Established in 2017 with a vision for dignity, hope, and purpose.",
    description:
      "Rivers of Life Trust works toward a compassionate, equitable, and empowered society where every individual has the opportunity to live with dignity, hope, and purpose. The Trust collaborates with communities, volunteers, institutions, and partners to address immediate humanitarian needs and long-term community development.",
    image: {
      src: "/images/community-gallery.jpg",
      alt: "Rivers of Life Trust community programme photos"
    },
    cta: { label: "LEARN MORE", href: "/about" }
  },
  serviceAreas: {
    eyebrow: "Areas of Service",
    title: "Focused care across essential community needs",
    description:
      "The Trust works across multiple sectors to improve the quality of life for underserved communities without discrimination.",
    items: [
      "Education and Child Development",
      "Women Empowerment and Livelihood",
      "Food Security and Hunger Relief",
      "Health and Community Wellness",
      "Water, Sanitation and Hygiene",
      "Disaster Relief and Emergency Response",
      "Rural and Tribal Development",
      "Skill Development and Employment Support",
      "Elderly Care and Social Inclusion",
      "Autism and Special Needs Support",
      "Community Volunteer Development",
      "Humanitarian and Compassionate Care"
    ],
    cta: { label: "EXPLORE OUR WORK", href: "/soul-initiatives" }
  },
  values: {
    eyebrow: "Core Values",
    title: "Principles that guide every programme",
    items: [
      { title: "Compassion", description: "Serving every individual with empathy, kindness, and respect." },
      { title: "Integrity", description: "Upholding honesty, transparency, accountability, and ethical governance." },
      { title: "Inclusiveness", description: "Serving people without discrimination based on religion, caste, gender, ethnicity, or economic background." },
      { title: "Empowerment", description: "Enabling individuals and communities to become self-reliant through education, skills, and sustainable opportunities." },
      { title: "Excellence", description: "Delivering high-quality programmes that create meaningful and lasting social impact." },
      { title: "Collaboration", description: "Working with communities, volunteers, institutions, and partners for meaningful change." },
      { title: "Sustainability", description: "Designing initiatives that strengthen communities for future generations." }
    ]
  },
  cta: {
    eyebrow: "Get Involved",
    title: "Together, we can build a society where compassion becomes action.",
    description:
      "Every contribution creates hope. Every volunteer changes lives. Every partnership builds stronger communities.",
    image: {
      src: "/images/partnership-hands.jpg",
      alt: "Hands joined together to represent partnership and volunteering"
    },
    actions: [
      { label: "DONATE NOW", href: "/get-involved" },
      { label: "VOLUNTEER", href: "/get-involved" },
      { label: "PARTNER WITH US", href: "/csr-partnership" }
    ]
  }
} as const;
