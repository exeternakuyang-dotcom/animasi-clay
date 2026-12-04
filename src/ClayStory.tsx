import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const ClayStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steppedFrame = Math.floor(frame / 3) * 3;

  const bounce = spring({
    frame: steppedFrame,
    fps,
    config: { damping: 10, stiffness: 90, mass: 0.8 },
  });

  const translateY = interpolate(bounce, [0, 1], [400, 0]);
  const scaleY = interpolate(
    Math.sin(steppedFrame * 0.25),
    [-1, 1],
    [0.95, 1.05]
  );
  const scaleX = interpolate(
    Math.sin(steppedFrame * 0.25),
    [-1, 1],
    [1.05, 0.95]
  );

  const isBlinking = frame % 60 >= 55;

  const textOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F3E5D8',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${scaleX}, ${scaleY})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 360,
            height: 340,
            backgroundColor: '#FF7E5F',
            borderRadius: '48% 52% 45% 55% / 55% 48% 52% 45%',
            boxShadow: `
              inset -24px -24px 45px rgba(168, 45, 20, 0.45),
              inset 20px 20px 40px rgba(255, 205, 185, 0.7),
              0px 35px 50px rgba(110, 75, 55, 0.25)
            `,
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: 36,
              height: isBlinking ? 6 : 44,
              backgroundColor: '#2D232E',
              borderRadius: 20,
              marginRight: 55,
              boxShadow: 'inset 4px 4px 6px rgba(255,255,255,0.3)',
            }}
          />
          <div
            style={{
              width: 36,
              height: isBlinking ? 6 : 44,
              backgroundColor: '#2D232E',
              borderRadius: 20,
              marginLeft: 55,
              boxShadow: 'inset 4px 4px 6px rgba(255,255,255,0.3)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 85,
              width: 64,
              height: 32,
              backgroundColor: '#A62639',
              borderRadius: '10px 10px 40px 40px',
              boxShadow: 'inset 0px -6px 10px rgba(0,0,0,0.4)',
            }}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: 100,
          padding: '28px 48px',
          backgroundColor: '#FFFDF9',
          borderRadius: 40,
          boxShadow: `
            inset -6px -6px 14px rgba(0,0,0,0.08),
            inset 6px 6px 14px rgba(255,255,255,0.9),
            0px 16px 30px rgba(0,0,0,0.1)
          `,
          opacity: textOpacity,
        }}
      >
        <p
          style={{
            fontSize: 46,
            fontWeight: 800,
            color: '#4A3B32',
            margin: 0,
            textAlign: 'center',
          }}
        >
          Halo! Aku karakter tanah liat!
        </p>
      </div>
    </AbsoluteFill>
  );
};
