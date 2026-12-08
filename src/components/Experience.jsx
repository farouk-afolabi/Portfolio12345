import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';
import { theme } from '../styles/theme';

const ExperienceSection = styled.section`
  background: ${theme.colors.backgroundLight};
  padding: ${theme.spacing['2xl']} 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
`;

const SectionTitle = styled(motion.h2)`
  font-size: ${theme.fontSizes['3xl']};
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xl};
  text-align: center;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background: ${theme.colors.primary};
  }
`;

const Timeline = styled.div`
  position: relative;
  max-width: 860px;
  margin: 0 auto;

  &::before {
    content: '';
    position: absolute;
    left: 20px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(to bottom, ${theme.colors.primary}, rgba(37,99,235,0.1));
  }
`;

const TimelineItem = styled(motion.div)`
  display: flex;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.xl};
  padding-left: 52px;
  position: relative;
`;

const Dot = styled.div`
  position: absolute;
  left: 12px;
  top: 20px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: ${theme.colors.primary};
  border: 3px solid ${theme.colors.primary};
  z-index: 1;
`;

const OtherTitle = styled.h3`
  max-width: 860px;
  margin: ${theme.spacing.lg} auto ${theme.spacing.sm};
  font-size: ${theme.fontSizes.base};
  font-weight: 600;
  color: ${theme.colors.textLight};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const OtherRow = styled.div`
  max-width: 860px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px ${theme.spacing.md};
  padding: ${theme.spacing.sm} 0;
  border-top: 1px solid ${theme.colors.border};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textLight};

  strong {
    color: ${theme.colors.text};
    font-weight: 600;
  }
`;

const Card = styled.div`
  background: ${theme.colors.background};
  border-radius: 12px;
  padding: ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  width: 100%;
  transition: ${theme.transitions.default};

  &:hover {
    border-color: ${theme.colors.primary};
    box-shadow: 0 4px 20px rgba(37, 99, 235, 0.08);
    transform: translateY(-2px);
  }
`;

const RoleHeader = styled.div`
  margin-bottom: ${theme.spacing.xs};
`;

const RoleName = styled.h3`
  font-size: ${theme.fontSizes.lg};
  font-weight: 700;
  color: ${theme.colors.text};
  margin-bottom: 4px;
`;

const CompanyRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textLight};
  margin-bottom: 6px;
`;

const CompanyName = styled.span`
  font-weight: 600;
  color: ${theme.colors.primary};
  display: flex;
  align-items: center;
  gap: 4px;
`;

const Meta = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const BulletList = styled.ul`
  padding-left: 16px;
  list-style-type: disc;
  margin-top: 4px;
`;

const Bullet = styled.li`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textLight};
  line-height: 1.6;
  margin-bottom: 4px;
`;

const roles = [
  {
    title: 'Freelance Full-Stack Developer',
    company: 'Self-employed',
    location: 'London, ON',
    dates: '2026 – Present',
    bullets: [
      "Built and launched Jay's Blog for a non-technical client: Next.js, PostgreSQL and a custom admin dashboard with a rich-text editor and image uploads.",
      'Built B4 Atelier, an online store with Paystack payments, a signed payment webhook and a phone-friendly dashboard for products, stock and orders.',
      'Gathered requirements from non-technical owners, shipped in small reviewed pull requests, and deployed on Vercel with automated tests in CI.',
    ],
  },
  {
    title: 'Technology Tutor (Volunteer)',
    company: 'London Public Library',
    location: 'London, ON',
    dates: 'May 2024 – Jul 2025',
    bullets: [
      'Delivered 91+ hours of one-on-one and group technology support to patrons with varying technical skill levels.',
      'Translated complex technical concepts into accessible language for non-technical audiences.',
    ],
  },
  {
    title: 'IT Support Technician',
    company: 'BİL Okulları',
    location: 'Istanbul, Turkey',
    dates: 'Sep 2022 – Aug 2023',
    bullets: [
      'Provided helpdesk support for 200+ staff and students: hardware and software troubleshooting, OS reinstallation and network connectivity, resolving most tickets without escalation.',
      'Managed user accounts and system access across Windows domain environments.',
    ],
  },
  {
    title: 'IT Support Technician',
    company: 'Inci Yildiz Anaokullari',
    location: 'Istanbul, Turkey',
    dates: 'Sep 2021 – Sep 2022',
    bullets: [
      'Configured and maintained workstations, printers, network and AV equipment across 12+ classrooms.',
      'Troubleshot connectivity, display and software issues in real time during lessons, minimizing classroom downtime.',
    ],
  },
];

const otherRoles = [
  {
    title: 'Security Guard / Life Safety Officer',
    company: 'Cadillac Fairview',
    location: 'London, ON',
    dates: 'Aug 2024 – Present',
  },
];

const Experience = () => (
  <ExperienceSection id="experience">
    <Container>
      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Experience
      </SectionTitle>

      <Timeline>
        {roles.map((role, i) => (
          <TimelineItem
            key={`${role.company}-${i}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
          >
            <Dot />
            <Card>
              <RoleHeader>
                <RoleName>{role.title}</RoleName>
                <CompanyRow>
                  <CompanyName><FiBriefcase size={13} />{role.company}</CompanyName>
                  <Meta><FiMapPin size={12} />{role.location}</Meta>
                  <Meta><FiCalendar size={12} />{role.dates}</Meta>
                </CompanyRow>
              </RoleHeader>
              <BulletList>
                {role.bullets.map((b, j) => (
                  <Bullet key={j}>{b}</Bullet>
                ))}
              </BulletList>
            </Card>
          </TimelineItem>
        ))}
      </Timeline>

      <OtherTitle>Other experience</OtherTitle>
      {otherRoles.map((role) => (
        <OtherRow key={role.company}>
          <span><strong>{role.title}</strong> · {role.company}, {role.location}</span>
          <span>{role.dates}</span>
        </OtherRow>
      ))}
    </Container>
  </ExperienceSection>
);

export default Experience;
