import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { theme } from '../styles/theme';

const ProjectsSection = styled.section`
  background-color: ${theme.colors.backgroundDark};
  padding: ${theme.spacing['2xl']} 0;
  color: ${theme.colors.textDark};
`;

const ProjectsContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
`;

const SectionTitle = styled(motion.h2)`
  font-size: ${theme.fontSizes['3xl']};
  color: ${theme.colors.textDark};
  margin-bottom: ${theme.spacing.sm};
  text-align: center;
`;

const SectionIntro = styled.p`
  text-align: center;
  color: #94a3b8;
  max-width: 640px;
  margin: 0 auto ${theme.spacing.xl};
  line-height: 1.6;
`;

/* ---------- Featured projects ---------- */

const FeaturedList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xl};
`;

const FeaturedCard = styled(motion.article)`
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  background: #1e293b;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  overflow: hidden;

  @media (min-width: ${theme.breakpoints.lg}) {
    &:nth-of-type(even) > :first-of-type {
      order: 2;
    }
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const Shot = styled.a`
  display: block;
  padding: ${theme.spacing.md};
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.25), rgba(15, 23, 42, 0.2));
`;

const BrowserFrame = styled.div`
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
  transition: transform 0.3s ease;

  ${Shot}:hover & {
    transform: translateY(-4px);
  }
`;

const BrowserBar = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: #e2e8f0;

  span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #94a3b8;
  }

  small {
    margin-left: 10px;
    font-size: 11px;
    color: #475569;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const ShotImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
`;

const FeaturedBody = styled.div`
  padding: ${theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md};
  }
`;

const Kind = styled.span`
  align-self: flex-start;
  font-size: ${theme.fontSizes.xs};
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 999px;
  color: ${({ client }) => (client ? '#fbbf24' : '#93c5fd')};
  background: ${({ client }) => (client ? 'rgba(251, 191, 36, 0.12)' : 'rgba(147, 197, 253, 0.12)')};
`;

const FeaturedTitle = styled.h3`
  margin: 0;
  font-size: ${theme.fontSizes['2xl']};
  color: ${theme.colors.textDark};
`;

const Summary = styled.p`
  color: #cbd5e1;
  line-height: 1.6;
`;

const Highlights = styled.ul`
  margin: 0;
  padding-left: 18px;
  color: #cbd5e1;
  font-size: ${theme.fontSizes.sm};
  line-height: 1.6;

  li + li {
    margin-top: 6px;
  }

  li::marker {
    color: ${theme.colors.secondary};
  }
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
  padding: 0;
  margin: ${theme.spacing.xs} 0 0;
`;

const Tag = styled.li`
  font-size: ${theme.fontSizes.xs};
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  color: #bfdbfe;
  background: rgba(59, 130, 246, 0.15);
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  margin-top: auto;
  padding-top: ${theme.spacing.sm};
`;

const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.6rem 1.1rem;
  border-radius: 8px;
  font-size: ${theme.fontSizes.sm};
  font-weight: 600;
  background: ${theme.colors.primary};
  color: #fff;
  transition: ${theme.transitions.default};

  &:hover {
    background: ${theme.colors.secondary};
  }
`;

const SecondaryLink = styled(PrimaryLink)`
  background: transparent;
  color: #e2e8f0;
  border: 1px solid rgba(255, 255, 255, 0.2);

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }
`;

/* ---------- More projects ---------- */

const MoreTitle = styled.h3`
  margin: ${theme.spacing['2xl']} 0 ${theme.spacing.md};
  font-size: ${theme.fontSizes.xl};
  color: ${theme.colors.textDark};
  text-align: center;
`;

const MoreGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.spacing.md};
`;

const MoreCard = styled(motion.article)`
  display: flex;
  flex-direction: column;
  background: #1e293b;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    object-position: top;
    background: #fff;
  }
`;

const MoreBody = styled.div`
  padding: ${theme.spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  flex: 1;

  h4 {
    margin: 0;
    font-size: ${theme.fontSizes.lg};
    color: ${theme.colors.textDark};
  }

  p {
    font-size: ${theme.fontSizes.sm};
    color: #cbd5e1;
    line-height: 1.6;
  }
`;

const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: ${theme.fontSizes.sm};
  font-weight: 600;
  color: #93c5fd;

  &:hover {
    color: #fff;
  }
`;

const featured = [
  {
    title: "Jay's Blog",
    kind: 'Client project',
    client: true,
    summary:
      'A blogging platform for a writer with no technical background. She signs in, writes in a Word-like editor and publishes, with no developer needed.',
    highlights: [
      'Custom admin dashboard: write, save drafts, publish, unpublish and delete posts, and edit the About page.',
      'Secure sign-in built from scratch with bcrypt-hashed passwords, encrypted session cookies and protected routes.',
      'Cover photos and inline images uploaded to Vercel Blob, with iPhone HEIC photos converted automatically in the browser.',
    ],
    tags: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tiptap', 'Vercel'],
    live: 'https://jays-blog.vercel.app',
    image: '/images/JaysBlog.png',
  },
  {
    title: 'B4 Atelier',
    kind: 'Client project',
    client: true,
    summary:
      'An online store for a Nigerian ready-to-wear Ankara label, with a dashboard the owner runs from a phone.',
    highlights: [
      'Checkout in Naira with Paystack, bank transfer or pay on delivery. Prices and stock are re-checked on the server, never trusted from the browser.',
      'Payments confirmed by an HMAC-signed webhook. Stock is updated in a single database transaction so orders are never double-counted.',
      'Supabase Postgres with row-level security, unit tests in Vitest and phone and desktop browser tests in Playwright, run on every push.',
    ],
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Paystack', 'Playwright', 'GitHub Actions'],
    live: 'https://b4-atelier-store.vercel.app',
    image: '/images/B4Atelier.png',
  },
  {
    title: 'Job-Tracker',
    kind: 'Personal project',
    summary:
      'A job search tool that pulls real listings from several job boards and uses AI to score how well each role fits your background.',
    highlights: [
      'Aggregates live listings from the Adzuna and Jooble APIs for Canada and the US.',
      'Scores each listing against the user’s background with the Claude API, then tracks applications from first look to offer.',
      'React front end on GitHub Pages and a Node/Express API on Render with JWT auth, rate limiting and daily email digests.',
    ],
    tags: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Claude API', 'JWT'],
    github: 'https://github.com/farouk-afolabi/Job-Tracker',
    live: 'https://farouk-afolabi.github.io/Job-Tracker',
    image: '/images/Job Tracker.png',
  },
];

const more = [
  {
    title: 'Sociable',
    description: 'A social media app with posts, comments, likes, follows and real-time private messaging.',
    tags: 'React · Firebase · Material UI',
    github: 'https://github.com/farouk-afolabi/Sociable',
    live: 'https://farouk-afolabi.github.io/Sociable/',
    image: '/images/Sociable.PNG',
  },
  {
    title: "Farouk's Sports Store",
    description: 'An e-commerce app with a product catalogue, cart and JWT-protected admin, containerized with Docker.',
    tags: 'Angular · Node.js · Express · Docker',
    github: 'https://github.com/farouk-afolabi/sports-store',
    live: 'https://farouk-afolabi.github.io/sports-store/',
    image: '/images/Farouks Sport store.png',
  },
  {
    title: 'TrainLinkIT',
    description: 'A platform connecting people with tech training programs, job boards and real-time messaging.',
    tags: 'React · Firebase · React Router',
    github: 'https://github.com/farouk-afolabi/TrainLinkIT',
    live: 'https://farouk-afolabi.github.io/TrainLinkIT',
    image: '/images/TrainLinkIT.PNG',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

const Projects = () => (
  <ProjectsSection id="projects">
    <ProjectsContainer>
      <SectionTitle {...fadeUp}>Featured Projects</SectionTitle>
      <SectionIntro>
        Real apps in production: two built for clients, and an AI-powered tool I built for my own job search.
      </SectionIntro>

      <FeaturedList>
        {featured.map((project) => (
          <FeaturedCard key={project.title} {...fadeUp}>
            <Shot href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}>
              <BrowserFrame>
                <BrowserBar>
                  <span /><span /><span />
                  <small>{project.live.replace('https://', '')}</small>
                </BrowserBar>
                <ShotImage src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
              </BrowserFrame>
            </Shot>
            <FeaturedBody>
              <Kind client={project.client}>{project.kind}</Kind>
              <FeaturedTitle>{project.title}</FeaturedTitle>
              <Summary>{project.summary}</Summary>
              <Highlights>
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </Highlights>
              <Tags>
                {project.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </Tags>
              <Links>
                <PrimaryLink href={project.live} target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> Live site
                </PrimaryLink>
                {project.github && (
                  <SecondaryLink href={project.github} target="_blank" rel="noopener noreferrer">
                    <FiGithub /> Code
                  </SecondaryLink>
                )}
              </Links>
            </FeaturedBody>
          </FeaturedCard>
        ))}
      </FeaturedList>

      <MoreTitle>More projects</MoreTitle>
      <MoreGrid>
        {more.map((project) => (
          <MoreCard key={project.title} {...fadeUp}>
            <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
            <MoreBody>
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <p><strong>{project.tags}</strong></p>
              <Links>
                <TextLink href={project.live} target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> Live
                </TextLink>
                <TextLink href={project.github} target="_blank" rel="noopener noreferrer">
                  <FiGithub /> Code
                </TextLink>
              </Links>
            </MoreBody>
          </MoreCard>
        ))}
      </MoreGrid>
    </ProjectsContainer>
  </ProjectsSection>
);

export default Projects;
