import React from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {Traverse} from './Traverse';
import data from './data.json';

const el = document.getElementById('root');
if (el) {
  createRoot(el).render(
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{width: 'min(100vw, 177.78vh)', aspectRatio: '16 / 9'}}>
        <Player
          component={Traverse}
          durationInFrames={data.totalFrames as number}
          compositionWidth={1920}
          compositionHeight={1080}
          fps={data.fps as number}
          controls
          loop
          autoPlay
          style={{width: '100%', height: '100%'}}
        />
      </div>
    </div>,
  );
}
