import { MotionScope } from "@/components/motion/MotionScope";

export default function Template({ children }: { children: React.ReactNode }) {
  return <MotionScope>{children}</MotionScope>;
}
