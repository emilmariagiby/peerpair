export function AuthDivider() {
  return (
    <div className="relative flex items-center justify-center my-2">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-white/40"></div>
      </div>
      <div className="relative bg-transparent px-4">
        <span className="text-white/80 text-sm bg-transparent">or continue with email</span>
      </div>
    </div>
  );
}