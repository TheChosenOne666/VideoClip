import { AbsoluteFill, useCurrentFrame } from 'remotion';

/**
 * 占位组合：验证 Remotion 组件可编译。
 * 后续替换为 KaraokeCaption（逐字高亮字幕）等真实合成组件。
 */
export const Placeholder: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: '#0f172a',
        color: 'white',
        display: 'grid',
        placeItems: 'center',
        fontSize: 48,
      }}
    >
      <span>Frame {frame}</span>
    </AbsoluteFill>
  );
};
