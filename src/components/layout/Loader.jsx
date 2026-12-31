import { Html, useProgress } from '@react-three/drei';

export default function CanvasLoader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center">
        <span className="canvas-loader" />
        <p
          style={{
            fontSize: 13,
            color: '#f1f1f1',
            fontWeight: 700,
            marginTop: 32,
          }}
        >
          {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
}
