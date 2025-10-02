
export default function BackgroundGlows() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute -top-24 -left-20 h-[36rem] w-[36rem] rounded-full blur-[120px]"
           style={{ background: "radial-gradient(circle, rgba(139,92,246,.18) 0%, transparent 60%)" }} />
      <div className="absolute -bottom-20 right-0 h-[40rem] w-[40rem] rounded-full blur-[140px]"
           style={{ background: "radial-gradient(circle, rgba(6,182,212,.16) 0%, transparent 60%)" }} />
      <div className="absolute bottom-40 left-1/2 -translate-x-1/2 h-[30rem] w-[30rem] rounded-full blur-[120px]"
           style={{ background: "radial-gradient(circle, rgba(244,114,182,.14) 0%, transparent 60%)" }} />
    </div>
  );
}
