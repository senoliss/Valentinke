import React, { useState, useRef } from 'react';
import styled, { keyframes } from 'styled-components';

interface ValentinePageProps {
  firstImageSrc?: string;
  secondImageSrc?: string;
}

/* ------------------ BACKGROUND ANIMATIONS ------------------ */

const gradientBackground = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const floatUp = keyframes`
  0% { transform: translateY(0) rotate(0deg); opacity: 0; }
  10% { opacity: 1; }
  100% { transform: translateY(-120vh) rotate(20deg); opacity: 0; }
`;

const PageWrapper = styled.div`
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ff9a9e, #fecfef, #fbc2eb, #ffdde1);
  background-size: 300% 300%;
  animation: ${gradientBackground} 15s ease infinite;
  font-family: system-ui, sans-serif;
`;

const HeartsLayer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
`;

const Heart = styled.div<{
  left: number;
  duration: number;
  delay: number;
  size: number;
  opacity: number;
}>`
  position: absolute;
  bottom: -10%;
  left: ${({ left }) => left}%;
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
  opacity: ${({ opacity }) => opacity};
  background-color: rgba(255, 105, 180, 0.9);
  transform: rotate(45deg);
  animation: ${floatUp} ${({ duration }) => duration}s linear infinite;
  animation-delay: ${({ delay }) => delay}s;

  &::before, &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background-color: inherit;
    border-radius: 50%;
  }
  &::before { top: -50%; left: 0; }
  &::after { left: -50%; top: 0; }
`;

/* ------------------ CONTENT ------------------ */

const ContentContainer = styled.div`
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 40px 32px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(15px);
  box-shadow: 0 20px 50px rgba(255, 0, 100, 0.2);
  max-width: 450px;
  width: 90%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  transition: all 0.5s ease;
`;

const MainImage = styled.img`
  width: 250px;
  height: 250px;
  object-fit: cover;
  border-radius: 24px;
  margin-bottom: 20px;
  box-shadow: 0 12px 30px rgba(255, 0, 100, 0.3);
`;

const QuestionText = styled.h1`
  font-size: 1.8rem;
  color: #b0003a;
  margin-bottom: 30px;
  text-shadow: 0 2px 4px rgba(255, 255, 255, 0.5);
  line-height: 1.4;
`;

const ButtonsRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  min-height: 80px; /* Increased to allow for scaling button */
  position: relative;
`;

const ButtonBase = styled.button`
  border: none;
  border-radius: 999px;
  padding: 12px 28px;
  font-size: 1.1rem;
  cursor: pointer;
  font-weight: 600;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
`;

const YesButton = styled(ButtonBase)<{ scale: number }>`
  background: linear-gradient(135deg, #ff4b8b, #ff6fa5);
  color: #fff;
  transform: scale(${({ scale }) => scale});
  z-index: 2;
  box-shadow: 0 4px 15px rgba(255, 75, 139, 0.4);

  &:hover {
    transform: scale(${({ scale }) => scale + 0.1});
  }
`;

const NoButton = styled(ButtonBase)<{ offsetX: number; offsetY: number }>`
  background: #fff;
  color: #ff4b8b;
  border: 2px solid #ff4b8b;
  position: relative;
  white-space: nowrap;
  z-index: 10;
  transform: translate(${({ offsetX }) => offsetX}px, ${({ offsetY }) => offsetY}px);
  transition: transform 0.15s cubic-bezier(0.2, 0.8, 0.2, 1);
`;

/* ------------------ MAIN COMPONENT ------------------ */

const ValentinePage: React.FC<ValentinePageProps> = ({
  firstImageSrc,
  secondImageSrc,
}) => {
  const [saidYes, setSaidYes] = useState(false);
  const [noButtonLabelIndex, setNoButtonLabelIndex] = useState(0);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);
  
  const noButtonRef = useRef<HTMLButtonElement | null>(null);

  const noLabels = [
    "Ne",
    "Ar tikrai?",
    "Tikrai tikrai?",
    "Gal apsigalvosi?!",
    "Paskutinė galimybė!",
    "Gabriele, nee 😢",
    "Skoud mon širdele 💔",
  ];

  const handleYesClick = () => setSaidYes(true);

  const handleNoInteraction = () => {
    if (!noButtonRef.current || saidYes) return;

    const rect = noButtonRef.current.getBoundingClientRect();
    const padding = 24;

    const homeX = rect.left - noOffset.x;
    const homeY = rect.top - noOffset.y;

    const minX = -homeX + padding;
    const maxX = window.innerWidth - homeX - rect.width - padding;
    const minY = -homeY + padding;
    const maxY = window.innerHeight - homeY - rect.height - padding;

    const randomX = Math.random() * (maxX - minX) + minX;
    const randomY = Math.random() * (maxY - minY) + minY;

    setNoOffset({ x: randomX, y: randomY });
    setNoButtonLabelIndex((prev) => (prev + 1) % noLabels.length);
    setYesScale((prev) => prev + 0.2); // Grown faster for more drama!
  };

  const hearts = Array.from({ length: 18 }).map((_, i) => ({
    key: i,
    left: Math.random() * 100,
    duration: 8 + Math.random() * 8,
    delay: Math.random() * 5,
    size: 14 + Math.random() * 22,
    opacity: 0.5,
  }));

  return (
    <PageWrapper>
      <HeartsLayer>
        {hearts.map(({ key, ...props }) => (
          <Heart key={key} {...props} />
        ))}
      </HeartsLayer>

      <ContentContainer>
        <MainImage
          src={saidYes 
            ? (secondImageSrc ?? "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHJvODJueXo3cm9qdnduNWZueXFqZ3R4bmZueXFqZ3R4bmZueXFqJnB2PTE/T86hu68f4T19U0F78I/giphy.gif")
            : (firstImageSrc ?? "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHJvODJueXo3cm9qdnduNWZueXFqZ3R4bmZueXFqZ3R4bmZueXFqJnB2PTE/c76IJbxTcJCGA/giphy.gif")
          }
          alt="Valentine"
        />

        <QuestionText>
          {saidYes ? "Yay! Žinojau, kad sutiksi! ❤️" : "Ar būsi mano Valentinė?"}
        </QuestionText>

        {!saidYes && (
          <ButtonsRow>
            <YesButton scale={yesScale} onClick={handleYesClick}>
              Taip
            </YesButton>

            <NoButton
              ref={noButtonRef}
              offsetX={noOffset.x}
              offsetY={noOffset.y}
              onMouseEnter={handleNoInteraction}
              onClick={(e) => {
                e.preventDefault();
                handleNoInteraction();
              }}
            >
              {noLabels[noButtonLabelIndex]}
            </NoButton>
          </ButtonsRow>
        )}
      </ContentContainer>
    </PageWrapper>
  );
};

export default ValentinePage;