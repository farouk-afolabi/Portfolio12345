import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { FiLayout, FiServer, FiDatabase, FiCheckCircle, FiCloud } from 'react-icons/fi';
import { theme } from '../styles/theme';

const SkillsSection = styled.section`
  background-color: ${theme.colors.background};
  padding: ${theme.spacing['2xl']} 0;
`;

const SkillsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
`;

const SectionTitle = styled(motion.h2)`
  font-size: ${theme.fontSizes['3xl']};
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xl};
  position: relative;
  text-align: center;
  font-weight: 700;

  &::after {
    content: '';
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: -${theme.spacing.sm};
    width: 80px;
    height: 4px;
    background-color: ${theme.colors.primary};
    border-radius: 2px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const Group = styled(motion.div)`
  background: ${theme.colors.backgroundLight};
  border: 1px solid ${theme.colors.border};
  border-radius: 12px;
  padding: ${theme.spacing.md};
`;

const GroupTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  font-size: ${theme.fontSizes.lg};
  font-weight: 600;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.sm};

  svg {
    color: ${theme.colors.primary};
  }
`;

const Badges = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Badge = styled.li`
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 999px;
  background: ${theme.colors.background};
  color: ${theme.colors.text};
  border: 1px solid ${theme.colors.border};
`;

const skills = [
  {
    category: 'Frontend',
    icon: FiLayout,
    items: ['React 19', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Angular', 'HTML5 & CSS3', 'Material UI', 'React Native (Expo)'],
  },
  {
    category: 'Backend',
    icon: FiServer,
    items: ['Node.js', 'Express', 'Next.js Server Actions', 'REST APIs', 'Auth (JWT, sessions, bcrypt)', 'Webhooks', 'Claude API', 'PHP'],
  },
  {
    category: 'Databases',
    icon: FiDatabase,
    items: ['PostgreSQL', 'Prisma', 'Supabase', 'MongoDB Atlas', 'Mongoose', 'Firebase Firestore', 'SQL'],
  },
  {
    category: 'Testing & Quality',
    icon: FiCheckCircle,
    items: ['Vitest', 'Playwright', 'Zod validation', 'ESLint'],
  },
  {
    category: 'Cloud & DevOps',
    icon: FiCloud,
    items: ['Vercel', 'GitHub Actions (CI/CD)', 'Docker', 'Render', 'GitHub Pages', 'Git & GitHub', 'Postman'],
  },
];

const Skills = () => (
  <SkillsSection id="skills">
    <SkillsContainer>
      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Skills
      </SectionTitle>

      <Grid>
        {skills.map(({ category, icon, items }, i) => {
          const Icon = icon;
          return (
          <Group
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <GroupTitle><Icon /> {category}</GroupTitle>
            <Badges>
              {items.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </Badges>
          </Group>
          );
        })}
      </Grid>
    </SkillsContainer>
  </SkillsSection>
);

export default Skills;
