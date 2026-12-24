import React from 'react';
import {Composition} from 'remotion';
import {Traverse} from './Traverse';
import data from './data.json';

export const Root: React.FC = () => {
  return (
    <Composition
      id="AllActions"
      component={Traverse}
      durationInFrames={data.totalFrames as number}
      fps={data.fps as number}
      width={1920}
      height={1080}
    />
  );
};
