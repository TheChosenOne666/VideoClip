import { Composition } from 'remotion';
import { Placeholder } from './compositions/Placeholder';

/**
 * Remotion 组合注册根（M0.11 占位）。
 * M2 将新增 KaraokeCaption / Transition / Template 等组合。
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Placeholder"
        component={Placeholder}
        durationInFrames={60}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
