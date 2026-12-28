import { Compass, Landmark, Mountain, Tent, Waves } from 'lucide-react';
import './Experiences.css';

const EXPERIENCES = [
  {
    id: 'hiking',
    title: 'Hiking',
    count: '42 routes',
    description:
      'Summit misty ridges, alpine passes, and coastal cliffs with local trail guides.',
    icon: Mountain,
  },
  {
    id: 'camping',
    title: 'Camping',
    count: '28 sites',
    description:
      'Wake up under open skies in forest clearings, mountain meadows, and eco-camps.',
    icon: Tent,
  },
  {
    id: 'water',
    title: 'Water Adventures',
    count: '35 trips',
    description:
      'Kayak turquoise lagoons, catch dawn swells, or snorkel vibrant coral reefs.',
    icon: Waves,
  },
  {
    id: 'culture',
    title: 'Cultural Experiences',
    count: '50 tours',
    description:
      'Join temple walks, home-cooked food trails, and craft workshops with locals.',
    icon: Landmark,
  },
];

function Experiences() {
  return (
    <section
      id="explore"
      className="experiences"
      aria-labelledby="experiences-heading"
    >
      <div className="container">
        <div className="experiences__header">
          <span className="experiences__eyebrow">
            <Compass size={14} aria-hidden="true" />
            Explore Experiences
          </span>
          <h2 id="experiences-heading" className="experiences__title">
            Travel Your Way
          </h2>
          <p className="experiences__subtitle">
            From high-altitude trails to quiet village kitchens, pick the pace
            that fits your trip.
          </p>
        </div>

        <div className="experiences__grid">
          {EXPERIENCES.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.id} className="experience-card">
                <span className="experience-card__icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3 className="experience-card__title">{item.title}</h3>
                <p className="experience-card__desc">{item.description}</p>
                <span className="experience-card__count">{item.count}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experiences;
