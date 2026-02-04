import { Canvas } from '@react-three/fiber'
import { Plane } from '@react-three/drei'

export default function R3FTest() {
  return (
    <Canvas>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Plane args={[10, 10]} position={[0, 0, 0]}>
        <meshStandardMaterial color="hotpink" />
      </Plane>
    </Canvas>
  )
}
