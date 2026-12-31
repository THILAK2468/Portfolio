import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import SectionWrapper from '../hoc/SectionWrapper';
import { Header } from './atoms/Header';
import { timelineItems } from '../data/portfolio';

function TimelineCard({ item }) {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: '#1d1836',
        color: '#fff',
        boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.7)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
      }}
      contentArrowStyle={{ borderRight: '7px solid #232631' }}
      date={item.date}
      iconStyle={{
        background: item.iconBg,
        boxShadow: '0 0 0 3px #915EFF',
        overflow: 'hidden',
      }}
      icon={
        <div className="flex h-full w-full items-center justify-center p-1">
          <img
            src={item.icon}
            alt={item.subtitle}
            className="h-full w-full rounded-full object-contain"
          />
        </div>
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-[20px] sm:text-[22px] font-bold text-white">
            {item.title}
          </h3>
          <p className="text-secondary text-[14px] sm:text-[15px] font-semibold !m-0">
            {item.subtitle}
          </p>
        </div>
        <span className="rounded-lg bg-black-100 border border-[#915EFF]/40 px-2.5 py-1 text-xs font-semibold text-[#c4b5fd]">
          {item.badge}
        </span>
      </div>

      <ul className="ml-5 mt-4 list-disc space-y-2">
        {item.points.map((point, idx) => (
          <li
            key={idx}
            className="text-white-100 pl-1 text-[13px] sm:text-[14px] tracking-wide leading-relaxed"
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
}

function Experience() {
  return (
    <>
      <Header useMotion p="Academic Journey" h2="Education." />

      <div className="mt-14 sm:mt-20 flex flex-col">
        <VerticalTimeline>
          {timelineItems.map((item, idx) => (
            <TimelineCard key={idx} item={item} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
}

export default SectionWrapper(Experience, 'work');
