export default function Atmosphere() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_10%_10%,rgba(193,123,58,0.18),transparent_55%),radial-gradient(900px_600px_at_85%_20%,rgba(165,55,83,0.14),transparent_60%),radial-gradient(1100px_700px_at_40%_85%,rgba(60,125,143,0.12),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.24] [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />
      <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(circle_at_center,black,transparent_65%)]" />
      <div className="absolute inset-0 mix-blend-overlay opacity-[0.16] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06),rgba(255,255,255,0.06)_1px,transparent_1px,transparent_6px)]" />
    </div>
  );
}

