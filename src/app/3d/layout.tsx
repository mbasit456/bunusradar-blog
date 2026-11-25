import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gravity 3D Dimension | Interactive Scroll Experience',
  description: 'An interactive 3D WebGL scroll experience exploring procedural geometries, neural topologies, and quantum event horizons in real time.',
  openGraph: {
    title: 'Gravity 3D Dimension | Interactive Scroll Experience',
    description: 'An interactive 3D WebGL scroll experience exploring procedural geometries, neural topologies, and quantum event horizons in real time.',
    type: 'website',
  },
};

export default function ThreeDLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="w-full bg-[#060814] min-h-screen text-slate-100">{children}</div>;
}
