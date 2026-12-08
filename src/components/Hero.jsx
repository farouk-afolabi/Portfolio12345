import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { theme } from '../styles/theme';


const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 110px 0 64px;
  background: linear-gradient(135deg, ${theme.colors.background} 0%, #e8eefc 60%, #dbe4f7 100%);
  position: relative;
  overflow: hidden;
`;

const HeroContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing.xl};
  align-items: center;
  position: relative;
  z-index: 1;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

const Eyebrow = styled(motion.p)`
  font-size: ${theme.fontSizes.sm};
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${theme.colors.primary};
`;

const Name = styled(motion.h1)`
  font-size: clamp(2.5rem, 6vw, 3.75rem);
  font-weight: 800;
  line-height: 1.05;
  color: ${theme.colors.text};
  letter-spacing: -0.02em;
`;

const Description = styled(motion.p)`
  font-size: ${theme.fontSizes.lg};
  color: #334155;
  max-width: 560px;
  line-height: 1.6;

  strong {
    color: ${theme.colors.text};
  }
`;

const Facts = styled(motion.ul)`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Fact = styled.li`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid ${theme.colors.border};
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  color: ${theme.colors.text};

  svg {
    color: ${({ accent }) => accent || theme.colors.primary};
  }
`;

const CTAButtons = styled(motion.div)`
  display: flex;
  gap: ${theme.spacing.sm};
  flex-wrap: wrap;
`;

const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background-color: ${theme.colors.primary};
  color: #ffffff;
  font-size: ${theme.fontSizes.base};
  font-weight: 600;
  border-radius: 8px;
  transition: ${theme.transitions.default};

  &:hover {
    background-color: ${theme.colors.secondary};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
  }
`;

const ViewProjectsButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: 2px solid ${theme.colors.primary};
  color: ${theme.colors.primary};
  font-size: ${theme.fontSizes.base};
  font-weight: 600;
  border-radius: 8px;
  transition: ${theme.transitions.default};

  &:hover {
    background-color: ${theme.colors.primary};
    color: #ffffff;
    transform: translateY(-2px);
  }
`;

const HeroVisual = styled(motion.div)`
  background: ${theme.colors.backgroundDark};
  border-radius: 16px;
  padding: ${theme.spacing.lg};
  font-family: 'Courier New', monospace;
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textDark};
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.08);
  position: relative;
  overflow: hidden;

  @media (max-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const TerminalBar = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: ${theme.spacing.sm};
`;

const TerminalDot = styled.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${({ color }) => color};
`;

const CodeLine = styled.div`
  line-height: 1.8;
  color: ${({ color }) => color || theme.colors.textDark};
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xs};
`;

const SocialLink = styled(motion.a)`
  color: ${theme.colors.text};
  font-size: ${theme.fontSizes.xl};
  transition: ${theme.transitions.default};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid #cbd5e1;
  background: rgba(255, 255, 255, 0.7);

  &:hover {
    color: ${theme.colors.primary};
    background: rgba(${theme.colors.primaryRgb}, 0.1);
    border-color: ${theme.colors.primary};
    transform: translateY(-3px);
  }
`;

const Hero = () => {
  return (
    <HeroSection id="home">
      <HeroContainer>
        <HeroContent>
          <Eyebrow
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Full-Stack Developer
          </Eyebrow>

          <Name
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Farouk Afolabi
          </Name>

          <Description
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            I build web apps for real clients with <strong>Next.js, React, Node.js and PostgreSQL</strong>, from
            a blogging platform with its own editor to an online store with live payments. Fanshawe College
            Web Development graduate (Dean&apos;s Honour Roll) with an engineering background.
          </Description>

          <Facts
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Fact><FiMapPin /> London, ON, Canada</Fact>
            <Fact accent={theme.colors.success}><FiCheckCircle /> Open work permit, no sponsorship needed</Fact>
            <Fact accent={theme.colors.success}><FiCheckCircle /> Open to remote, hybrid or on-site</Fact>
          </Facts>

          <CTAButtons
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <ResumeButton href="/resume.pdf" download="Farouk_Afolabi_Resume.pdf">
              <FiDownload /> Download Resume
            </ResumeButton>
            <ViewProjectsButton href="#projects">
              View Projects
            </ViewProjectsButton>
          </CTAButtons>

          <SocialLinks
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <SocialLink
              aria-label="GitHub"
              href="https://github.com/farouk-afolabi" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
            >
              <FiGithub />
            </SocialLink>
            <SocialLink
              aria-label="LinkedIn"
              href="https://www.linkedin.com/in/farouk-afolabi/" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
            >
              <FiLinkedin />
            </SocialLink>
            <SocialLink
              aria-label="Email"
              href="mailto:afolabifarouk99@gmail.com"
              whileHover={{ scale: 1.1 }}
            >
              <FiMail />
            </SocialLink>
          </SocialLinks>
        </HeroContent>

        <HeroVisual
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <TerminalBar>
            <TerminalDot color="#ff5f57" />
            <TerminalDot color="#febc2e" />
            <TerminalDot color="#28c840" />
          </TerminalBar>
          <CodeLine color="#94a3b8">// farouk.ts</CodeLine>
          <CodeLine><span style={{ color: '#60a5fa' }}>export const</span> <span style={{ color: '#f8fafc' }}>developer</span> <span style={{ color: '#94a3b8' }}>=</span> {'{'}</CodeLine>
          <CodeLine>&nbsp;&nbsp;<span style={{ color: '#34d399' }}>role</span><span style={{ color: '#94a3b8' }}>:</span> <span style={{ color: '#fbbf24' }}>"Full-Stack Developer"</span><span style={{ color: '#94a3b8' }}>,</span></CodeLine>
          <CodeLine>&nbsp;&nbsp;<span style={{ color: '#34d399' }}>based</span><span style={{ color: '#94a3b8' }}>:</span> <span style={{ color: '#fbbf24' }}>"London, ON"</span><span style={{ color: '#94a3b8' }}>,</span></CodeLine>
          <CodeLine>&nbsp;&nbsp;<span style={{ color: '#34d399' }}>stack</span><span style={{ color: '#94a3b8' }}>:</span> [</CodeLine>
          <CodeLine>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#fbbf24' }}>"Next.js"</span><span style={{ color: '#94a3b8' }}>,</span> <span style={{ color: '#fbbf24' }}>"React"</span><span style={{ color: '#94a3b8' }}>,</span> <span style={{ color: '#fbbf24' }}>"TypeScript"</span><span style={{ color: '#94a3b8' }}>,</span></CodeLine>
          <CodeLine>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#fbbf24' }}>"Node.js"</span><span style={{ color: '#94a3b8' }}>,</span> <span style={{ color: '#fbbf24' }}>"PostgreSQL"</span><span style={{ color: '#94a3b8' }}>,</span> <span style={{ color: '#fbbf24' }}>"MongoDB"</span></CodeLine>
          <CodeLine>&nbsp;&nbsp;]<span style={{ color: '#94a3b8' }}>,</span></CodeLine>
          <CodeLine>&nbsp;&nbsp;<span style={{ color: '#34d399' }}>shipped</span><span style={{ color: '#94a3b8' }}>:</span> [<span style={{ color: '#fbbf24' }}>"Jay's Blog"</span><span style={{ color: '#94a3b8' }}>,</span> <span style={{ color: '#fbbf24' }}>"B4 Atelier"</span><span style={{ color: '#94a3b8' }}>,</span> <span style={{ color: '#fbbf24' }}>"Job-Tracker"</span>]<span style={{ color: '#94a3b8' }}>,</span></CodeLine>
          <CodeLine>&nbsp;&nbsp;<span style={{ color: '#34d399' }}>availableToStart</span><span style={{ color: '#94a3b8' }}>:</span> <span style={{ color: '#60a5fa' }}>true</span><span style={{ color: '#94a3b8' }}>,</span></CodeLine>
          <CodeLine>{'}'}<span style={{ color: '#94a3b8' }}>;</span></CodeLine>
        </HeroVisual>
      </HeroContainer>
    </HeroSection>
  );
};

export default Hero;